@echo off
start "" http://localhost:8117/
python -m http.server 8117 --bind 127.0.0.1 --directory "%~dp0"
