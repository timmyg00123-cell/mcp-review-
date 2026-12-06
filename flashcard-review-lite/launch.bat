@echo off
title Flashcard Review Lite
cd /d "%~dp0"

echo ===================================================
echo   Flashcard Review Lite - Pharmacology Active Recall
echo ===================================================
echo.

if not exist "node_modules" (
    echo [Setup] Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo [Error] Failed to install dependencies.
        pause
        exit /b 1
    )
)

echo [Server] Starting Flashcard Review Lite server on http://localhost:5174...
start "Flashcard Review Lite Server" cmd /k "npm run dev"

echo [Browser] Waiting for server to initialize...
timeout /t 3 /nobreak >nul

echo [Browser] Opening http://localhost:5174 in default browser...
start http://localhost:5174
