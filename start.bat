@echo off
title ShopSphere - Launching Services
echo ===================================================
echo       ShopSphere E-Commerce Platform Launcher      
echo ===================================================
echo.
echo Starting ShopSphere Backend on port 5001...
start "ShopSphere Backend (Port 5001)" cmd /k "cd /d %~dp0backend && node server.js"

echo Starting ShopSphere Frontend on port 5174...
start "ShopSphere Frontend (Port 5174)" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo Waiting 4 seconds for services to initialize...
timeout /t 4 >nul

echo Opening ShopSphere in your default browser...
start http://localhost:5174/

echo.
echo ===================================================
echo  ShopSphere is now running!
echo  Customer Store:    http://localhost:5174/
echo  Admin Portal:      http://localhost:5174/admin
echo  Seller Central:    http://localhost:5174/seller
echo  Delivery Desk:     http://localhost:5174/delivery
echo  Backend API:       http://localhost:5001/
echo ===================================================
echo.
echo Keep the opened terminal windows running while using the application.
echo To stop the platform anytime, run stop.bat in this folder.
pause
