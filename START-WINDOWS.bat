@echo off
cd /d "%~dp0"
where py >nul 2>&1
if not errorlevel 1 (
  py -3 start.py
  goto done
)
where python >nul 2>&1
if not errorlevel 1 (
  python start.py
  goto done
)
echo Python 3 is required for local PWA testing.
echo To preview without a server, open preview.html.
:done
pause
