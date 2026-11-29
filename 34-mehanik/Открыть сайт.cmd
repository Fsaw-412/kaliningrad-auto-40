@echo off
start "" http://localhost:8134/
python -m http.server 8134 --bind 127.0.0.1 --directory "%~dp0"
