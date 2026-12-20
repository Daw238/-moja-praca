# Fajranto 3.1

## Nowości w wersji 3.0

- W ustawieniach wybierz „Fajranto · Zachód słońca” i zapisz wygląd. To domyślny motyw nowych instalacji. Aktualizacja zachowuje wcześniejszy wybór.
- Opcja „Dostosuj ekran główny” pozwala ukrywać informacje i zakładki, przesuwać kafelki oraz ustawić dzień wypłaty. Kolejność zmienisz uchwytem lub strzałkami. Zapisz wygląd przed zmianą układu.
- Wybierz miesiąc w kalendarzu, a w Celach ustaw kwotę lub godziny na miesiąc albo rok. Na stronie głównej widać cele miesięczne. Napiwki są oddzielne. Prognoza korzysta ze średniej za dzień kalendarzowy. Kalkulator nie zmienia zapisów.
- Oko ukrywa kwoty w podsumowaniach. Formularze, pliki kopii i wygenerowane wcześniej widżety mogą pokazywać kwoty. Do blokowania dostępu służy PIN.
- Przy aktywnym koncie cele i układ synchronizują się razem z wpisami. Zaktualizuj aplikację na wszystkich urządzeniach przed edycją. Starsze wersje mogą pomijać nowe ustawienia lub nie rozpoznać nowych ilustracji. Do tej aktualizacji nie trzeba zmieniać tabeli mp25.

## Aktualizacja z 2.1, 2.2, 2.3, 2.4, 2.5 lub 2.6.x

Najpierw pobierz kopię zapasową w starej aplikacji i zachowaj ją w Plikach. Wgraj wszystkie rozpakowane pliki do tego samego katalogu co dotychczasowy index.html, na tej samej gałęzi. Zachowaj adres i ikonę aplikacji. Nie przesyłaj kopii JSON do repozytorium. Po publikacji uruchom aplikację z internetem, poczekaj na pobranie nowych plików, zamknij ją i otwórz ponownie. Po dotknięciu dzwonka sprawdź numer 3.1. Jeśli nadal widzisz starszą wersję, ponów otwarcie po zakończeniu publikacji. Nie czyść danych witryny.

## Dzwonek → Kopie i odzyskiwanie

- Zachowana jest baza z 2.1, 2.2 i 2.3. Przy pierwszym odczycie istniejących danych aplikacja tworzy punkt przywracania „Start 2.5”. Przed każdą zmianą wpisów lub wyglądu zapisuje poprzedni stan. Pamięta pięć takich stanów. Cofnięcie ostatniego usunięcia przywraca tylko ten wpis. Przywracanie pełnego stanu i import z pliku zastępują historię i wygląd.
- Lokalne kopie dzielą pamięć aplikacji. Jeśli iPhone ją usunie, znikną razem z historią. Wybierz Pobierz kopię JSON, zapisz plik w iCloud Drive i dopiero po sprawdzeniu pliku potwierdź zapis w aplikacji. Baner przypomni o kolejnym zapisie domyślnie po tygodniu. Aplikacja nie ma dostępu do zawartości iCloud. Eksport obejmuje wpisy, stawkę i wygląd wraz ze zdjęciem, bez poprzednich stanów i ustawień przypomnień.
- W ustawieniach wyglądu wybierz Wczytaj kopię, aby zaimportować plik z wersji 2.1, 2.2, 2.3, 2.4, 2.5 lub 2.6.x.

## Dzwonek → Przypomnienie o godzinach

1. Wybierz dni i godzinę. Zapisz przypomnienie. W aplikacji pojawi się ono po tej godzinie, gdy brakuje zmiany rozpoczynającej się dzisiaj.
2. Aby otrzymywać powiadomienia po zamknięciu aplikacji, wybierz Pobierz alert do Kalendarza. Otwórz plik .ics i dodaj wydarzenie do prywatnego kalendarza. Jeśli iPhone wyświetla sam podgląd, wyślij plik do siebie i otwórz załącznik w Mail. Plik zawiera termin i tekst przypomnienia, bez zarobków.
3. Sprawdź cykliczność oraz alert w chwili rozpoczęcia wydarzenia. Zezwól Kalendarzowi na powiadomienia. Jeśli import nie zachował alertu, ustaw go w wydarzeniu ręcznie. Kalendarz działa niezależnie od aplikacji, również po dodaniu godzin. Aby zmienić termin lub wyłączyć alert, edytuj albo usuń serię w Kalendarzu. Nie importuj jej wielokrotnie.

