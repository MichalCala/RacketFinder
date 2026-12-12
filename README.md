
# RacketFinder

## Opis projektu

RacketFinder to responsywna strona internetowa umożliwiająca
dobór rakiety tenisowej na podstawie indywidualnych preferencji
oraz charakterystyki gry użytkownika.

## Funkcjonalności

- Dobór rakiet na podstawie poziomu zaawansowania.
- Uwzględnienie stylu gry użytkownika.
- Wybór preferowanych właściwości rakiety.
- Dopasowanie rakiet do określonego budżetu.
- Wyświetlanie rankingu najlepiej dopasowanych rakiet.
- Katalog rakiet tenisowych.
- Poradnik dotyczący parametrów rakiet.
- Formularz kontaktowy.
- Responsywny interfejs użytkownika.

## Technologie

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Git i GitHub
- Whimsical

## Mock-upy

Projekty interfejsu użytkownika zostały przygotowane
w aplikacji Whimsical.

### Wersja desktopowa

![Desktop](mockups/desktop.png)

### Wersja mobilna

![Mobile - top](mockups/mobile-top.png)

![Mobile - bottom](mockups/mobile-bottom.png)

### Wyniki doboru rakiet

![Results](mockups/desktop-results.png)

## Etapy realizacji projektu

- [x] Etap 1 - Przygotowanie struktury projektu i mock-upów.
- [x] Etap 2 - Implementacja struktury HTML.
- [x] Etap 3 - Stylizacja CSS, Bootstrap i responsywność.
- [x] Etap 4 - Implementacja JavaScript i algorytmu doboru rakiet.

## Algorytm doboru rakiet

Aplikacja wykorzystuje bazę 12 modeli rakiet tenisowych.

Każdej rakiecie przyznawane są punkty na podstawie
preferencji użytkownika:

- Poziom zaawansowania - 40 punktów.
- Styl gry - 30 punktów.
- Preferowane właściwości - 30 punktów.

Budżet użytkownika stanowi dodatkowy warunek filtrujący.

Aplikacja sortuje rakiety malejąco według uzyskanej
punktacji i wyświetla maksymalnie trzy najlepiej
dopasowane modele.

## Uruchomienie projektu

Aby uruchomić projekt, należy otworzyć plik index.html
w przeglądarce internetowej lub skorzystać z rozszerzenia
Live Server w Visual Studio Code.

## Informacje dodatkowe

- Ceny rakiet mają charakter orientacyjny i demonstracyjny.
- Algorytm rekomendacji jest autorskim modelem punktowym.
- Formularz kontaktowy działa w trybie demonstracyjnym.
- Projekt nie wymaga backendu ani bazy danych.
- Bootstrap jest ładowany przez CDN.


## Autor

Michał Cała
Projekt indywidualny - Techniki WWW, 2026.
