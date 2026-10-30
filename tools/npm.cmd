@echo off
setlocal
where npm.cmd >nul 2>nul
if not errorlevel 1 goto :use_path
if exist "C:\Program Files\nodejs\npm.cmd" goto :use_pf
if exist "%LOCALAPPDATA%\Programs\nodejs\npm.cmd" goto :use_local
if exist "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules\pnpm\bin\pnpm.mjs" goto :use_pnpm
echo [harfana/tools/npm.cmd] ERROR: Neither npm.cmd nor fallback pnpm.mjs found. 1>&2
exit /b 1

:use_path
call npm.cmd %*
exit /b %ERRORLEVEL%

:use_pf
set "PATH=C:\Program Files\nodejs;%PATH%"
call "C:\Program Files\nodejs\npm.cmd" %*
exit /b %ERRORLEVEL%

:use_local
set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
call "%LOCALAPPDATA%\Programs\nodejs\npm.cmd" %*
exit /b %ERRORLEVEL%

:use_pnpm
set "pnpm_config_pm_on_fail=ignore"
set "PATH=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;%PATH%"
"%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules\pnpm\bin\pnpm.mjs" %*
exit /b %ERRORLEVEL%
