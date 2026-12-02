---
title: "Skadevare og løsepengevirus"
minutes: 25
status: review
goals:
  - "Skille mellom virus, trojanere, ormer og løsepengevirus"
  - "Forklare hvordan skadevare kommer inn"
  - "Vite hvorfor sikkerhetskopi slår løsepenger"
---

<p class="cs-eyebrow">Hackerteknikker · leksjon 5 · ca. 25 min</p>

## Filene dine er ==kryptert==

Løsepengevirus har rammet sykehus, kommuner og bedrifter i Norge. Og vanlige folk.

<figure><img src="/assets/img/lessons/hackerteknikker/05-losepengebrev.svg" alt="Et løsepengebrev på skjermen: filene dine er kryptert, filnavnene ender på .locked, og du må betale 0,5 bitcoin før en nedtelling går ut." width="480" height="480"></figure>

:::notes
Skadevare er programmer laget for å skade, stjele eller ta kontroll. Løsepengevirus er den mest kjente typen i dag: den krypterer filene dine og krever betaling for nøkkelen. I 2019 ble Norsk Hydro rammet, og i 2021 Østre Toten kommune. Begge måtte jobbe med penn og papir i lang tid. For deg som privatperson er det oftest bildene og dokumentene som står på spill.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tjuefem minutter

<ol class="cs-goals">
<li><span><b>Skille mellom</b> virus, trojanere, ormer og løsepengevirus.</span></li>
<li><span><b>Forklare hvordan</b> skadevare kommer inn.</span></li>
<li><span><b>Vite hvorfor</b> sikkerhetskopi slår løsepenger.</span></li>
</ol>

:::notes
Vi viser ikke hvordan man lager skadevare. Vi ser på hvordan den virker, slik at du forstår hvorfor oppdateringer, forsiktighet med filer og sikkerhetskopi er de viktigste forsvarene.
:::

---

<p class="cs-eyebrow">Familien</p>

## Fire ==typer== skadevare

<figure><img src="/assets/img/lessons/hackerteknikker/05-familien.svg" alt="Fire typer skadevare: virus fester seg til filer, trojanere later som de er nyttige, ormer sprer seg selv, og løsepengevirus låser filene." width="480" height="480"></figure>

:::notes
Et virus fester seg til andre filer og sprer seg når de åpnes. En trojaner later som den er noe nyttig, som en gratis PDF-leser eller et spill, men gjør noe annet i bakgrunnen. En orm sprer seg selv mellom maskiner gjennom sikkerhetshull, uten at noen trenger å klikke. Løsepengevirus er det angriperen gjør til slutt, ofte etter å ha kommet inn med en av de andre. Andre typer er spionprogrammer som stjeler passord, og bots som gjør maskinen din til en del av et nettverk.
:::

---

<p class="cs-eyebrow">Veien inn</p>

## Hvordan kommer den ==inn==?

<ul class="cs-compare">
<li class="bad"><span class="verdict">Vedlegg</span><code>faktura.pdf.exe, eller et Office-dokument med makroer</code><span class="why">Den vanligste veien for privatpersoner.</span></li>
<li class="bad"><span class="verdict">Nedlasting</span><code>Gratisprogrammer, piratkopier og «oppdateringer»</code><span class="why">Trojanere gjemmer seg i det du selv laster ned.</span></li>
<li class="bad"><span class="verdict">Hull</span><code>Gamle programmer og systemer uten oppdateringer</code><span class="why">Ormer og automatiske angrep.</span></li>
<li class="bad"><span class="verdict">Fjernstyring</span><code>Svindler på telefon ber deg installere et program</code><span class="why">Da har de full tilgang.</span></li>
</ul>

:::notes
WannaCry spredte seg i 2017 til hundretusenvis av maskiner på få dager gjennom et hull i Windows som allerede var rettet to måneder før. De som hadde oppdatert, ble ikke rammet. Det er det beste eksempelet på hvorfor automatiske oppdateringer er så viktige.
:::

---

<p class="cs-eyebrow">Moderne løsepengevirus</p>

