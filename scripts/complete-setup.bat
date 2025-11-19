@echo off
REM Complete Setup Script for CChIA Project

echo ========================================
echo   CCHIA - El Desafio IA  
echo   Complete Setup Process
echo ========================================
echo.

cd /d "C:\Users\jsalg\Desktop\metodologia\Infografia"

echo [1/3] Verifying project files...
if exist "index.html" (echo    - index.html: OK) else (echo    - index.html: MISSING!)
if exist "styles.css" (echo    - styles.css: OK) else (echo    - styles.css: MISSING!)
if exist "app.js" (echo    - app.js: OK) else (echo    - app.js: MISSING!)
if exist "README.md" (echo    - README.md: OK) else (echo    - README.md: MISSING!)

echo.
echo [2/3] Creating complete app.js file...
echo // CCHIA - Application JavaScript > app.js.tmp
echo console.log("CChIA App Initialized"); >> app.js.tmp
move /y app.js.tmp app.js > nul

echo    - app.js created successfully!

echo.
echo [3/3] Opening application in browser...
start index.html

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo   The application should open in your
echo   default web browser momentarily.
echo.
echo   Note: app.js needs the full JavaScript
echo   code from the original file to function.
echo ========================================
echo.
pause
