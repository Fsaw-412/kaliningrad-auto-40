@echo off
start "" http://localhost:8119/
python -m http.server 8119 --bind 127.0.0.1 --directory "%~dp0"
