@echo off
start "" http://localhost:8127/
python -m http.server 8127 --bind 127.0.0.1 --directory "%~dp0"