## Dzwonek → Widżet na iPhone’a

Możesz użyć systemowego widżetu Kalendarza do nadchodzących wydarzeń. Opcjonalny widżet podsumowania wymaga aplikacji Scriptable na iPhonie.

1. W sekcji Pierwsza instalacja skopiuj kod. W Scriptable utwórz nowy skrypt przyciskiem +, wklej kod, nazwij go Fajranto i zapisz.
2. W Fajranto wybierz miesiąc. Otwórz ponownie panel widżetu i skopiuj dane. Domyślnie zarobki są ukryte. Zawartość schowka obejmuje tylko miesiąc, godziny, datę odświeżenia i opcjonalną kwotę.
3. Uruchom skrypt w Scriptable i wybierz Wklej podsumowanie. Jeśli pojawi się pytanie, zezwól na wklejenie. Podsumowanie jest zapisywane lokalnie w Scriptable.
4. Na ekranie początkowym dodaj mały widżet Scriptable. Przytrzymaj go, wybierz edycję i wskaż zapisany skrypt. Aby uaktualnić dane lub ukryć poprzednio wyświetlaną kwotę, powtórz kroki 2–3. System sam ustala moment odświeżenia. Sprawdzaj datę na dole widżetu.

## Personalizacja

Dotknij suwaków w górnym prawym rogu. Wybierz ilustrację, a potem czcionkę i kolor. Zobaczysz podgląd z przykładową kwotą. Zatwierdź przez „Zapisz wygląd”. Opcja „Bez ilustracji” usuwa pasek graficzny. Wzór tła pozostaje niezależny.

Własne zdjęcie jest kadrowane do szerokiego paska. Suwakami ustawisz położenie w obu osiach, powiększenie, szerokość i wysokość. Przy powiększeniu 100% położenie zmienia się tylko tam, gdzie zdjęcie wystaje poza kadr. Ostatnie zdjęcie pozostaje w pamięci na tym urządzeniu i w kopii JSON również po zmianie motywu. Możesz je zastąpić innym. Motywy graficzne nie są oficjalnymi produktami marek.

Czcionka systemowa i 15 dołączonych czcionek działają offline. Licencje w pliku style.css.


## Uruchomienie na iPhonie

1. Rozpakuj ZIP w aplikacji Pliki. Na GitHubie utwórz repozytorium lub otwórz istniejące. Przy aktualizacji z wersji wcześniejszej niż 2.1 zachowaj dane osobno. Starsze formaty mogą być niezgodne.
2. Przez Add file → Upload files wgraj zawartość rozpakowanego folderu. Plik index.html musi być w głównym katalogu repozytorium. Zatwierdź przez Commit changes. Nigdy nie wgrywaj tam prywatnej kopii JSON.
3. W Settings → Pages wybierz Deploy from a branch, gałąź main (lub właściwą gałąź projektu) i katalog / (root). Zapisz. Po publikacji otwórz adres z Visit site w Safari.
4. Wybierz Udostępnij → Dodaj do ekranu początkowego. Jeśli widzisz przełącznik otwierania jako aplikacji internetowej, włącz go. Uruchom ikonę z internetem i sprawdź komunikat offline w ustawieniach. Dopiero wtedy zacznij dodawać wpisy. Sam ZIP ani podgląd HTML w Plikach nie uruchamiają trybu offline.

## Korzystanie

- Strzałki zmieniają miesiąc. Dzisiaj wraca do bieżącej daty. Kropka oznacza pracę, obrys oznacza dzisiaj. Wybierz dzień i dodaj zmianę. Dotknij wpisu, aby go zmienić lub usunąć.
- Podaj stawkę na rękę i napiwki gotówkowe. Kwota na rękę obejmuje tylko wynagrodzenie za godziny. Napiwki widać osobno. Po aktualizacji odśwież dane widżetu, aby zastąpić poprzednią kwotę. Nowa zmiana podpowiada ostatnio dodaną stawkę. Wcześniejsze wpisy zachowują własne stawki.
- Wcześniejsza godzina końca oznacza kolejny dzień. Zmiana trwa krócej niż dobę. Aplikacja liczy wpisane godziny zegarowe bez korekty czasu letniego i zimowego. W razie potrzeby skoryguj godziny ręcznie. Płaca jest zaokrąglana do groszy dla całej zmiany, a po północy pozostała kwota trafia do kolejnego dnia. Napiwki przypadają na dzień rozpoczęcia. Edycja i usuwanie obejmują całą zmianę.
- W prawym górnym rogu ustaw wygląd i wybierz Zapisz wygląd. Tam też pobierzesz kopię wszystkich miesięcy i ustawień.

