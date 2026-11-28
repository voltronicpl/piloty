# Piloty

Uniwersalny pilot do Home Assistant: **telewizor z Android TV + amplituner Yamaha (YNCA)** w jednej karcie, z 15 szatami graficznymi do wyboru.

- **Kafelek albo karta** – kafelek pokazuje status i po kliknięciu otwiera pilota w oknie; karta pokazuje pilota od razu.
- **3 zakładki** – Uniwersalny, Telewizor, Amplituner. Zakładka Amplituner ma pełny pilot Yamahy: wejścia, sceny, Sleep, tryby Movie/Music/Sur.Decode/Straight/Enhancer/Direct, menu, tuner, odtwarzanie i 16 trybów DSP.
- **Apki** – Apple TV, Netflix, YouTube, Prime, Player, HBO Max, Polsat Go, Disney+, Spotify, HDMI 1. Każda odpala się na TV i przełącza amplituner na HDMI1.
- **Głośność zawsze przez amplituner**, a jeden przycisk Power włącza lub wyłącza oba urządzenia.
- **Status na żywo** – czy TV i amplituner są włączone, co leci, wejście i głośność.
- **13 szat** – Krem, Niebieski neon, Arctic, Czarny chrom, Mechaniczny, Drewno i mosiądz, Synthwave, Grafit minimal, Hologram, Samochodowy, Leśny, Ocean, Kosmos, Sci-Fi, Robot. Wszystkie poza Kremem mają animowane przyciski. Wybór zapisuje się na koncie użytkownika HA, a opcjonalnie tylko na danym urządzeniu.

## Wymagania

- Integracja **Android TV Remote** (encje `remote.*` i `media_player.*` telewizora)
- Integracja **Yamaha (YNCA)** z HACS (encja `media_player.*` amplitunera, opcjonalnie `remote.*`)

## Instalacja (HACS)

1. HACS → menu ⋮ → **Niestandardowe repozytoria** → `https://github.com/voltronicpl/piloty`, typ **Dashboard**.
2. Wyszukaj **Piloty** i zainstaluj.
3. Odśwież przeglądarkę lub apkę (czyszczenie pamięci podręcznej).

### Na telefonie / tablecie jest „?” albo „Błąd konfiguracji”

To znaczy, że urządzenie nie wczytało pliku karty (na komputerze zwykle działa, bo ma go w cache).

1. Otwórz na tym urządzeniu `http://ADRES_HA:8123/hacsfiles/piloty/piloty-card.js` – musi pokazać kod.
2. Ustawienia → Pulpity → ⋮ → **Zasoby**: ma być `/hacsfiles/piloty/piloty-card.js`, typ **Moduł JavaScript**.
3. HACS → Piloty → ⋮ → **Pobierz ponownie**.
4. Apka Companion: Ustawienia → Companion app → Debugowanie → **Zresetuj pamięć podręczną frontendu**, potem zamknij apkę całkiem i otwórz.

## Konfiguracja

Karta sama znajduje telewizor (Android TV Remote) i amplituner (YNCA), więc najprostsza konfiguracja to:

```yaml
type: custom:piloty-card
```

Jeżeli podane ID encji nie istnieje, karta też spróbuje znaleźć właściwą encję sama. Wejście amplitunera dla apek wybiera automatycznie (HDMI1, a jak takiego nie ma, wejście z Blu-ray/BD albo HDMI w nazwie). Wszystko można nadpisać:

```yaml
type: custom:piloty-card
mode: tile                 # tile = kafelek + okno, card = pełny pilot od razu
room: Salon
tv_remote: remote.telewizor
tv_player: media_player.telewizor
amp: media_player.amplituner
amp_remote: remote.amplituner              # opcjonalnie – menu amplitunera (Setup, Option, krzyżak…)
amp_volume_db: number.amplituner_volume_db  # opcjonalnie – głośność w dB
amp_source: HDMI1                          # wejście ustawiane przy starcie apki
theme: cream                               # domyślna szata, dopóki ktoś nie wybierze swojej
```

### Wszystkie opcje

