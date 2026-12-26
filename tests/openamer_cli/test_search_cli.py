"""Tests for the ``openamer search`` subcommand parser."""
import argparse

from openamer_cli.search_cli import build_search_parser


def _parse(argv):
    p = argparse.ArgumentParser()
    sp = p.add_subparsers(dest="command")
    build_search_parser(sp)
    return p.parse_args(["search"] + argv)


def test_status_flag_binds_handler():
    a = _parse(["--status"])
    assert a.status is True
    assert callable(a.func)


def test_query_and_lang_are_kept():
    a = _parse(["suchmaschine", "--lang", "ru"])
    assert a.query == ["suchmaschine"]
    assert a.lang == "ru"
    assert a.status is False


def test_no_browser_flag():
    a = _parse(["--no-browser", "katze"])
    assert a.no_browser is True
