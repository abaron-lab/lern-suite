# Offene Punkte

## Bilder zum Lernfortschritt in gemalter Qualität neu erstellen

> **Platzhalter:** Die jetzigen Lektionswappen und die Stadtansicht sind vorläufig und **müssen ersetzt werden**.

**Stand:** Die Lektionswappen und die Stadt „Dein Rom wächst“ (PR #5, `atrium/emblems.js`) sind nur einfache Strichzeichnungen. Neben den gemalten Bildern des Spiels (`forum.webp`, `arena.webp`, `funde.webp`, `vitrine-*.webp`, `spiele.webp`) wirken sie deutlich schwächer. Sie sollen mit einem anderen Werkzeug (geplant: GPT Codex mit Bildgenerierung) neu gemacht werden.

**Stil:** wie die vorhandenen Bilder: gemalt und realistisch, warmes Gold und Ocker auf dunklem Grund (#131515 bis #1c1e1e), Lichtakzent #f3ad77. Als WebP in `atrium/assets/` ablegen. `tools/build-offline.py` bindet `assets/*.webp` automatisch in die Offline-Datei ein.

### 1. Lektionswappen (30 Stück)
Ein rundes Medaillon pro Lektion, quadratisch, mindestens 256 × 256 px, freigestellt oder auf dunklem Grund. Am besten als Sprite-Sheet (z. B. 6 × 5), wie `funde.webp` als 3 × 3. Gebraucht wird jedes Motiv in drei Zuständen. Alternativ setzt CSS die Zustände um (Graustufen-Filter, Goldring, Lorbeer-Rahmen als eigenes Bild):
- **offen:** ohne Siegel, grau und matt
- **Siegel:** golden und leuchtend
- **Meistersiegel:** golden mit Lorbeerkranz

| L | Titel | Motiv |
|---|---|---|
| 1 | Aufregung um Incitatus | Pferdekopf (Caligulas Pferd) |
| 2 | Verbrecher unter sich | Geldbeutel mit Münze |
| 3 | Mutige Sklaven | gesprengte Kette |
| 4 | Diana fordert Gerechtigkeit | Bogen mit Pfeil, Mondsichel |
| 5 | Der Menschenfreund Prometheus | Fackel mit Flamme |
| 6 | Merkur | Hermesstab mit Flügeln |
| 7 | Der gesprächige Rabe | Rabe |
| 8 | Immer Ärger mit den Fans | Gladiatorenhelm |
| 9 | Flucht aus Pompeji | rauchender Vesuv |
| 10 | Das soll ein Gott sein? | Blitz des Jupiter |
| 11 | Ein Mädchen als Vorbild | Cloelia schwimmt durch den Tiber |
| 12 | Ausweichen oder angreifen? | Rundschild und Schwert |
| 13 | Optimismus wird belohnt | aufgehende Sonne |
| 14 | Gesichter des Krieges | Legionsadler |
| 15 | Die Abenteuer des Odysseus | griechisches Schiff mit Segel |
| 16 | Neptun – ein Rabenvater? | Dreizack über Wellen |
| 17 | Schadenfreude?! | Theatermasken |
| 18 | Wie beherrschen die Römer andere Völker? | Aquädukt |
| 19 | Dürfen Christen den Kaiser als Gott verehren? | Fisch-Symbol (Ichthys) |
| 20 | Bukephalos wird gebändigt | Pferd mit Sonne (scheut den eigenen Schatten) |
| 21 | Was braucht man, um glücklich zu sein? | Öllampe (Diogenes) |
| 22 | Cäsar überschreitet den Rubikon | Würfel (alea iacta est) |
| 23 | Worte oder Waffen? | Schriftrolle (Cicero) |
| 24 | Ein fabelhafter Wettstreit | Fuchs (Fabel) |
| 25 | SMS oder Blumen? | Wachstafel mit Griffel und Herz |
| 26 | Was Christen glauben | Christusmonogramm |
| 27 | Ein Statthalter muss sich entscheiden | Waage |
| 28 | Wilde Barbaren oder friedliche Nachbarn? | Nadelwald mit Palisade (Limes) |
| 29 | Ein Kaiser kümmert sich | Weizenähren |
| 30 | Nicht zum Kaiser geboren? | Lorbeerkranz |

### 2. „Dein Rom wächst“ (Stadtansicht im Lernweg)
Ein breites Panorama (etwa 2160 × 390 px, Verhältnis 720 : 130) mit neun Bauwerken, die einzeln einblendbar sind: entweder als neun freigestellte Ebenen oder als Grundbild plus je ein Bild pro Ausbaustufe. Noch nicht gebaute Bauwerke erscheinen als blasse Umrisse oder Baugerüst. Meistersiegel setzen Sterne an den Nachthimmel. Die Sterne kann weiter der Code zeichnen.

| Siegel | Bauwerk | Position (von links) |
|---|---|---|
| 1 | kleines Haus (Casa) | 4. |
| 3 | Mietshaus (Insula) | 6. |
| 6 | Ehrensäule mit Statue | 5. |
| 9 | Tempel | 7. |
| 12 | Triumphbogen | 2. |
| 15 | Aquädukt | 9. |
| 20 | Basilika (Markthalle) | 1. |
| 25 | Kolosseum | 8. |
| 30 | Pantheon | 10. (ganz rechts) |

### Einbau
Daten und Logik bleiben. In `atrium/emblems.js` liefern `emblemSvg()` und `cityScene()` die Bilder; dort die SVG-Pfade durch die neuen Bilder ersetzen, z. B. Sprite-Ausschnitt per `background-position` wie bei `.treasure-art`. Die Zustände steuern die CSS-Klassen `span.emblem.open|earned|master` in `atrium/style.css`.