| Opcja | Wymagana | Opis |
|---|---|---|
| `tv_remote` | tak | `remote.*` z Android TV Remote |
| `amp` | tak | `media_player.*` amplitunera |
| `tv_player` | nie | `media_player.*` telewizora – status i aktualnie otwarta apka |
| `amp_remote` | nie | `remote.*` z YNCA – sekcja Menu w zakładce Amplituner |
| `amp_volume_db` | nie | encja `number` z głośnością w dB; bez niej głośność jest w % |
| `amp_scenes` | nie | lista encji `button.*` scen; domyślnie wykrywane automatycznie |
| `amp_tuner_band` | nie | encja `select` pasma tunera (FM/AM); domyślnie wykrywana automatycznie |
| `amp_tuner_preset` | nie | encja `number`/`select` presetu tunera; wykrywana automatycznie |
| `amp_tuner_fm` / `amp_tuner_am` | nie | encje `number` częstotliwości FM/AM (Tuning ±); wykrywane automatycznie |
| `amp_sleep` | nie | encja `select` timera Sleep; wykrywana automatycznie |
| `amp_enhancer` / `amp_direct` | nie | encje `switch` Enhancer i Direct; wykrywane automatycznie |
| `amp_modes` | nie | lista trybów DSP na dole zakładki Amplituner (domyślnie 16 popularnych) |
| `amp_source` | nie | wejście amplitunera dla apek, domyślnie `HDMI1` |
| `mode` | nie | `tile` (domyślnie) lub `card` |
| `room` | nie | nagłówek, domyślnie `Salon` |
| `theme` | nie | `cream`, `neon`, `arctic`, `chrome`, `steam`, `wood`, `synth`, `graphite`, `holo`, `car`, `forest`, `ocean`, `space`, `scifi`, `robot` |
| `apps` | nie | własna lista apek (zastępuje domyślną) |
| `debug` | nie | `true` – logi diagnostyczne włączania TV (konsola + Dziennik HA), domyślnie `false` |

### Własne apki

```yaml
apps:
  - name: Netflix
    short: N
    color: "#e50914"
    activity: com.netflix.ninja       # pakiet albo link uruchamiany przez remote.turn_on
  - name: HDMI 1
    short: "⇥"
    color: "#5a6270"
    command: TV_INPUT_HDMI_1          # zamiast apki: komenda pilota
    amp_source: false                 # nie przełączaj amplitunera
```

Domyślne nazwy pakietów apek mogą się różnić w zależności od telewizora. Jeżeli któraś apka się nie odpala, sprawdź jej `app_id` w atrybutach `media_player` telewizora (Narzędzia deweloperskie → Stany) i wpisz go w `activity`.

## Klawiatura

Przycisk **Klawiatura** (Uniwersalny i Telewizor) otwiera pole tekstowe: wpisany tekst trafia do aktywnego pola na TV (np. wyszukiwarka Netflixa). Wymaga włączonej opcji **Enable IME** w ustawieniach integracji Android TV Remote.

## Kafelek

W trybie `tile` na górze kafelka jest szybki przycisk **Włącz/Wyłącz** (TV + amplituner naraz). Kliknięcie w dowolne inne miejsce kafelka otwiera pilota.

## Powiązania (osobna karta)

Dodaj drugą kartę, żeby ustawić, co ma się dziać na amplitunerze po kliknięciu apki albo Power w pilocie uniwersalnym:

```yaml
type: custom:piloty-links-card
```

Dla każdej apki możesz też podać własny pakiet albo link (przycisk **Weź z TV** pobiera go z aktualnie otwartej apki na telewizorze). Dla każdego przycisku wybierasz wejście (domyślnie **PC**, jeśli takie istnieje), tryb dźwięku, scenę i to, czy włączać amplituner. Ustawienia zapisują się na koncie użytkownika HA. Pilot korzysta z nich od razu po zapisaniu.

## Wybór szaty

Ikona zębatki na pilocie otwiera listę szat:

- **Konto** – zapisuje szatę na użytkowniku HA, więc jest taka sama na każdym urządzeniu.
- **To urządzenie** – nadpisuje szatę tylko na tym telefonie lub tablecie.
- **Wyczyść dla tego urządzenia** – wraca do szaty z konta.

## Diagnostyka

Gdy TV raz się włącza, a raz nie, dopisz do konfiguracji karty `debug: true` i kilka razy spróbuj włączyć TV (Włącz wszystko, Power na zakładce Telewizor albo apka).

- **Konsola przeglądarki** (komputer: F12 → Console, filtr `Piloty`) – każdy krok z czasem: stan `tv_remote` i `tv_player` przed kliknięciem, każde wywołanie usługi z wynikiem OK/BŁĄD i czasem w ms, stan TV co 0,5 s w czasie budzenia i wynik („wstał po … ms” albo „nie wstał po 2 próbach”).
- **Dziennik HA** (Dziennik / Logbook, wpisy „Piloty” przy encji telewizora) – najważniejsze zdarzenia, także z telefonu: start akcji, błąd usługi, wynik budzenia.

Do zgłoszenia wklej linie `Piloty` z konsoli (albo wpisy z Dziennika) z udanej i nieudanej próby oraz wersję karty. Po diagnostyce usuń `debug: true` – bez tej opcji karta niczego nie loguje.

## Licencja

MIT
