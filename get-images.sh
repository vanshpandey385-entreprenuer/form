#!/bin/bash
mkdir -p images
curl -fL -A "Mozilla/5.0" -o images/home.jpg "https://unsplash.com/photos/rbSNsoXk-3A/download?force=true&w=1600"
curl -fL -A "Mozilla/5.0" -o images/workout.jpg "https://unsplash.com/photos/w7jYaN7GqyA/download?force=true&w=1600"
curl -fL -A "Mozilla/5.0" -o images/app.jpg "https://unsplash.com/photos/k47w6BeapCs/download?force=true&w=1600"
curl -fL -A "Mozilla/5.0" -o images/register.jpg "https://unsplash.com/photos/Vn39uEkX00s/download?force=true&w=1600"
curl -fL -A "Mozilla/5.0" -o images/login.jpg "https://unsplash.com/photos/TsVN31Dzyv4/download?force=true&w=1600"
file images/*
