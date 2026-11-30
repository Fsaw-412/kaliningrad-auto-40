@echo off
start "" http://localhost:8107/
python -m http.server 8107 --bind 127.0.0.1 --directory "%~dp0"
