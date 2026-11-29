@echo off
start "" http://localhost:8130/
python -m http.server 8130 --bind 127.0.0.1 --directory "%~dp0"
