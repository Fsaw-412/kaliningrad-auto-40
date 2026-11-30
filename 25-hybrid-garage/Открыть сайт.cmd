@echo off
start "" http://localhost:8125/
python -m http.server 8125 --bind 127.0.0.1 --directory "%~dp0"
