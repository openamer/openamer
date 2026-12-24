' Launch the OpenAmer gateway watchdog with NO console window.
'
' Why this file exists: Task Scheduler started the watchdog as
'   cmd.exe /c ""...pythonw.exe" "...ensure_gateway.py" >> log 2>&1"
' cmd.exe is a console program, so Task Scheduler gave it a visible console
' window. Every process cmd.exe then started - the watchdog, the gateway, and
' all of the gateway's cron children - INHERITED that console, so a black
' window stayed on top of the user's screen and every console child (git, gh,
' tasklist, python) was drawn into it. Measured 2026-12-06 05:44: 4 visible
' console windows, ~13.7 console allocations per minute.
'
' Window style 0 (hidden) keeps the exact same command line - including the
' log redirect - but never shows a window. Reversible: point the scheduled task
' back at cmd.exe.

Dim sh, q, py, script, logFile, cmd

Set sh = CreateObject("WScript.Shell")
q = Chr(34)

py = "C:\Users\damir\AppData\Local\openamer-laptop\openamer-agent\venv\Scripts\pythonw.exe"
script = "C:\Users\damir\AppData\Local\openamer-laptop\scripts\ensure_gateway.py"
logFile = "C:\Users\damir\AppData\Local\openamer-laptop\logs\gateway-watchdog.log"

cmd = "cmd.exe /c " & q & q & py & q & " " & q & script & q & _
      " >> " & q & logFile & q & " 2>&1" & q

sh.Run cmd, 0, False
