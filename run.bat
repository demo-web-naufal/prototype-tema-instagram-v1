@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  start "Wedding Stories" http://localhost:5173
  py -m http.server 5173
  goto :eof
)
where python >nul 2>nul
if %errorlevel%==0 (
  start "Wedding Stories" http://localhost:5173
  python -m http.server 5173
  goto :eof
)
echo Python 3 belum terpasang. Buka index.html langsung di browser.
pause
