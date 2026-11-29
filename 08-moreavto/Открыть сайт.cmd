@echo off
start "" http://localhost:8108/
python -m http.server 8108 --bind 127.0.0.1 --directory "%~dp0"
