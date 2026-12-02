---
title: "Kryptering forklart"
minutes: 20
status: review
goals:
  - "Forklare forskjellen på kryptering under transport og lagring"
  - "Skru på diskkryptering på PC og mobil"
  - "Velge en ende-til-ende-kryptert meldingsapp"
---

<p class="cs-eyebrow">Viderekommen · leksjon 6 · ca. 20 min</p>

## Bare mottakeren kan ==lese==

Kryptering gjør data om til rot for alle som ikke har nøkkelen. Den beskytter deg hver dag, ofte uten at du merker det.

<figure><img src="/assets/img/lessons/viderekommen/06-bare-mottakeren.svg" alt="En konvolutt med en hengelås. Bare mottakeren kan lese. Piggen holder en hengelås." width="480" height="480"></figure>

:::notes
Kryptering er en matematisk måte å stokke om på data, slik at bare den som har riktig nøkkel kan stokke dem tilbake. Det er ikke magi og ikke bare for spioner. Når du ser hengelåsen i nettleseren, bruker Vipps eller sender en melding på Signal, er det kryptering som jobber. Målet med leksjonen er at du vet hvor den beskytter deg, og hvor den ikke gjør det.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tjue minutter

<ol class="cs-goals">
<li><span><b>Forklare forskjellen</b> på kryptering under transport og lagring.</span></li>
<li><span><b>Skru på diskkryptering</b> på PC og mobil.</span></li>
<li><span><b>Velge en meldingsapp</b> med ende-til-ende-kryptering.</span></li>
</ol>

:::notes
Det finnes mange typer kryptering, men for deg som bruker holder det med to spørsmål: er dataene beskyttet mens de sendes, og er de beskyttet der de ligger lagret?
:::

---

<p class="cs-eyebrow">To typer</p>

## På ==veien== og i ==skapet==

<ul class="cs-compare">
<li class="ok"><span class="verdict">→ Transport</span><code>Data på vei mellom deg og en tjeneste</code><span class="why">HTTPS i nettleseren, krypterte meldinger, VPN.</span></li>
<li class="ok"><span class="verdict">▣ Lagring</span><code>Data som ligger på en disk eller i skyen</code><span class="why">Diskkryptering på PC og mobil, krypterte sikkerhetskopier.</span></li>
</ul>

:::notes
Kryptering under transport hindrer at noen på veien, som et åpent wifi-nett, kan lese det du sender. Kryptering ved lagring hindrer at noen som stjeler PC-en eller mobilen din, kan lese filene. Du trenger begge. En stjålet PC uten diskkryptering er en åpen bok, selv om alt du har sendt på nett var kryptert.
:::

---

<p class="cs-eyebrow">Ende-til-ende</p>

## Ikke engang ==serveren== kan lese

<figure><img src="/assets/img/lessons/viderekommen/06-ende-til-ende.svg" alt="Ende-til-ende-kryptering: du skriver «Hei!», serveren i midten ser bare rot som «x9#Qz7%bL», og mottakeren leser «Hei!»." width="480" height="480"></figure>

:::notes
Vanlig kryptering beskytter meldingen på veien til tjenesten, men tjenesten kan selv lese den. Med ende-til-ende-kryptering låses meldingen på din mobil og låses bare opp på mottakerens mobil. Selskapet som driver appen, ser bare rot. Det betyr at en lekkasje hos selskapet eller en ansatt som snoker, ikke avslører hva du skriver.
:::

---

<p class="cs-eyebrow">Meldingsapper</p>

## Hvilke apper er ==ende-til-ende==?

<ul class="cs-compare">
<li class="ok"><span class="verdict">✓ Ja</span><code>Signal, WhatsApp, iMessage, Messenger</code><span class="why">Ende-til-ende som standard for vanlige meldinger.</span></li>
<li class="bad"><span class="verdict">~ Delvis</span><code>Telegram</code><span class="why">Bare i «hemmelige chatter», ikke vanlige chatter eller grupper.</span></li>
<li class="bad"><span class="verdict">✗ Nei</span><code>Vanlig SMS og e-post</code><span class="why">Kan leses av flere på veien.</span></li>
</ul>

