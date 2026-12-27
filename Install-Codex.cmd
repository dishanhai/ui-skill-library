@echo off
setlocal EnableExtensions DisableDelayedExpansion
rem Avoid resolving executable names from the Downloads folder.
cd /d "%SystemRoot%\System32" || goto failed
echo UI Skill Library 1.11.0 for Codex
echo This downloads the pinned GitHub package and its dependencies to the npm cache.
echo It registers one read-only stdio server in your Codex user configuration.
where node >nul 2>&1 || goto missing
where npx >nul 2>&1 || goto missing
where codex >nul 2>&1 || goto missing
node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a>22||(a===22&&b>=12)?0:1)" || goto missing
call codex mcp list --json >nul || goto failed
call codex mcp get ui-skill-library --json >nul 2>&1
if not errorlevel 1 goto exists
choice /C YN /M "Install ui-skill-library"
if errorlevel 2 exit /b 0
if not errorlevel 1 exit /b 1
call npx --yes --ignore-scripts --prefer-offline --package=https://codeload.github.com/dishanhai/ui-skill-library/tar.gz/bb70128d4b2784c3fca5f5256508d6a59cc2b12d ui-skill-library-mcp --check
if errorlevel 1 goto failed
call codex mcp add ui-skill-library -- npx --yes --ignore-scripts --prefer-offline --package=https://codeload.github.com/dishanhai/ui-skill-library/tar.gz/bb70128d4b2784c3fca5f5256508d6a59cc2b12d ui-skill-library-mcp
if errorlevel 1 goto failed
call codex mcp get ui-skill-library --json >nul
if errorlevel 1 goto failed
echo Registered. Open a new Codex session and ask for get_ui_brief.
echo To remove it, run codex mcp remove ui-skill-library
pause
exit /b 0

:exists
echo The name ui-skill-library is already in use. Nothing changed.
echo Review it with codex mcp get ui-skill-library
pause
exit /b 0

:missing
echo Install Node.js 22.12 or newer with npm and the Codex CLI on PATH.
:failed
echo Setup could not finish. Check the output and run codex mcp list before retrying.
pause
exit /b 1