## Bezpieczeństwo danych

W trybie lokalnym zapis działa w IndexedDB. Konto z aktywną chmurą synchronizuje wpisy i wygląd bez własnego zdjęcia. Nie usuwaj aplikacji przed potwierdzeniem zapisu. Safari i aplikacja z ikony mogą używać osobnych magazynów. Zmiana adresu, wyczyszczenie danych, usunięcie aplikacji albo zwolnienie pamięci przez system może spowodować utratę dostępu do wpisów. Regularnie pobieraj kopię JSON do iCloud Drive, zwłaszcza przed aktualizacją. Wczytanie kopii v2.1, v2.2, v2.3, v2.4 lub v2.5 zastępuje całą historię oraz wygląd po potwierdzeniu. Zachowaj najpierw aktualną kopię. Plik zawiera zarobki w postaci jawnej.

## Zmiany w 2.6

- Statystyki → Rok prezentuje czas, wypłatę bez napiwków, liczbę dat z pracą i oddzielne napiwki. Wykres zmienisz listą w prawym rogu. Wybierz słupek i przejdź do porównania. Różnica to drugi miesiąc minus pierwszy. Wliczane są wszystkie wpisy, także w niepełnych miesiącach i przyszłe. Średnia miesięczna obejmuje tylko miesiące z wpisami. Stawka efektywna jest ważona czasem.
- Kłódka otwiera ustawienia PIN i informację o danych. Zrób kopię przed ustawieniem kodu. PIN osłania interfejs w tej instalacji. Nie szyfruje historii i nie zastępuje systemowej blokady ekranu. Nie istnieje funkcja odzyskiwania PIN. W razie zapomnienia możesz zalogować się na innym urządzeniu po wcześniej zsynchronizowane dane.
- W panelu konta przed wylogowaniem opcjonalnie zaznacz usunięcie pamięci offline. Utracisz lokalne kopie poprzednich stanów tego konta, zdjęcie i preferencje przypomnień. Eksporty, dane trybu lokalnego, inne instalacje, Kalendarz i widżet pozostaną. Wyloguj się i usuń dane osobno na każdym urządzeniu.
- Usuwanie konta wymaga jednokrotnego uruchomienia przez właściciela osobnego skryptu Usuwanie-konta-2.6.sql w Supabase SQL Editor. Wykonanie skryptu tylko instaluje funkcję. Przycisk wymaga zalogowania w ciągu ostatnich 5 minut. Usuwa konto Supabase i powiązany wiersz mp25 przez istniejący klucz obcy ON DELETE CASCADE. Nie używaj w projekcie współdzielonym przez inne aplikacje. Sprawdź najpierw na pustym koncie testowym. Błąd usuwania może oznaczać brak uprawnień, funkcji lub zależności w bazie. Bez skryptu pozostałe funkcje działają.
- Przed udostępnieniem publicznym uzupełnij informację o prywatności o dane administratora, kontakt i zasady retencji. Włącz 2FA dla swoich kont Google, GitHub i Supabase. Ustawienia te należą do właściciela kont, aplikacja ich nie zmienia.
W wersji 2.6.1 cofanie usunięcia i przypomnienie o kopii znajdziesz po dotknięciu dzwonka obok kłódki. Kropka oznacza dostępne działania.

## Fajranto 2.6.2

Nowa nazwa aplikacji i ikona zachodu słońca. Zachowaj nazwę repozytorium i adres strony. Nazwa na ekranie logowania u Google zależy od konfiguracji Google Auth Platform. Istniejące przypomnienia w Kalendarzu i skrypt w Scriptable nie aktualizują się automatycznie.

## Aktualizacje 2.6.3 i nowsze

Po załadowaniu nowej wersji pojawia się okno zmian. OK zapamiętuje potwierdzenie w tej instalacji. Dzwonek → Historia aktualizacji otwiera też starsze wpisy. Po ponownej instalacji lub wyczyszczeniu pamięci komunikat może wrócić.
Przy wydawaniu kolejnej wersji dopisz na początku releases.js obiekt z nowym numerem i trzema listami zmian oraz podnieś numer pamięci podręcznej w sw.js. Opisy zmian przygotowuje autor aktualizacji.
