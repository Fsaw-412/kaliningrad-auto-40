@echo off
start "" http://localhost:8112/
python -m http.server 8112 --bind 127.0.0.1 --directory "%~dp0"
