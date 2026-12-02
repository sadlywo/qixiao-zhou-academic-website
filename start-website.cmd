@echo off
cd /d "%~dp0"
echo Website preview: http://127.0.0.1:3000
echo Keep this window open while viewing the website.
node node_modules\next\dist\bin\next dev --hostname 127.0.0.1 --port 3000
pause
