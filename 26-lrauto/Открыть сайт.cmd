@echo off
start "" http://localhost:8126/
python -m http.server 8126 --bind 127.0.0.1 --directory "%~dp0"
