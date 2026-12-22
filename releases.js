// Dodaj nową wersję na początku listy. Zmień również numer w sw.js.
self.fajrantoReleases=[
{version:'0.6.7 Beta',fixed:[loc312('Sprawdzanie aktualizacji w Centrum diagnostycznym nie przenosi już do ustawień.','Checking for updates in Diagnostics keeps you on the same screen.','Перевірка оновлень у діагностиці більше не відкриває налаштування.')],added:[loc312('Wynik sprawdzenia i wersje aplikacji oraz serwera zobaczysz pod przyciskiem.','View the result and both versions below the button.','Результат і обидві версії відображаються під кнопкою.')] },
{version:'0.6.6 Beta',added:[loc312('W ustawieniach aktualizacji zobaczysz numer wersji dostępnej na serwerze.','Update settings show the server version.','У налаштуваннях оновлень видно версію на сервері.')],fixed:[loc312('Baner pojawia się już po wykryciu nowej wersji. Jeśli pobieranie utknie, możesz je ponowić.','The banner appears upon detection. Incomplete downloads can be retried.','Банер з’являється після виявлення оновлення. Завантаження можна повторити.')] },
{version:'0.6.5 Beta',changed:[loc312('Strzałka nad kalendarzem przypomina, że przesunięcie w bok zmienia miesiąc.','A two-way arrow above the calendar reminds you to swipe to change months.','Подвійна стрілка над календарем нагадує про зміну місяця гортанням.'),loc312('Uchwyt na dole pokazuje kierunek gestu. Przesuń go lub stuknij, aby rozwinąć albo zwinąć skróty.','The bottom handle shows which way to swipe. Swipe or tap to toggle shortcuts.','Нижня стрілка показує напрямок руху. Проведіть або торкніться, щоб відкрити чи згорнути ярлики.')],removed:[loc312('Znikające podpowiedzi tekstowe przy kalendarzu i dolnym pasku.','Temporary text hints on the calendar and bottom bar.','Тимчасові текстові підказки календаря та нижньої панелі.')] },
{version:'0.6.4 Beta',changed:[loc312('Automatyczne sprawdzanie wersji co minutę w otwartej aplikacji i po powrocie do niej.','Check for updates every minute while open and when returning.','Перевірка оновлень щохвилини у відкритому застосунку та після повернення.')],fixed:[loc312('Powiadomienie o aktualizacji pozostaje widoczne po przewinięciu ekranu i w ustawieniach.','The update banner stays visible when scrolling and in settings.','Повідомлення про оновлення видно під час прокручування та в налаштуваннях.'),loc312('Nowa wersja wykryta po otwarciu czeka na potwierdzenie.','Updates detected after opening wait for confirmation.','Оновлення, виявлене після відкриття, чекає підтвердження.')] },
{version:'0.6.3 Beta',added:[loc312('Ikony i krótkie opisy opcji w menu „Moja praca”.','Icons and short descriptions in My work.','Піктограми й короткі описи в меню «Моя робота».')],changed:[loc312('„Praca i wynagrodzenie” ma teraz nazwę „Moja praca”.','Work and pay is now called My work.','«Робота й зарплата» тепер має назву «Моя робота».'),loc312('Opcje podzielono na Zatrudnienie, Rozliczenia i Ustawienia.','Options are grouped under Employment, Pay and Settings.','Опції згруповано за розділами Зайнятість, Виплати й Налаштування.')],removed:[]},
{version:'0.6.2 Beta',added:[loc312('Podgląd bieżącego ekranu podczas wyboru widżetów.','Preview your current home screen while choosing widgets.','Перегляд головного екрана під час вибору віджетів.')],changed:[loc312('Poprawiono kolejność kafelków po odświeżeniu i zmianie dnia.','Fixed card order on refresh and day changes.','Виправлено порядок карток після оновлення та зміни дня.'),loc312('Centrum personalizacji i zestawy wyglądu są w zakładce Zestawy w menu wyglądu.','Personalization and saved styles are under Sets in Appearance.','Персоналізація та збережені стилі в розділі Набори у Вигляді.'),loc312('Ujednolicono wygląd ustawień nawigacji i ekranu głównego.','Navigation and home settings now share a design.','Узгоджено вигляд налаштувань навігації та головного екрана.')],removed:[]},
{version:'0.6.1 Beta',added:[loc312('Galeria kafelków z podglądem i kategoriami.','Widget gallery with previews and categories.','Галерея віджетів із переглядом і категоріями.'),loc312('Krótkie podpowiedzi o gestach w kalendarzu, na kafelkach i pasku.','Gesture tips for the calendar, cards and navigation.','Підказки про жести в календарі, на картках і панелі.')],changed:[loc312('Przytrzymaj kafelek i przeciągnij. Pozostałe zrobią mu miejsce.','Hold and drag a card. The others move aside.','Утримуйте та перетягуйте картку. Інші звільнять місце.'),loc312('Przesuwaj ikony na podglądzie dolnego paska.','Rearrange icons on a live navigation preview.','Перетягуйте значки на макеті нижньої панелі.'),loc312('Płynne otwieranie ustawień, prywatności i powiadomień.','Smooth opening for settings, privacy and notifications.','Плавне відкриття налаштувань, приватності та сповіщень.')],removed:[]},
{version:'0.6.0 Beta',added:[
loc312('Rozwiń dolny pasek gestem w górę lub dotknij uchwytu. Wybierz własne skróty.','Swipe up or tap the handle to customize navigation.','Проведіть угору або торкніться ручки та налаштуйте навігацію.'),
loc312('Passport z rekordami i odznakami. Arcade jest w przygotowaniu.','Passport with records and badges. Arcade is in development.','Passport з рекордами та нагородами. Arcade у розробці.'),
loc312('Dodaj godziny do kilku dni naraz. Formularz pamięta ostatni sposób wpisywania czasu.','Log multiple dates and remember the last entry mode.','Додавайте години за кілька днів. Форма пам’ятає спосіб введення.'),
loc312('Zapisuj własne układy i zestawy wyglądu na urządzeniu.','Save custom layouts and styles on this device.','Зберігайте макети та стилі на пристрої.'),
loc312('Diagnostyka, raport błędów i tryb bezpieczny w ustawieniach.','Diagnostics, error reports and safe mode in Settings.','Діагностика, звіти та безпечний режим у налаштуваннях.')],
changed:[loc312('Przytrzymaj kafelek i przeciągnij go na nowe miejsce lub do kosza. Dodawanie jest na dole ekranu.','Hold a card to move or hide it. Add cards at the bottom.','Утримуйте картку, щоб перемістити чи приховати її. Додавайте картки внизу.'),loc312('Nowa animacja otwierania Fajrant!','New opening animation for Clock Out!','Нова анімація відкриття Fajrant!')],removed:[]},
{version:'0.5.2 Beta',added:[loc312('Komunikat o gotowej aktualizacji z opcjami „Aktualizuj teraz” i „Później”.','Update notice with Update now and Later.','Сповіщення з кнопками «Оновити зараз» і «Пізніше».'),loc312('W ustawieniach sprawdzisz wersję i historię zmian.','Check versions and release history in Settings.','Перевіряйте версію та історію змін у налаштуваннях.')],changed:[loc312('Po ponownym uruchomieniu zobaczysz zmiany w nowej wersji.','See what changed on restart.','Після перезапуску ви побачите зміни.')]}, 
{version:'0.5.1 Beta',added:[loc312('Poziom wkurwienia w sekcji Inne. Wybierz szybę, szybkowar albo ostatni nerw.','Rage meter under Other. Choose glass, cooker or last nerve.','Рівень злості в розділі Інше. Оберіть скло, скороварку чи останній нерв.'),loc312('100 kliknięć do pełna. Historia zostaje na tym urządzeniu.','100 taps to fill. History stays on this device.','100 натискань до максимуму. Історія залишається на цьому пристрої.')]}, 
{version:'0.5.0 Beta',added:[
loc312('Profil Dostawca jedzenia w kreatorze i zestawach.','Food delivery profile in setup and presets.','Профіль доставки їжі в майстрі та наборах.'),
loc312('Osobne liczniki wyjazdów, zamówień i napiwków.','Separate trip, order and tip counters.','Окремі лічильники виїздів, замовлень та чайових.'),
loc312('Historia dostaw, godziny szczytu i rekordy.','Delivery history, peak hours and records.','Історія доставок, години пік і рекорди.'),
loc312('Wpisz sam czas pracy w każdym profilu.','Log duration only in any profile.','Вводьте тривалість роботи в кожному профілі.')]},

{version:'0.4.3 Beta',added:[loc312('Słońce i księżyc na górnym pasku przełączają jasne i ciemne kafelki.','Use the sun and moon in the top bar to switch card colors.','Сонце й місяць угорі перемикають світлі та темні картки.')],changed:[loc312('Wybrana jasność kafelków zostaje na tym urządzeniu po zmianie motywu.','Card brightness is remembered on this device across themes.','Яскравість карток зберігається на цьому пристрої після зміни теми.')]}, 
{version:'0.4.2 Beta',changed:[loc312('Kafelki, formularze i dolny pasek dopasowują się do kolorów motywu.','Cards, forms and navigation match your theme.','Картки, форми й навігація відповідають темі.')],fixed:[loc312('Czytelne kwoty w podsumowaniu roku i porównaniu miesięcy.','Improved contrast for yearly totals and comparisons.','Кращий контраст підсумків року й порівнянь.')]}, 
{version:'0.4.1 Beta',added:[
loc312('Cztery tryby ruchu w ustawieniach efektów.','Four motion modes in Effects.','Чотири режими руху в ефектах.'),
loc312('Lokalne kopie dzienne w historii kopii.','Local daily backups in backup history.','Щоденні локальні копії в історії.')],
changed:[loc312('Animacje zwalniają po 15 s i zatrzymują się po 30 s bezczynności.','Animations slow after 15 s and pause after 30 s of inactivity.','Анімації сповільнюються через 15 с і зупиняються через 30 с бездіяльності.'),
loc312('Galeria ładuje zdjęcia przy przewijaniu.','Gallery photos load as you scroll.','Фото завантажуються під час прокручування.'),
loc312('Chmura najpierw sprawdza wersję danych.','Cloud sync checks the data version first.','Спочатку перевіряється версія даних у хмарі.')]},

{version:'0.4.0 Beta',added:[
loc312('Sześć układów startowych i podgląd ekranu.','Six starter layouts and a preview.','Шість варіантів і попередній перегляд.'),
loc312('Kafelki wypłaty, grafiku, kierowcy i osiągnięć.','Pay, schedule, driver and achievement cards.','Картки виплат, графіка, водія та досягнень.'),
loc312('Przytrzymaj kafelek, aby go dostosować.','Hold a card to customize it.','Утримуйте картку для налаштування.')],
changed:[loc312('Wybieraj osobno skróty Fajrant! i kafelki główne.','Choose quick actions and home cards separately.','Окремо вибирайте швидкі дії та картки.'),
loc312('Kreator prowadzi przez sześć kroków.','Setup now has six steps.','Майстер містить шість кроків.')]},

{version:'0.3.2 Beta',added:[
loc312('Dopasuj kadr osobno dla każdego motywu w wyglądzie lub kreatorze.','Adjust framing per theme in Appearance or the wizard.','Налаштуйте кадр кожної теми в оформленні або майстрі.'),
loc312('Tapetę możesz powiększyć i przesunąć niezależnie od ilustracji.','Zoom and move the wallpaper separately.','Масштабуйте та переміщуйте шпалери окремо.')],
changed:[loc312('Wybór motywu ustawia pasującą tapetę i wzór.','Selecting a theme sets a matching wallpaper and pattern.','Вибір теми встановлює відповідні шпалери та візерунок.')],
fixed:[loc312('Wróciła Sakura z bramą torii nad wodą.','Restored Sakura with the lakeside torii gate.','Повернули Сакуру з воротами торії біля води.')]},

{version:'0.3.1 Beta',added:[
loc312('Dotknij dnia w kalendarzu i wybierz „Dodaj godziny”.','Tap a calendar date and choose “Add hours”.','Торкнися дати в календарі й вибери «Додати години».'),
loc312('Galeria ma 15 kategorii po 3 motywy.','The gallery has 15 categories with 3 themes each.','У галереї 15 категорій по 3 теми.')],
changed:[loc312('Domyślne podsumowanie zmiany to pełna animacja przez 5 sekund.','The default shift summary is a 5-second animation.','Типово підсумок зміни показується з анімацією 5 секунд.')],
removed:[loc312('Wycofane motywy zniknęły z galerii. Zapisany wygląd pozostaje.','Retired themes are hidden. Your saved appearance stays.','Вилучені теми приховано. Збережене оформлення залишається.')]},

{version:'0.3.0 Beta',added:[
loc312('W ustawieniach znajdziesz „Praca i wynagrodzenie”, osobne miejsca pracy i historię stawek.','Work and pay, separate workplaces and rate history in settings.','Робота й зарплата, місця роботи та історія ставок у налаштуваннях.'),
loc312('Dotknij wypłaty, aby porównać przelewy z rozliczeniem i pobrać PDF.','Tap pay to check transfers and download a PDF.','Торкніться суми для перевірки переказів і завантаження PDF.'),
loc312('Grafik, prognoza, automatyczne dodatki nocne i nadgodziny.','Schedule, forecast, night and overtime pay.','Графік, прогноз, нічні й понаднормові доплати.'),
loc312('Kalkulator netto i brutto z szacunkami dla Polski na 2026 rok.','Net and gross estimates for Poland in 2026.','Оцінки нетто й брутто для Польщі у 2026 році.')],
changed:[loc312('Fajrant! otwiera menu godzin, premii, potrąceń, zaliczek i innych wpisów.','Fajrant! opens a menu for hours, bonuses, deductions, advances and more.','Меню годин, премій, утримань та авансів відкривається центральною кнопкою.')]},

{version:'0.2.2 Beta',added:[
loc312('W czwartym kroku kreatora wybierzesz tematy powiadomień, godziny i dni tygodnia.','Choose notification topics, times and weekdays in step four.','На четвертому кроці виберіть теми, час і дні сповіщень.'),
loc312('W trybie kierowcy ustawisz też przypomnienia o przebiegu i zleceniach.','Driver mode adds mileage and job reminders.','У режимі водія можна налаштувати нагадування про пробіг і замовлення.')],
fixed:[loc312('Wyśrodkowano przycisk kreatora i dodano odstęp pod wyborem języka.','Centered the setup button and added space below languages.','Кнопку майстра відцентровано й додано відступ під вибором мови.')]},

{version:'0.2.1 Beta',added:[
loc312('Kreator z wersji 0.2.0 jest w tej aktualizacji. Otworzysz go w „Wygląd i dane”.','The 0.2.0 setup wizard is included. Find it in Appearance and data.','Майстер з версії 0.2.0 доступний у розділі «Вигляд і дані».'),
loc312('Motywy mają cztery zakładki — Galeria, Fajranto, Nagrody i Ulubione.','Themes now have Gallery, Fajranto, Rewards and Favorites tabs.','Теми мають вкладки Галерея, Fajranto, Нагороди й Обране.')],
changed:[
loc312('Osiągnięcia otworzysz pucharem na górnym pasku.','Open achievements with the trophy in the top bar.','Натисніть кубок угорі, щоб відкрити досягнення.'),
loc312('W „Dostosuj ekran główny” zobaczysz podgląd układu. Posiedzenie włączysz w zakładce Inne.','Preview the layout in Customize home. Find the toilet timer under Other.','Переглядайте зміни головного екрана. Засідання доступне на вкладці Інше.'),
loc312('Tytuły powiadomień wskazują temat wiadomości.','Notification titles show the topic.','Заголовки сповіщень показують тему.')],
removed:[
loc312('Wrapped, „Mam dość!” i stare przypomnienie o godzinach w aplikacji. Powiadomienia na telefon pozostają pod dzwonkiem.','Wrapped, “I’ve had it!” and the old in-app hours reminder. Phone notifications remain under the bell.','Wrapped, «З мене досить!» і старе нагадування про години. Сповіщення доступні під дзвіночком.')]},

{version:'0.2.0 Beta',added:[
loc312('Przy pierwszym uruchomieniu wybierzesz podstawowe funkcje, dodatki i motyw.','Choose essentials, extras and a theme on first launch.','Під час першого запуску виберіть основні функції, додатки й тему.'),
loc312('Podgląd pokazuje wybrane elementy na przykładowych danych.','Preview your choices with sample data.','Переглядайте зміни на прикладі умовних даних.'),
loc312('Kreator możesz otworzyć w dowolnym momencie w sekcji „Wygląd i dane”.','Reopen the setup wizard anytime in Appearance and data.','Майстер налаштування завжди доступний у розділі «Вигляд і дані».')
]},

{version:'0.1.9 Beta',added:[
loc312('W dzwonku ustaw osobne dni i godziny przypomnień kierowcy o początku dnia, końcu dnia i niepełnym wpisie.','Set separate days and times for driver start, end and incomplete records under the bell.','Налаштуйте окремі дні та час нагадувань водія про початок, кінець дня й неповний запис.'),
loc312('Kalendarz i licznik urlopu możesz włączać niezależnie w ustawieniach ekranu głównego.','Show the calendar and vacation balance independently in home settings.','Окремо вмикайте календар і лічильник відпустки в налаштуваннях екрана.')],changed:[
loc312('Kalendarz pokazuje miesiąc i rok nad panelem kierowcy.','The calendar shows the month and year above the driver panel.','Календар над панеллю водія показує місяць і рік.'),
loc312('Propozycję włączenia powiadomień możesz odłożyć o 4 dni lub wyłączyć.','Snooze notification suggestions for four days or dismiss them permanently.','Відкладіть пропозицію сповіщень на 4 дні або вимкніть її.')]},

{version:'0.1.8 Beta',added:[
loc312('Panel kierowcy przejmuje ilustrację i efekty wybranego motywu.','The driver panel follows your theme and its effects.','Панель водія використовує ілюстрацію та ефекти вибраної теми.')],changed:[
loc312('Zdjęcie pojazdu pozostaje obok nazwy. Liczniki i kwoty mają osobne tło.','Vehicle photos stay beside the name. Counters and amounts have a separate background.','Фото залишається біля назви авто. Лічильники та суми мають окремий фон.')]},

{version:'0.1.7 Beta',added:[
loc312('W ustawieniach kierowcy wybierz stałą pensję netto od wybranego miesiąca.','Choose a fixed monthly net salary in driver settings.','Виберіть фіксовану зарплату в налаштуваннях водія.'),
loc312('Porównaj pensję z przebiegiem i godzinami z Fajrant!','See pay per kilometre and per hour worked.','Переглядайте дохід за кілометр і годину.')],changed:[
loc312('Wybieraj datę we wpisie dnia. Przy stałej pensji ukrywamy prowizję i stawki.','Choose the entry date. Fixed pay hides commission and rates.','Вибирайте дату запису. За фіксованої зарплати ставки та комісія приховані.')]},

{version:'0.1.6 Beta',changed:[
loc312('Osobne liczniki zleceń dla usprawnień, holowania i wynajmu w widoku dnia i podsumowaniu miesiąca.','Separate roadside repair, towing and rental counts for each day and month.','Окремі лічильники ремонту, буксирування й оренди за день та місяць.'),
loc312('Starsze zlecenia zachowują wartość. Możesz je przypisać do kategorii we wpisie dnia.','Older jobs retain their value. Assign categories in the daily entry.','Попередні замовлення зберігають вартість. Категорії можна змінити в записі дня.')]},

{version:'0.1.5 Beta',added:[
loc312('Włącz tryb kierowcy w ustawieniach. Dodawaj pojazdy i zdjęcia zapisane na tym urządzeniu.','Enable driver mode in settings. Add vehicles and device-local photos.','Увімкніть режим водія в налаштуваннях. Додавайте авто й локальні фото.'),
loc312('Zapisuj przebieg i zlecenia. Rozliczaj płatne kilometry, dniówkę, prowizję i dodatki.','Track mileage and jobs. Combine paid distance, daily rates, commission and extras.','Записуйте пробіг і замовлення. Поєднуйте кілометраж, денну ставку, комісію та доплати.'),
loc312('W panelu kierowcy sprawdzisz wynik miesiąca razem z godzinówką, bez napiwków.','The driver panel shows monthly earnings including hourly pay without tips.','Панель водія показує місячний дохід з погодинною оплатою без чайових.')]},

{version:'0.1.4 Beta',added:[
loc312('„Posiedzenie zarządu” liczy czas i kwotę dla zabawy, bez zmian w historii, wypłacie i odznakach.','The toilet timer estimates pay for fun without changing history, pay or badges.','Таймер для розваги рахує час і суму без змін в історії, зарплаті чи відзнаках.'),
loc312('„Mam dość!” rozrzuca elementy ekranu i składa je z powrotem.','“I’ve had it!” scatters the screen and puts it back together.','«З мене досить!» розкидає елементи екрана і збирає їх назад.'),
loc312('Oba przyciski znajdziesz pod kalendarzem. Możesz je ukryć w ustawieniach.','Both buttons are below the calendar. Hide them in settings.','Обидві кнопки розміщені під календарем. Їх можна приховати в налаштуваннях.')]},

{version:'0.1.3 Beta',added:[
loc312('Animacja przy uruchomieniu zmienia się zależnie od pory dnia.','The opening animation follows the time of day.','Анімація запуску змінюється залежно від часу доби.'),
loc312('W zakładce Efekty możesz obejrzeć podgląd, wybrać porę dnia lub wyłączyć animację na tym urządzeniu.','In Effects, preview the animation, choose a time of day or turn it off on this device.','У розділі ефектів можна переглянути анімацію, вибрати час доби або вимкнути її на цьому пристрої.')]},

{version:'0.1.2 Beta',changed:[
loc312('Do odznak zaliczamy dziennie do 1 200 zł zarobków i 150 zł napiwków.','Daily badge limits are now PLN 1,200 in pay and PLN 150 in tips.','Денні ліміти для відзнак зросли до 1 200 зл заробітку та 150 зл чайових.'),
loc312('Akceptujemy stawki do 600 zł/h i pojedyncze napiwki do 1 500 zł.','Rates up to PLN 600/h and individual tips up to PLN 1,500 now qualify.','Враховуємо ставки до 600 зл/год і окремі чайові до 1 500 зл.')]},

{version:'0.1.1 Beta',added:[loc312('Logowanie Google i informacja o zapisie w chmurze na ekranie głównym.','Google sign-in and cloud storage information on the home screen.','Вхід через Google та інформація про хмару на головному екрані.')],changed:[loc312('Do osiągnięć liczą się zakończone zmiany. Limity kwot znajdziesz w Osiągnięciach.','Only completed shifts count. See Achievements for daily limits.','Враховуємо завершені зміни. Ліміти в розділі досягнень.')],fixed:[loc312('Zawyżona stawka nie odblokuje odznak za zarobki. Zachowujesz wcześniejsze nagrody.','Excessive rates no longer unlock earnings badges. Past rewards are kept.','Завищена ставка більше не відкриває відзнаки за заробіток. Попередні нагороди залишаються.')]},

{version:'0.1 Beta',
added:[
loc312('46 osiągnięć i 13 motywów do odblokowania.','46 achievements and 13 unlockable themes.','46 досягнень і 13 тем для розблокування.'),
loc312('Fajranto Dynamic dopasowuje niebo do pory dnia.','Fajranto Dynamic follows the time of day.','Fajranto Dynamic змінює небо за часом доби.'),
loc312('Roczne podsumowanie Fajranto Wrapped.','Fajranto Wrapped annual recap.','Річний огляд Fajranto Wrapped.'),
loc312('Licznik urlopu i zmiana miesięcy gestem.','Vacation tracker and swipe between months.','Лічильник відпусток і зміна місяця свайпом.')],
changed:[
loc312('Nowe nazwy, kategorie, wyszukiwarka i efekty motywów.','New theme names, categories, search and effects.','Нові назви, категорії, пошук та ефекти тем.'),
loc312('Zaczynamy od 0.1 Beta. Starsze wydania znajdziesz w archiwum.','We’re starting at 0.1 Beta. Earlier releases are in the archive.','Починаємо з 0.1 Beta. Попередні версії залишилися в архіві.')],fixed:[],removed:[]},

 {legacy:true,version:'3.3.0',added:[loc312('Plus na przycisku Fajrant! otwiera formularz godzin. Obwódka pulsuje do zapisania dzisiejszej pracy.','Tap Clock Out! to add hours. The ring pulses until you log work for today.','Натисни «Шабаш!», щоб додати години. Обідок пульсує до запису роботи за сьогодні.'),loc312('Jedna galeria z ulubionymi, 12 nowymi motywami i podglądem na żywo.','One gallery with favorites, 12 new themes and live preview.','Єдина галерея з обраним, 12 новими темами й попереднім переглядом.')],fixed:[loc312('Ilustrację i ruch możesz wyłączyć osobno.','Disable artwork and motion independently.','Ілюстрацію та рух можна вимкнути окремо.')],removed:[loc312('Osobną listę motywów przenieśliśmy do galerii.','The separate theme list is now part of the gallery.','Окремий список тем перенесено до галереї.')]},

 {legacy:true,version:'3.2.1',added:[],fixed:[loc312('Większe kropki z obwódką wyróżniają dni pracy także po zaznaczeniu.','Larger outlined dots mark workdays, including the selected day.','Більші крапки з обводкою позначають робочі дні, зокрема вибраний день.'),loc312('Nagłówek i wybór miesiąca dopasowują się do tapety. Nazwy miesięcy zaczynają się wielką literą.','The header and month selector blend into the wallpaper. Month names start with a capital letter.','Заголовок і вибір місяця поєднуються зі шпалерами. Назви місяців починаються з великої літери.')],removed:[loc312('Usunięto tła pod nazwą, ikonami i strzałkami.','Removed the tiles behind the name, icons and arrows.','Прибрано плитки під назвою, значками та стрілками.') ]},

 {legacy:true,version:'3.2.0',added:[loc312('Fajrant! Po dodaniu zmiany zobaczysz podsumowanie dnia.','Clock Out! See your daily summary after adding a shift.','Шабаш! Після додавання зміни побачиш підсумок дня.'),loc312('Wybierz animację, tapetę i rozmiar tekstu w ustawieniach.','Choose animations, wallpaper and text size in settings.','Вибирай анімацію, шпалери й розмір тексту в налаштуваннях.'),loc312('Dotknij wybranej daty ponownie, aby oznaczyć wolne, urlop, L4 lub święto.','Tap a selected date again to mark time off, vacation, sick leave or a holiday.','Торкнися вибраної дати ще раз, щоб позначити вихідний, відпустку, лікарняний або свято.')],fixed:[loc312('Efekty uwzględniają systemowe ograniczenie ruchu.','Effects respect reduced motion settings.','Ефекти враховують системне зменшення руху.')],removed:[loc312('Przycisk + zastąpił Fajrant!','Clock Out! replaces the + button.','Кнопку + замінено на Шабаш!')]},

 {legacy:true,version:'3.1.2',added:[loc312('Wybierz język w ustawieniach. Dostępne są polski, ukraiński i angielski.','Choose Polish, Ukrainian or English in settings.','Виберіть польську, українську або англійську в налаштуваннях.'),loc312('Klucz dostępu uruchamia się automatycznie po otwarciu lub powrocie po blokadzie.','The app tries your passkey automatically when opened or locked on return.','Застосунок автоматично пропонує ключ доступу під час відкриття або повернення після блокування.')],fixed:[loc312('Daty i powiadomienia używają języka tego urządzenia wybranego w Fajranto.','Dates and alerts use the language you choose in Fajranto on this device.','Дати та сповіщення відображаються мовою, вибраною у Fajranto на цьому пристрої.')],removed:[]},
 {legacy:true,version:'3.1.1',added:[loc312("Fajranto próbuje użyć klucza dostępu przy otwarciu oraz po upływie ustawionego czasu blokady.","Fajranto tries your passkey on startup and after the lock delay.","Fajranto пропонує ключ доступу під час запуску й після закінчення часу до блокування.")],fixed:[loc312("Po anulowaniu możesz użyć PIN-u lub ponowić próbę przyciskiem. Telefon może wymagać dodatkowego potwierdzenia.","After canceling, use your PIN or retry. Your phone may ask for confirmation.","Після скасування введіть PIN або повторіть спробу. Телефон може запитати підтвердження.")],removed:[]},
 {legacy:true,version:'3.1',added:[loc312("Opcjonalny klucz dostępu do blokady widoku, z PIN-em awaryjnym.","Optional passkey for the app lock with a backup PIN.","Додатковий ключ доступу для блокування з резервним PIN."),loc312("Powiadomienia Web Push po konfiguracji serwera i uzyskaniu zgody.","Web Push after server setup and permission.","Web Push після налаштування сервера та надання дозволу.")],fixed:[loc312("Można ustawić czas blokowania po wyjściu z aplikacji.","Set a lock delay after leaving the app.","Можна налаштувати час блокування після виходу.")],removed:[]},
 {legacy:true,version:'3.0',added:[loc312("Dolna nawigacja, cele, kalkulator i własny układ ekranu.","Bottom navigation, goals, calculator and custom layout.","Нижня навігація, цілі, калькулятор та власний макет."),loc312("Osiem motywów, w tym zachody słońca w stylu logo. Ikona oka ukrywa kwoty.","Eight themes including sunsets inspired by the logo. Tap the eye to hide amounts.","Вісім тем із заходами сонця в стилі логотипа. Значок ока приховує суми.")],fixed:[loc312("Listy wyglądu są alfabetyczne. Własne zdjęcie jest na końcu. Możesz zmienić jego położenie, powiększenie, szerokość i wysokość.","Appearance lists are alphabetical. Custom photo is last. Adjust position, zoom, width and height.","Параметри вигляду впорядковано за абеткою. Власне фото в кінці. Можна змінювати положення, масштаб, ширину й висоту.")],removed:[loc312("Dolny przycisk „Dodaj zmianę” zastępuje znak +.","The + button replaces Add shift.","Кнопка + замінила «Додати зміну».")]},
 {legacy:true,version:'2.6.3',
 added:[loc312("Po aktualizacji zobaczysz listę zmian. Wrócisz do niej w dowolnej chwili pod dzwonkiem.","Release notes appear after updates and are available under the bell.","Перелік змін з’являється після оновлення й доступний під дзвіночком.")],
 fixed:[loc312("Numer wersji w ustawieniach i w panelu powiadomień pochodzi teraz z jednego miejsca.","Settings and notifications now use the same version number.","У налаштуваннях і сповіщеннях відображається одна версія.")],
 removed:[]},
 {legacy:true,version:'2.6.2',added:[loc312("Nowa nazwa Fajranto i ikona z zegarem na tle zachodu słońca.","New Fajranto name and sunset clock icon.","Нова назва Fajranto та значок із годинником на заході сонця.")],fixed:[],removed:[loc312("Poprzednia nazwa i ikona w aplikacji.","Previous name and icon.","Попередня назва та значок.")]},
 {legacy:true,version:'2.6.1',added:[loc312("Kropka na dzwonku sygnalizuje dostępne działania.","A dot on the bell indicates available actions.","Крапка на дзвіночку вказує на доступні дії.")],fixed:[loc312("Cofanie usunięcia i przypomnienie o kopii znajdziesz pod dzwonkiem.","Undo deletion and backup reminders are under the bell.","Скасування видалення й нагадування про копію доступні під дзвіночком.")],removed:[loc312("Stałe banery tych dwóch działań nad kalendarzem.","Persistent banners above the calendar.","Постійні банери над календарем.")]},
 {legacy:true,version:'2.6',added:[loc312("Podsumowanie roczne i porównanie miesięcy.","Annual summary and month comparison.","Річний підсумок і порівняння місяців."),loc312("Blokada PIN i opcja wyczyszczenia danych konta przy wylogowaniu.","PIN lock and optional local account cleanup on sign-out.","Блокування PIN та можливість очищення локальних даних під час виходу.")],fixed:[],removed:[]}
];
