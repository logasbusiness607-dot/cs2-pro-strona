# Droga do pro w CS2: jak wrzucić stronę do internetu

## Co jest w folderze
- `index.html` to cała strona.
- `api/` to serwer (logowanie przez Steam). Vercel uruchamia go sam.
- `videos.json` to lista filmów.
- `package.json` to ustawienia dla Vercela. Nie ruszaj.

## 1. GitHub
1. Wejdź na github.com → **New repository** → nazwa np. `cs2-pro` → **Create repository**.
2. Kliknij **uploading an existing file**.
3. Przeciągnij **zawartość** rozpakowanego folderu (pliki i folder `api`, nie sam folder nadrzędny) → **Commit changes**.

## 2. Vercel
1. vercel.com → **Add New… → Project** → wybierz repozytorium `cs2-pro` → **Import**.
2. Przed kliknięciem Deploy otwórz **Environment Variables** i dodaj:
   - `SESSION_SECRET`: długi losowy ciąg, min. 32 znaki (wymyśl lub wygeneruj, np. w menedżerze haseł). Nikomu go nie podawaj.
   - `STEAM_API_KEY`: klucz ze strony steamcommunity.com/dev/apikey (krok 3). Możesz dodać go później.
3. **Deploy**. Dostaniesz adres typu `cs2-pro.vercel.app`.

## 3. Klucz Steam API (nick i avatar)
1. steamcommunity.com/dev/apikey → jako domenę wpisz swój adres z Vercela, np. `cs2-pro.vercel.app`.
2. Skopiuj klucz → Vercel → projekt → **Settings → Environment Variables** → `STEAM_API_KEY`.
3. **Deployments** → przy ostatnim wdrożeniu ⋯ → **Redeploy** (zmienne działają dopiero po ponownym wdrożeniu).

Logowanie działa też bez klucza, tylko zamiast nicku pokaże się „Gracz”.

## 4. Dodawanie filmów
Na GitHubie otwórz `videos.json` → ikona ołówka → wpisz np.:

```json
[
  { "tytul": "Smoke'i na Mirage A", "youtube": "https://www.youtube.com/watch?v=XXXXXXXXXXX" },
  { "tytul": "Moja analiza dema", "youtube": "https://youtu.be/XXXXXXXXXXX" }
]
```

Zamień `XXXXXXXXXXX` na prawdziwy link do filmu. Zwróć uwagę na przecinki między wpisami i cudzysłowy. Po **Commit changes** Vercel sam zaktualizuje stronę w ok. minutę.

## 5. Własna domena (opcjonalnie)
Vercel → projekt → **Settings → Domains** → wpisz domenę i postępuj według instrukcji. Potem zmień domenę też przy kluczu Steam API.

## Uwagi
- Dziennik postępów i checklista dalej zapisują się w przeglądarce. Zapis na koncie Steam wymaga bazy danych, to następny krok.
- Plik `index.html` otwarty z dysku nie zaloguje przez Steam. Logowanie działa tylko na stronie w internecie.
