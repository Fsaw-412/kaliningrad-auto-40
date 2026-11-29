@echo off
start "" http://localhost:8113/
python -m http.server 8113 --bind 127.0.0.1 --directory "%~dp0"
