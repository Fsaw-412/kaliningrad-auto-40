@echo off
start "" http://localhost:8132/
python -m http.server 8132 --bind 127.0.0.1 --directory "%~dp0"
