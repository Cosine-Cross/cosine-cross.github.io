@echo off
chcp 65001 >nul
rem Cosine Notes - Windows command wrapper.
rem Usage: blog.cmd dev / build / preview / check / deploy / handbook / kit
rem The execution-policy bypass applies only to this process.
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0blog.ps1" %*
exit /b %errorlevel%
