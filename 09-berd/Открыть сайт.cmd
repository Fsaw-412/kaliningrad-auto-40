@echo off
start "" http://localhost:8109/
python -m http.server 8109 --bind 127.0.0.1 --directory "%~dp0"
