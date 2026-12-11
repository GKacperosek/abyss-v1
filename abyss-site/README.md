# Strona Abyss – wdrożenie na Vercel

## Ważne: plik .exe NIE może być na Vercel
AbyssSetup.exe ma ok. 127 MB, a Vercel przyjmuje pojedyncze pliki do 100 MB.
Dlatego instalator trzymasz osobno (np. GitHub Releases), a strona tylko do niego linkuje.

## 1. Wrzuć instalator na GitHub Releases
1. Utwórz repozytorium na GitHubie (może być publiczne, nazwa np. `abyss`).
2. Wejdź w Releases → Create a new release.
3. Ustaw tag np. `v1.0`, przeciągnij plik AbyssSetup.exe i kliknij Publish release.
4. Skopiuj link do pliku. Ma postać:
   https://github.com/TWOJ-LOGIN/abyss/releases/latest/download/AbyssSetup.exe

## 2. Ustaw link i dane w config.js
Otwórz `config.js` i wpisz: downloadUrl, e-mail, Discord, wersję.
To jedyny plik, który musisz edytować, żeby przycisk pobierania działał.

## 3. Wdróż na Vercel
- Przez GitHub: wrzuć zawartość tego folderu do repozytorium, w Vercel wybierz Add New → Project → Import.
  Framework: Other. Build command i Output directory zostaw puste.
- Albo przez CLI: w tym folderze wpisz `npx vercel --prod`.

## 4. Gdy wydasz nową wersję
Dodaj nowy release na GitHubie, zaktualizuj `version` w config.js oraz sumę SHA-256 i historię zmian w index.html.
Nową sumę policzysz w Windows: certutil -hashfile AbyssSetup.exe SHA256

## Do sprawdzenia przed publikacją
Opisy funkcji, wymagania systemowe, historia zmian i FAQ to teksty przykładowe. Popraw je tak, żeby zgadzały się z tym, co naprawdę robi Abyss.
