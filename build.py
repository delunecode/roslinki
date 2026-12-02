"""Składa index.html (wersja PWA) z pliku src/polka.html.

src/polka.html to ta sama aplikacja, która działa w Claude. Tutaj dostaje nagłówek
z manifestem i ikonami; po wykryciu manifestu aplikacja sama włącza tryb PWA
(Service Worker, powiadomienia, zapis kopii do Pobranych).

Użycie:  python3 build.py
"""
from pathlib import Path

root = Path(__file__).parent
body = (root / 'src' / 'polka.html').read_text(encoding='utf-8')
head = '''<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#2b1c13">
<meta name="description" content="Półka – przypomnienia o podlewaniu roślin doniczkowych">
<meta name="mobile-web-app-capable" content="yes">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="icons/icon-32.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<style>html,body{margin:0}</style>
</head>
<body>
'''
(root / 'index.html').write_text(head + body + '\n</body>\n</html>\n', encoding='utf-8')
print('index.html gotowy')
