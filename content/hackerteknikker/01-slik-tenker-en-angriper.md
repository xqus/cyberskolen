---
title: "Slik tenker en angriper"
minutes: 20
status: review
goals:
  - "Forklare stegene i et typisk angrep, fra rekognosering til mål"
  - "Plassere vanlige forsvarstiltak i riktig steg"
  - "Forstå hva som er lovlig og ulovlig å teste"
---

<p class="cs-eyebrow">Hackerteknikker · leksjon 1 · ca. 20 min</p>

## Kjenn ==motstanderen==

Den beste måten å forstå forsvar på, er å se angrepet fra den andre siden. Det gjør vi i dette kurset, lovlig.

<figure><img src="/assets/img/lessons/hackerteknikker/01-samme-teknikk.svg" alt="Samme teknikk, to sider: Piggen med hvit hatt hacker med tillatelse, en ukjent person hacker uten tillatelse." width="480" height="480"></figure>

:::notes
Sikkerhetsfolk som tester systemer, bruker de samme teknikkene som kriminelle. Forskjellen er tillatelse. En «hvit hatt» har fått lov av eieren og rapporterer det hun finner. En «svart hatt» gjør det uten lov for egen vinning. I dette kurset lærer du hvordan angrep fungerer, slik at du forstår hvorfor forsvaret ser ut som det gjør. Alt du prøver selv, gjør du i øvingsmiljøer laget for det.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tjue minutter

<ol class="cs-goals">
<li><span><b>Forklare stegene</b> i et typisk angrep, fra rekognosering til mål.</span></li>
<li><span><b>Plassere forsvarstiltak</b> i riktig steg.</span></li>
<li><span><b>Vite hva som er lovlig</b> og ulovlig å teste.</span></li>
</ol>

:::notes
Denne leksjonen er kartet for resten av kurset. Hver av de neste leksjonene går dypere inn i ett eller flere av stegene du ser her.
:::

---

<p class="cs-eyebrow">Angrepskjeden</p>

## Fem ==steg== mot målet

<figure><img src="/assets/img/lessons/hackerteknikker/01-angrepskjeden.svg" alt="Angrepskjeden i fem steg: rekognosering, levering, utnyttelse, fotfeste og målet." width="480" height="480"></figure>

:::notes
Sikkerhetsbransjen kaller dette en «kill chain», etter en modell fra forsvarsindustrien. Angriperen finner først et mål og lærer om det. Så leverer de noe: en e-post, en lenke, en minnepinne. Deretter utnytter de en svakhet, enten et teknisk hull eller at noen klikker. Så sørger de for å bli værende, og til slutt gjør de det de kom for: stjeler data, penger eller krypterer filer.
:::

---

<p class="cs-eyebrow">Tankesettet</p>

## Slik ==ser== angriperen verden

<ul class="cs-compare">
<li class="bad"><span class="verdict">Lat</span><code>Den enkleste veien inn vinner</code><span class="why">Hvorfor knekke kryptering når noen gir deg passordet?</span></li>
<li class="bad"><span class="verdict">Bred</span><code>Mange mål, lav kostnad</code><span class="why">De fleste angrep er automatiske og treffer den som er svakest.</span></li>
<li class="bad"><span class="verdict">Tålmodig</span><code>Små biter blir til et helt bilde</code><span class="why">Et navn her og en jobb der gir en troverdig svindel.</span></li>
<li class="bad"><span class="verdict">Ett hull</span><code>Forsvareren må tette alt, angriperen trenger ett</code><span class="why">Derfor er lag på lag viktig.</span></li>
</ul>

:::notes
Det siste punktet er grunnen til at ingen enkelt løsning er nok. Men det gjelder også motsatt vei: angriperen må lykkes i hvert eneste steg i kjeden. Forsvareren trenger bare å stoppe ett av dem. Det er godt nytt for deg.
:::

---

<blockquote class="cs-statement"><p>Angriperen må lykkes i <span class="cs-mark">alle</span> stegene. Du trenger å stoppe ett.</p><cite>Piggens regel</cite></blockquote>

