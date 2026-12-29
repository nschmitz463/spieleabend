# Spieleabend

Partyspiele für 2 bis 12 Leute. Ein Handy genügt, es wird herumgegeben.
Keine Anmeldung, keine Werbung, keine Installation.

Das ganze Spiel steckt in einer einzigen Datei: `index.html`. Zum Spielen die
Datei im Browser öffnen.

Die übrigen Dateien (`sw.js`, `manifest.webmanifest`, `symbol-….png`) sorgen nur
dafür, dass sich die Online-Seite wie eine App auf den Startbildschirm legen
lässt und auch ohne Internet startet. Ohne sie läuft alles andere genauso.

## Spiele

| Saufspiele | Normale Spiele |
| --- | --- |
| Verräter | Impostor |
| Eskalation | Schätzduell |
| Ich hab noch nie | Begriffe erklären |
| Wer würde eher | Wahrheit oder Pflicht |
| Kings Cup | Bombe |
| Mäxchen | Chooser |
| Pferderennen | Stirnraten |
| Busfahrer | Stille Post |
| Dies oder das | Werwolf |
| Drei in fünf Sekunden | Reaktionsduell |
| Trinkpfad | Wahr oder falsch |
| Bis 21 | Wellenlänge |
| Wer bietet mehr | Lügenlexikon |
| Medusa | Montagsmaler |
| Nicht lachen | Wer hat das geschrieben? |
| Antworten oder trinken | Zeitgefühl |
| | Stadt, Land, Fluss |
| | Zwei Wahrheiten, eine Lüge |
| | Geheimagenten |

Bei Saufspielen gilt: höchstens 3 Schlucke auf einmal, jede Aufgabe darf
ausfallen, und wer alkoholfrei spielt, bekommt kleine Aufgaben statt Schlucken.

**Abendwertung:** Auf der Startseite einschalten, dann zählen die Ergebnisse
aller Spiele zusammen. Der erste Platz bringt 3 Punkte, der zweite 2, der dritte
1, der letzte Platz nichts.

## Neue Fragen hinzufügen

**Direkt am Handy:** Bei vielen Spielen steht vor dem Start der Knopf „Eigene
Fragen schreiben“ (oder Aufgaben, Regeln, Wörter). Pro Zeile ein Eintrag. Er
bleibt nur auf diesem Handy gespeichert.

**Für alle, in der Datei:**

1. `index.html` in einem Texteditor öffnen.
2. Nach `1. INHALTE` suchen. Dort steht für jedes Spiel eine Liste.
3. Eine neue Zeile in die passende Liste schreiben, in Anführungszeichen und
   mit Komma am Ende:

```js
ichHabNochNie: {
  'Alltag': [
    'im Kino geschlafen.',
    'mein eigenes Handy angerufen, um es zu finden.',   // neu
```

Manche Listen haben mehrere Angaben pro Eintrag. Am einfachsten eine Zeile
kopieren und ändern:

```js
{ frage: 'Wie viele Tasten hat ein normales Klavier?', antwort: 88, einheit: 'Tasten' },
{ wort: 'Regenbogen', verboten: ['Farben', 'Regen', 'Sonne', 'Himmel', 'bunt'] },
{ aussage: 'Koalas sind Bären.', wahr: false, info: 'Sie sind Beuteltiere, wie Kängurus und Wombats.' },
{ wort: 'Priel', bedeutung: 'Ein Wasserlauf im Watt' },
['Pizza', 'Döner'],
```

Bei „Ich hab noch nie“, „Wer würde eher“, „Antworten oder trinken“ und
Stirnraten ist jede Kategorie eine eigene Liste. Eine neue Kategorie erscheint
von selbst zur Auswahl. Am einfachsten kommt sie ganz nach oben, zum Beispiel
direkt unter `werWuerdeEher: {`:

```js
'Nur für uns': [
  'beim nächsten Treffen zu spät kommen?',
  'den Spieleabend vergessen?'
],
```

„Dirty“ ist nicht in „Alles gemischt“ enthalten und fragt vor dem Start, ob alle
mindestens 18 sind. Welche Kategorien so behandelt werden, steht in der Liste
`nurAb18` direkt über `ichHabNochNie`.

`{spieler}` in einem Text wird im Spiel durch den Namen einer anderen Person
ersetzt (bei Verräter, Eskalation und Wahrheit oder Pflicht).

## Neues Spiel hinzufügen

In `index.html` nach `NEUE SPIELE HIER` suchen, diesen Block direkt darunter
einfügen und anpassen. Startseite, Suche und Filter übernehmen das Spiel von selbst.

```html
<script>
SPIELE.push({
  id: 'komplimente',                 // eindeutig, ohne Leerzeichen
  name: 'Komplimente',
  kategorie: 'normal',               // 'normal' oder 'saufen'
  minSpieler: 2,
  maxSpieler: 12,
  dauer: '5 Min.',
  kurzbeschreibung: 'Reihum etwas Nettes sagen.',
  farbe: '#FFB3C7',                  // helle Farbe, die Schrift darauf ist dunkel
  regeln: ['Wer dran ist, liest die Karte vor und antwortet.'],

  async start(t) {
    for (const person of t.mische(t.spieler)) {
      await t.zeige({
        titel: 'An der Reihe ist', name: person.name,
        inhalt: t.karte(t.ziehe('komplimente')),
        knoepfe: [{ text: 'Weiter', art: 'haupt' }]
      });
    }
    return t.ende({ titel: 'Das war schön' });
  }
});
</script>
```

Dazu gehört eine eigene Liste, direkt unter der Zeile `const INHALTE = {`:

```js
komplimente: [
  'Was kann die Person links von dir besonders gut?',
  'Wer hat dich zuletzt zum Lachen gebracht?'
],
```

`t.ziehe('name')` nimmt immer den nächsten Eintrag und wiederholt nichts, bis
alle dran waren. Weitere Bausteine wie verdeckte Karten, Namen antippen oder
Schlucke verteilen sind in `index.html` unter `DER TISCH` aufgelistet.

Ein eigenes Symbol ist freiwillig: `symbol: '<svg viewBox="0 0 64 64">…</svg>'`.
Ohne Angabe erscheint ein Würfel.

Weitere freiwillige Angaben im Modul:

- `ohneNamen: true`: startet auch, wenn noch niemand eingetragen ist (so macht es
  der Chooser).
- `grosseRunde: true`: erscheint im Filter „Große Runde“.
- `eigene: [{ liste: 'komplimente', eins: 'Frage', viele: 'Fragen', platzhalter: 'Zum Beispiel: …', ende: '?' }]`:
  zeigt vor dem Start den Knopf für eigene Einträge.

Für die Abendwertung reicht es, bei `t.ende` die Punkte mitzugeben:
`t.ende({ punkte: [{ name: 'Anna', wert: 3 }] })`.
