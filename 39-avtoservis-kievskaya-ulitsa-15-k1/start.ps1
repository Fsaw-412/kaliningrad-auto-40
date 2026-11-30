$root = $PSScriptRoot
python -m http.server 8139 --bind 127.0.0.1 --directory $root
