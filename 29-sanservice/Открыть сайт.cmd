@echo off
start "" http://localhost:8129/
python -m http.server 8129 --bind 127.0.0.1 --directory "%~dp0"
