"""``tar.gz`` primitives that cannot be talked into escaping a directory.

Both directions need the same two guarantees, and they are the whole point of this
module rather than an inline ``tarfile`` call:

* on the way in, a member name must resolve inside the destination -- no absolute path,
  no drive letter, no ``..`` -- and only directories and regular files are materialised,
  so a tampered archive fails the import instead of landing a partial tree;
* on the way out, a symlink planted in an attachments or logs tree must not pull an
  unrelated file into the archive.
"""

from __future__ import annotations

import os
import shutil
import tarfile
import tempfile
from contextlib import suppress
from pathlib import Path, PurePosixPath, PureWindowsPath

_UNSAFE_PARTS = {"", "."}


def normalize_archive_parts(member_name: str) -> list[str]:
    """Return the safe path parts of an archive member, or raise ``ValueError``.

    Backslashes fold to ``/`` before the POSIX parse, so a Windows-authored archive
    cannot smuggle a separator past it; the Windows view is then checked separately for
    a drive letter or an absolute path.
    """
    folded = member_name.replace("\\", "/")
    posix_path = PurePosixPath(folded)
    windows_path = PureWindowsPath(member_name)
    parts = [part for part in posix_path.parts if part not in _UNSAFE_PARTS]

    unsafe = (
        not folded
        or not parts
        or ".." in parts
        or posix_path.is_absolute()
        or windows_path.is_absolute()
        or windows_path.drive
    )
    if unsafe:
        raise ValueError(f"Unsafe archive member path: {member_name}")

    return parts


def make_targz(base: str, root_dir: str, base_dir: str) -> str:
    """Write ``<base>.tar.gz`` containing ``root_dir/base_dir``, GNU format.

    The archive appears at its final path only once it is complete: a temp sibling is
    filled first and renamed over, so a killed export leaves no half-written archive
    that a later import would trust.
    """
    archive_path = f"{base}.tar.gz"
    dest_dir = os.path.dirname(archive_path) or "."
    handle, tmp_path = tempfile.mkstemp(dir=dest_dir, prefix=".archive_", suffix=".tar.gz.tmp")

    try:
        with os.fdopen(handle, "wb") as stream, tarfile.open(
            fileobj=stream, mode="w:gz", format=tarfile.GNU_FORMAT
        ) as archive:
            archive.add(str(Path(root_dir) / base_dir), arcname=base_dir)
        os.replace(tmp_path, archive_path)
    except BaseException:
        with suppress(OSError):
            os.unlink(tmp_path)
        raise

    return archive_path


def safe_extract_targz(archive: Path, destination: Path) -> None:
    """Extract ``archive`` into ``destination``, refusing escapes and links.

    Symlinks, hardlinks and device nodes raise rather than being skipped: skipping is how
    a tampered archive lands a tree that looks complete and is not.
    """
    with tarfile.open(archive, "r:gz") as source:
        for member in source.getmembers():
            target = destination.joinpath(*normalize_archive_parts(member.name))

            if member.isdir():
                target.mkdir(parents=True, exist_ok=True)
                continue

            if not member.isfile():
                raise ValueError(f"Unsupported archive member type: {member.name}")

            target.parent.mkdir(parents=True, exist_ok=True)
            payload = source.extractfile(member)

            if payload is None:
                raise ValueError(f"Cannot read archive member: {member.name}")

            with payload, open(target, "wb") as sink:
                shutil.copyfileobj(payload, sink)

            with suppress(OSError):
                os.chmod(target, member.mode & 0o777)


def archive_root_dirs(archive: Path) -> set[str]:
    """Return the archive's top-level directory names.

    A transfer archive carries exactly one root directory and that name is the thing being
    imported, so a caller can resolve the target -- and refuse a malformed archive -- by
    reading here, before a live tree is touched.
    """
    roots: set[str] = set()

    with tarfile.open(archive, "r:gz") as source:
        for member in source.getmembers():
            parts = normalize_archive_parts(member.name)
            if len(parts) > 1 or member.isdir():
                roots.add(parts[0])

    return roots


def copy_regular_files(src: Path, dst: Path) -> int:
    """Copy the regular files under ``src`` into ``dst``, skipping links; return the count.

    A missing ``src`` copies nothing, which makes an absent optional directory a no-op
    rather than an error at the call site.
    """
    if not src.is_dir():
        return 0

    copied = 0

    for entry in sorted(src.rglob("*")):
        if entry.is_symlink() or not entry.is_file():
            continue

        target = dst / entry.relative_to(src)
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(entry, target)
        copied += 1

    return copied
