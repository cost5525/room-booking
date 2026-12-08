#!/usr/bin/env bash
# Қолдану: ./push.sh <github-username>
# Алдын ала: https://github.com/new  →  атауы: room-booking (бос репозиторий)
set -e
USER_NAME="${1:?GitHub username жазыңыз: ./push.sh username}"
git init -b main
git add .
git commit -m "Room booking system: code, architecture, report"
git remote add origin "https://github.com/$USER_NAME/room-booking.git"
git push -u origin main
