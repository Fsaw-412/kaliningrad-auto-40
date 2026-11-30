@echo off
start "" http://localhost:8120/
python -m http.server 8120 --bind 127.0.0.1 --directory "%~dp0"
