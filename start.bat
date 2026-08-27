@echo off
title Sales Dashboard - Next.js
echo =========================================
echo    Starting Next.js Development Server
echo =========================================
echo.
echo Please wait a few seconds while Next.js compiles the dashboard...
echo The dashboard will automatically open in your default browser at:
echo http://localhost:3001
echo.

:: Open the browser immediately, but it might take a few seconds to load.
start http://localhost:3001

:: Start the Next.js dev server on port 3001
call npm run dev

pause
