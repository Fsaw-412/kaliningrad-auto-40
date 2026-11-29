@echo off
start "" http://localhost:8100/
python "%~dp0serve_all.py"
pause
