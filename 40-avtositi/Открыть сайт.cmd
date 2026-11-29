@echo off
start "" http://localhost:8140/
python -m http.server 8140 --bind 127.0.0.1 --directory "%~dp0"
