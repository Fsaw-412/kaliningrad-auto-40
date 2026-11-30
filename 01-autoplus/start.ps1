$root = $PSScriptRoot
python -m http.server 8101 --bind 127.0.0.1 --directory $root
