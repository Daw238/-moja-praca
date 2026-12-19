# Moja Praca 2.1

## Uruchomienie na iPhonie

1. Rozpakuj ZIP w aplikacji Pliki. Na GitHubie utwórz repozytorium lub otwórz istniejące. Przed aktualizacją zachowaj poprzednie pliki i wyeksportuj dane starej aplikacji. Ta wersja powstała od nowa i nie migruje starszych baz automatycznie.
2. Przez Add file → Upload files wgraj zawartość rozpakowanego folderu. Plik index.html musi być w głównym katalogu repozytorium. Zatwierdź przez Commit changes. Nigdy nie wgrywaj tam prywatnej kopii JSON.
3. W Settings → Pages wybierz Deploy from a branch, gałąź main (lub właściwą gałąź projektu) i katalog / (root). Zapisz. Po publikacji otwórz adres z Visit site w Safari.
4. Wybierz Udostępnij → Dodaj do ekranu początkowego. Jeśli widzisz przełącznik otwierania jako aplikacji internetowej, włącz go. Uruchom ikonę z internetem i sprawdź komunikat offline w ustawieniach. Dopiero wtedy zacznij dodawać wpisy. Sam ZIP ani podgląd HTML w Plikach nie uruchamiają trybu offline.

## Korzystanie

- Strzałki zmieniają miesiąc. Dzisiaj wraca do bieżącej daty. Kropka oznacza pracę, obrys oznacza dzisiaj. Wybierz dzień i dodaj zmianę. Dotknij wpisu, aby go zmienić lub usunąć.
- Podaj stawkę na rękę i napiwki gotówkowe. Suma u góry obejmuje obie kwoty. Nowa zmiana podpowiada ostatnio dodaną stawkę. Wcześniejsze wpisy zachowują własne stawki.
- Wcześniejsza godzina końca oznacza kolejny dzień. Zmiana trwa krócej niż dobę. Aplikacja liczy wpisane godziny zegarowe bez korekty czasu letniego i zimowego. W razie potrzeby skoryguj godziny ręcznie. Płaca jest zaokrąglana do groszy dla całej zmiany, a po północy pozostała kwota trafia do kolejnego dnia. Napiwki przypadają na dzień rozpoczęcia. Edycja i usuwanie obejmują całą zmianę.
- W prawym górnym rogu ustaw wygląd i wybierz Zapisz wygląd. Tam też pobierzesz kopię wszystkich miesięcy i ustawień.

## Bezpieczeństwo danych

Zapis jest lokalny w IndexedDB. Brak konta i synchronizacji. Safari i aplikacja z ikony mogą używać osobnych magazynów. Zmiana adresu, wyczyszczenie danych, usunięcie aplikacji albo zwolnienie pamięci przez system może spowodować utratę dostępu do wpisów. Regularnie pobieraj kopię JSON do iCloud Drive, zwłaszcza przed aktualizacją. Wczytanie kopii v2.1 zastępuje całą historię oraz wygląd po potwierdzeniu. Zachowaj najpierw aktualną kopię. Plik zawiera zarobki w postaci jawnej.
