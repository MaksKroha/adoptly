Commit:  a2c9d55 "Fix README: mark shared state as planned, add preview command"
Autor:   Hubert Bzdyra
Data:    2026-11-29

CO
Poprawka README, żeby opis zgadzał się z aktualnym stanem kodu.

JAK
- README.md: zdanie o wspólnym stanie demo (localStorage) i przycisku
  "Reset dla kolejnego testu" opisywało je jako gotowe, a jeszcze nie istnieją.
  Teraz są oznaczone jako "Planned" z odwołaniem do planu pracy.
- README.md: w sekcji "Getting started" dodana komenda npm run preview
  (podgląd wersji produkcyjnej pod http://localhost:4173).

UŻYTE KOMENDY
git add README.md
git -c user.name="Hubert Bzdyra" -c user.email="hubert.bzdyra@student.uj.edu.pl" commit -m "Fix README: mark shared state as planned, add preview command"
git push origin main
