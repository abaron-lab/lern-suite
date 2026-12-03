# Offene Punkte

## Erledigt: Gemalte Bilder zum Lernfortschritt

Die Strichzeichnungen aus PR #5 wurden durch gemalte Lektionswappen und ein Rom-Panorama ersetzt.

Die WebP-Dateien in `atrium/assets/` greifen Gold, Ocker und den dunklen Grund der bestehenden Bilder auf. `tools/build-offline.py` bindet sie automatisch in die Offline-Datei ein.

### 1. Lektionswappen (30 Stück)
Das Sprite-Sheet `lektionswappen.webp` enthält ein rundes Medaillon pro Lektion in einem Raster aus 6 × 5 Feldern mit je 256 × 256 px. CSS steuert die drei Zustände und legt den Lorbeerkranz als eigenes Bild über das Meistersiegel.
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
Auf dem Panorama `rom-panorama.webp` (2160 × 390 px) liegen neun freigestellte Gebäude. Bis zur Freischaltung ist nur der Umriss zu sehen. Jedes Meistersiegel setzt einen Stern an den Nachthimmel.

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
In `atrium/emblems.js` wählt `emblem()` den Bildausschnitt für die Lektion. `cityScene()` positioniert die Gebäude und zeichnet die Sterne anhand des Lernstands.
