@echo off
start "" http://localhost:8118/
python -m http.server 8118 --bind 127.0.0.1 --directory "%~dp0"
