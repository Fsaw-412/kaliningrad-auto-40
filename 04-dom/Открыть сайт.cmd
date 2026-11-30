@echo off
start "" http://localhost:8104/
python -m http.server 8104 --bind 127.0.0.1 --directory "%~dp0"