:::notes
Når du ser angrepet som en kjede, ser du også mange steder å bryte den. En e-post som aldri kommer frem, et klikk som ikke gir noe fordi maskinen er oppdatert, eller en innlogging som stoppes av totrinn. Hvert ledd er en sjanse.
:::

---

<p class="cs-eyebrow">Forsvaret</p>

## Et ==forsvar== i hvert steg

<figure><img src="/assets/img/lessons/hackerteknikker/01-forsvar-i-hvert-steg.svg" alt="Et forsvar for hvert steg: del mindre mot rekognosering, spamfilter mot levering, oppdateringer mot utnyttelse, varsler mot fotfeste og sikkerhetskopi for målet." width="480" height="480"></figure>

:::notes
Mye av det du har lært i Cyberskolen passer inn her. Å dele mindre på nett gjør rekognoseringen vanskeligere. Spamfilter og kritisk sans stopper leveringen. Oppdateringer og passnøkler gjør utnyttelsen vanskeligere. Varsler om innlogging avslører fotfestet. Og sikkerhetskopien gjør at målet, for eksempel løsepenger, ikke gir angriperen noe.
:::

---

<p class="cs-eyebrow">Loven</p>

## Hva er ==lov==?

<ul class="cs-compare">
<li class="ok"><span class="verdict">✓ Lov</span><code>Øvingsmiljøer og CTF-er laget for det</code><span class="why">TryHackMe, picoCTF, OverTheWire og lignende.</span></li>
<li class="ok"><span class="verdict">✓ Lov</span><code>Dine egne enheter og ditt eget nett</code><span class="why">Så lenge du ikke rammer andre.</span></li>
<li class="ok"><span class="verdict">✓ Lov</span><code>Bug bounty innenfor reglene til programmet</code><span class="why">Eieren har gitt skriftlig tillatelse.</span></li>
<li class="bad"><span class="verdict">✗ Ulovlig</span><code>Alt annet, også «bare for å se»</code><span class="why">Straffeloven § 204 om datainnbrudd.</span></li>
</ul>

:::notes
Det er straffbart å skaffe seg tilgang til et datasystem man ikke har rett til, selv om du ikke gjør skade og bare er nysgjerrig. Det gjelder også naboens wifi, skolens nett og en nettside du tror har et hull. Har du funnet noe ved et uhell, stopper du og melder fra, som du lærer om i leksjonen om lovlig hacking.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Du ser et hull

<p>Du merker at du kan se andres bestillinger på en nettbutikk ved å endre et tall i adressen.</p>

<div class="cs-quiz" data-why="Riktig svar: B. Stopp med en gang, ikke se på mer, og meld fra til butikken. Å fortsette å bla i andres data kan være straffbart.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Blar gjennom noen flere for å være sikker</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">B</span><span>Stopper og melder fra til butikken</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Legger det ut på sosiale medier så de må fikse det</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Dette er en av de vanligste sårbarhetene på nett, og du lærer mer om den i leksjonen om OWASP topp 10. C kan sette kundene i fare før butikken rekker å fikse det. Se etter en sikkerhetskontakt på nettsiden, ofte i en fil som heter security.txt.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Rekognosering, levering, utnyttelse, fotfeste, mål.</li>
<li>Stopp angrepet i ett steg, og hele kjeden ryker.</li>
<li>Uten tillatelse er det ulovlig. Øv der det er lov.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-whitehat.svg" alt=""><p class="cs-speech__bubble">Hvit hatt på! Nå skal vi se hvordan de gjør det.</p></div>

:::notes
Neste leksjon handler om det første steget, rekognosering. Du lærer hva OSINT er, og hvor mye internett vet om deg.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Lag en gratis konto på et øvingsmiljø<small>For eksempel TryHackMe eller picoCTF.</small>
- Tenk gjennom angrepskjeden for e-posten din<small>Hvor ville du stoppet en angriper?</small>

:::notes
Du trenger ikke kunne noe teknisk for å starte. De fleste øvingsmiljøer har nybegynnerspor med forklaringer underveis.
:::

