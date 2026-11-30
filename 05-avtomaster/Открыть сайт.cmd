@echo off
start "" http://localhost:8105/
python -m http.server 8105 --bind 127.0.0.1 --directory "%~dp0"
