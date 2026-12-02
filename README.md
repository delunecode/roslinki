# Półka 🪴

Aplikacja na telefon z przypomnieniami o podlewaniu roślin doniczkowych. Rośliny stoją na drewnianej półce: ta, która najbardziej chce pić, zawsze stoi z lewej.

## Instalacja na Androidzie

1. Otwórz adres aplikacji w **Chrome**: `https://delunecode.github.io/roslinki/`
2. Menu **⋮** → **Zainstaluj aplikację** (albo **Dodaj do ekranu głównego**).
3. Otwieraj Półkę z ikony na ekranie głównym.

## Przeniesienie roślin z wersji w Claude

1. W wersji w Claude: **Menu → O aplikacji → Zapisz kopię**.
2. W zainstalowanej Półce: **Menu → O aplikacji → Wczytaj kopię** i wybierz zapisany plik.

## Powiadomienia

**Menu → Przypomnienia → Włącz powiadomienia**, potem **Wyślij próbne**, żeby sprawdzić, czy działają.

- Powiadomienie przychodzi tylko wtedy, gdy któraś roślina ma termin albo jest po terminie. Przypomina codziennie, dopóki jej nie podlejesz.
- Telefon sprawdza rośliny w tle mniej więcej raz dziennie, po ustawionej godzinie. Dokładną porę wybiera Android i bywa, że po kilku dniach korzystania z aplikacji.
- Działa tylko w aplikacji zainstalowanej z Chrome.

## Dane

Rośliny zapisują się w pamięci telefonu, nie na serwerze. Rób czasem kopię zapasową (**Menu → O aplikacji**), zwłaszcza przed zmianą telefonu albo czyszczeniem danych Chrome.

## Dla programisty

- `src/polka.html` – cała aplikacja (ten sam plik działa jako artefakt w Claude).
- `python3 build.py` – składa `index.html` z nagłówkiem PWA.
- `sw.js` – działanie offline i sprawdzanie roślin w tle (Periodic Background Sync).
- `manifest.webmanifest`, `icons/` – instalacja na ekranie głównym.

Strona jest publikowana przez GitHub Pages z gałęzi `main`, z katalogu głównego.
