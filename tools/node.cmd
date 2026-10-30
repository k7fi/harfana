@echo off
setlocal
where node.exe >nul 2>nul
if not errorlevel 1 goto :use_path
if exist "C:\Program Files\nodejs\node.exe" goto :use_pf
if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" goto :use_local
if exist "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" goto :use_codex
if exist "%LOCALAPPDATA%\OpenAI\Codex\runtimes\cua_node\d48217b0b1ed89c3\bin\node.exe" goto :use_cua
echo [harfana/tools/node.cmd] ERROR: node.exe not found in PATH, Program Files, or local runtime cache. 1>&2
exit /b 1

:use_path
node.exe %*
exit /b %ERRORLEVEL%

:use_pf
set "PATH=C:\Program Files\nodejs;%PATH%"
"C:\Program Files\nodejs\node.exe" %*
exit /b %ERRORLEVEL%

:use_local
set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
"%LOCALAPPDATA%\Programs\nodejs\node.exe" %*
exit /b %ERRORLEVEL%

:use_codex
set "PATH=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;%PATH%"
"%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" %*
exit /b %ERRORLEVEL%

:use_cua
set "PATH=%LOCALAPPDATA%\OpenAI\Codex\runtimes\cua_node\d48217b0b1ed89c3\bin;%PATH%"
"%LOCALAPPDATA%\OpenAI\Codex\runtimes\cua_node\d48217b0b1ed89c3\bin\node.exe" %*
exit /b %ERRORLEVEL%