:::notes
Signal regnes som det tryggeste valget fordi den samler inn minst mulig om deg, og fordi koden er åpen og grundig undersøkt. WhatsApp og Messenger krypterer innholdet, men eieren Meta ser fortsatt hvem du snakker med og når. Husk at kryptering ikke hjelper hvis mobilen din er ulåst og i feil hender, eller hvis mottakeren tar skjermbilde.
:::

---

<blockquote class="cs-statement"><p>Kryptering beskytter dataene, men ikke mot den du <span class="cs-mark">sender</span> dem til.</p><cite>Piggens regel</cite></blockquote>

:::notes
En svindler som chatter med deg i Signal, får alt du skriver, kryptert og trygt. Kryptering sørger for at bare mottakeren kan lese. Du må fortsatt sjekke hvem mottakeren er.
:::

---

<p class="cs-eyebrow">Diskkryptering</p>

## Lås ==filene== på PC-en

<figure><img src="/assets/img/lessons/viderekommen/06-diskkryptering.svg" alt="Innstillinger for enhetskryptering: kryptering av hele disken er på, gjenopprettingsnøkkelen er lagret trygt, og skjermlås er på." width="480" height="480"></figure>

:::notes
På Windows heter det «Enhetskryptering» eller BitLocker, under Innstillinger, Personvern og sikkerhet. På Mac heter det FileVault, under Systeminnstillinger, Personvern og sikkerhet. Når du slår det på, får du en gjenopprettingsnøkkel. Den må du ta vare på, for eksempel i passordbehandleren, fordi du trenger den hvis noe går galt. Uten den kan ikke engang du komme inn.
:::

---

<p class="cs-eyebrow">Mobilen</p>

## Mobilen er kryptert ==hvis== den har kode

<ol class="cs-steps">
<li><span><b>iPhone</b> krypterer alt så snart du har en kode. Bruk minst seks siffer.</span></li>
<li><span><b>Android</b> er kryptert som standard på nye telefoner. Sjekk under Sikkerhet.</span></li>
<li><span><b>Sikkerhetskopien</b> bør også være kryptert. Slå på avansert databeskyttelse i iCloud eller krypter sikkerhetskopien.</span></li>
</ol>

:::notes
Krypteringen på mobilen er bare så sterk som koden din. En kode på 1234 eller 0000 gjettes fort. Seks siffer eller mer, eller en kode med bokstaver, gir mye bedre beskyttelse. Ansikts- og fingeravtrykk er praktisk til hverdags, men koden er det som faktisk låser opp krypteringen.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## PC-en blir stjålet fra bilen

<p>PC-en har passord på innloggingen, men diskkryptering er ikke slått på. Hva kan tyven gjøre?</p>

<div class="cs-quiz" data-why="Riktig svar: C. Uten diskkryptering kan tyven ta ut disken eller starte fra en minnepinne og lese filene direkte. Innloggingspassordet stopper bare den som prøver å logge inn vanlig.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Ingenting, PC-en har jo passord</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>Bare se skrivebordsbildet</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">C</span><span>Lese alle filene ved å omgå innloggingen</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Dette overrasker mange. Passordet på innloggingen er en dør, men filene ligger fortsatt i klartekst på disken. Med diskkryptering er filene rot uten nøkkelen, uansett hvordan tyven prøver å lese dem.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Du trenger kryptering både på veien og der dataene lagres.</li>
<li>Slå på BitLocker eller FileVault, og ta vare på gjenopprettingsnøkkelen.</li>
<li>Bruk en ende-til-ende-kryptert app til private samtaler.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-lock.svg" alt=""><p class="cs-speech__bubble">Uten nøkkelen er det bare rot. Akkurat sånn det skal være.</p></div>

:::notes
Neste leksjon handler om datalekkasjer: hva du gjør når det er noen andre som har mistet dataene dine.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Slå på diskkryptering på PC-en<small>BitLocker eller Enhetskryptering på Windows, FileVault på Mac.</small>
- Lagre gjenopprettingsnøkkelen trygt<small>For eksempel i passordbehandleren.</small>
- Gi mobilen en kode på minst seks siffer<small>Koden er det som låser krypteringen.</small>
- Flytt private samtaler til Signal eller en annen ende-til-ende-app<small>I alle fall de viktigste.</small>

:::notes
Diskkryptering tar litt tid første gang, men du kan bruke PC-en mens den jobber. Etterpå merker du ingenting til den.
:::

