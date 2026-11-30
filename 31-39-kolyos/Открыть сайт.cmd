@echo off
start "" http://localhost:8131/
python -m http.server 8131 --bind 127.0.0.1 --directory "%~dp0"
