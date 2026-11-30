@echo off
start "" http://localhost:8133/
python -m http.server 8133 --bind 127.0.0.1 --directory "%~dp0"
