cat << 'EOF' > ~/Desktop/Calendario/backend/entrypoint.sh
#!/bin/sh
set -e
echo "============================================================="
echo "   ____        _   _                 "
echo "  |  _ \ _   _| |_| |__   ___  _ __  "
echo "  | |_) | | | | __| '_ \ / _ \| '_ \ "
echo "  |  __/| |_| | |_| | | | (_) | | | |"
echo "  |_|    \__, |\__|_| |_|\___/|_| |_|"
echo "         |___/                       "
echo "   [ LENGUAJE BASE: PYTHON + DJANGO ]"
echo "============================================================="
exec python manage.py runserver 0.0.0.0:8000
EOF
chmod +x ~/Desktop/Calendario/backend/entrypoint.sh
