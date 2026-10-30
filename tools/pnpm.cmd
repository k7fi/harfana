@echo off
setlocal
where pnpm.cmd >nul 2>nul
if not errorlevel 1 goto :use_path
if exist "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules\pnpm\bin\pnpm.mjs" goto :use_codex
call "%~dp0npm.cmd" %*
exit /b %ERRORLEVEL%

:use_path
call pnpm.cmd %*
exit /b %ERRORLEVEL%

:use_codex
set "pnpm_config_pm_on_fail=ignore"
set "PATH=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;%PATH%"
"%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules\pnpm\bin\pnpm.mjs" %*
exit /b %ERRORLEVEL%
