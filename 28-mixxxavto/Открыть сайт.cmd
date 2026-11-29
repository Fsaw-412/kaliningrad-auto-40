@echo off
start "" http://localhost:8128/
python -m http.server 8128 --bind 127.0.0.1 --directory "%~dp0"
