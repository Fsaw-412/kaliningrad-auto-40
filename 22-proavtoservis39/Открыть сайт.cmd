@echo off
start "" http://localhost:8122/
python -m http.server 8122 --bind 127.0.0.1 --directory "%~dp0"
