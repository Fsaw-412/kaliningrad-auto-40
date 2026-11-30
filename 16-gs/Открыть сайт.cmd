@echo off
start "" http://localhost:8116/
python -m http.server 8116 --bind 127.0.0.1 --directory "%~dp0"