## Dobbel ==utpressing==

<ol class="cs-steps">
<li><span><b>Kommer inn</b> via phishing eller et hull.</span></li>
<li><span><b>Ligger stille</b> i dager eller uker og ser seg rundt.</span></li>
<li><span><b>Stjeler filer</b> og sletter sikkerhetskopier den finner.</span></li>
<li><span><b>Krypterer alt</b> på en gang, og truer med å publisere det stjålne.</span></li>
</ol>

:::notes
Angrep mot bedrifter er ofte drevet av organiserte grupper som leier ut skadevaren sin til andre, kalt løsepengevirus som tjeneste. De tar seg tid fordi de vil finne og ødelegge sikkerhetskopiene først. Derfor er det så viktig at minst én kopi er frakoblet eller ikke kan endres, slik du lærte med 3-2-1-regelen.
:::

---

<blockquote class="cs-statement"><p>Den beste løsepengen er en <span class="cs-mark">sikkerhetskopi</span>.</p><cite>Piggens regel</cite></blockquote>

:::notes
Hvis du har en kopi av filene som skadevaren ikke kunne nå, kan du installere maskinen på nytt og hente filene tilbake. Da har angriperen ingenting å selge deg. Å betale gir ingen garanti for at du får filene tilbake, og finansierer nye angrep.
:::

---

<p class="cs-eyebrow">Forsvaret</p>

## Har du kopi, ==vinner== du

<figure><img src="/assets/img/lessons/hackerteknikker/05-kopien-redder-deg.svg" alt="En ekstern disk og en skykopi med grønn hake. Har du kopi, trenger du ikke betale. Piggen jubler." width="480" height="480"></figure>

:::notes
Sørg for at sikkerhetskopien ikke alltid er koblet til. En ekstern disk som står i hele tiden, blir kryptert sammen med resten. Skytjenester med versjonshistorikk, som OneDrive, iCloud og Google Disk, lar deg ofte hente tilbake filene slik de var før angrepet. Slå også på beskyttelse mot løsepengevirus i Windows-sikkerhet, som du lærte i Avansert.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Vedlegget fra «Posten»

<p>Du får en e-post om en pakke med vedlegget <code>sporing.zip</code>. Inni ligger <code>sporing.pdf.js</code>.</p>

<div class="cs-quiz" data-why="Riktig svar: A. En fil som slutter på .js, .exe eller .scr er et program, ikke et dokument. Posten sender ikke sporing i zip-filer.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">A</span><span>Sletter e-posten uten å åpne filen</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>Åpner den, det står jo pdf</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Åpner den på mobilen i stedet</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Det er den siste delen av filnavnet som bestemmer hva filen er. Slå gjerne på visning av filendelser i Windows Utforsker, så ser du alltid hele navnet. C er ikke trygt heller: mobilen kan ikke kjøre denne filen, men e-posten er fortsatt svindel.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Virus, trojaner, orm og løsepengevirus kommer inn via vedlegg, nedlastinger og gamle hull.</li>
<li>Oppdateringer stenger hullene. Filendelser avslører forkledde programmer.</li>
<li>En frakoblet sikkerhetskopi gjør løsepengeviruset maktesløst.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-cheer.svg" alt=""><p class="cs-speech__bubble">Kryptert? Jeg har kopi. Ha det bra!</p></div>

:::notes
Neste leksjon går fra din maskin til nettsidene du bruker. Du lærer om de vanligste sårbarhetene på nett, fra OWASP topp 10.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Slå på visning av filendelser<small>I Windows Utforsker under Vis.</small>
- Sjekk at én sikkerhetskopi er frakoblet<small>Eller har versjonshistorikk i skyen.</small>
- Slå på beskyttelse mot løsepengevirus<small>Kontrollert mappetilgang i Windows-sikkerhet.</small>

:::notes
Test gjerne at du faktisk får tilbake en fil fra sikkerhetskopien. Workshopen «Sikkerhetskopi som faktisk virker» viser hvordan.
:::

