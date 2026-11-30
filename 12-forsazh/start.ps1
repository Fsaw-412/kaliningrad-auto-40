$root = $PSScriptRoot
python -m http.server 8112 --bind 127.0.0.1 --directory $root
