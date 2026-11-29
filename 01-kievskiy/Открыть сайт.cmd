@echo off
start "" http://localhost:8101/
python -m http.server 8101 --bind 127.0.0.1 --directory "%~dp0"
