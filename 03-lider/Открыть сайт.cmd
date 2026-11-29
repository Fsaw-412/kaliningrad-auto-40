@echo off
start "" http://localhost:8103/
python -m http.server 8103 --bind 127.0.0.1 --directory "%~dp0"
