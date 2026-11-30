@echo off
start "" http://localhost:8136/
python -m http.server 8136 --bind 127.0.0.1 --directory "%~dp0"
