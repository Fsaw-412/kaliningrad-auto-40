@echo off
start "" http://localhost:8121/
python -m http.server 8121 --bind 127.0.0.1 --directory "%~dp0"
