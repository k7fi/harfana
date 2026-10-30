@echo off
setlocal
where git.exe >nul 2>nul
if not errorlevel 1 goto :use_path
if exist "C:\Program Files\Git\cmd\git.exe" goto :use_pf
if exist "%LOCALAPPDATA%\Programs\Git\cmd\git.exe" goto :use_local
if exist "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\cmd\git.exe" goto :use_codex
echo [harfana/tools/git.cmd] ERROR: git.exe not found in PATH, Program Files, or local runtime cache. 1>&2
exit /b 1

:use_path
git.exe %*
exit /b %ERRORLEVEL%

:use_pf
set "PATH=C:\Program Files\Git\cmd;%PATH%"
"C:\Program Files\Git\cmd\git.exe" %*
exit /b %ERRORLEVEL%

:use_local
set "PATH=%LOCALAPPDATA%\Programs\Git\cmd;%PATH%"
"%LOCALAPPDATA%\Programs\Git\cmd\git.exe" %*
exit /b %ERRORLEVEL%

:use_codex
set "PATH=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\clangarm64\bin;%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\cmd;%PATH%"
"%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\cmd\git.exe" %*
exit /b %ERRORLEVEL%
