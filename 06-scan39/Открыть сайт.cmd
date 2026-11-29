@echo off
start "" http://localhost:8106/
python -m http.server 8106 --bind 127.0.0.1 --directory "%~dp0"
