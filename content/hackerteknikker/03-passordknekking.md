---
title: "Passordknekking"
minutes: 30
status: review
goals:
  - "Forklare hashing og hvorfor salt betyr noe"
  - "Se hvor fort et svakt passord knekkes i et øvingsmiljø"
  - "Forklare hvorfor lange passordfraser holder"
---

<p class="cs-eyebrow">Hackerteknikker · leksjon 3 · ca. 30 min</p>

## Passordet lagres ==ikke== som passord

Seriøse tjenester lagrer ikke passordet ditt, bare et fingeravtrykk av det. Men et svakt passord kan likevel gjettes.

<figure><img src="/assets/img/lessons/hackerteknikker/03-hash.svg" alt="Et passord, Sommer2024!, går gjennom en hashfunksjon og lagres som en lang kode. Hashen kan ikke regnes tilbake." width="480" height="480"></figure>

:::notes
En hashfunksjon gjør om et passord til en lang kode som alltid blir lik for samme passord, men som ikke kan regnes tilbake. Når du logger inn, hasher tjenesten det du skriver og sammenligner. Når en tjeneste blir hacket, får angriperen bare hashene. For å finne passordene må de gjette: hashe millioner av kandidater og se om noen passer. Det er det som kalles passordknekking.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tretti minutter

<ol class="cs-goals">
<li><span><b>Forklare hashing</b> og hvorfor salt betyr noe.</span></li>
<li><span><b>Se hvor fort</b> et svakt passord knekkes i et øvingsmiljø.</span></li>
<li><span><b>Forklare hvorfor</b> lange passordfraser holder.</span></li>
</ol>

:::notes
Du kommer til å se at «Sommer2024!» er et dårlig passord, selv om det har stor bokstav, tall og tegn. Og du får forklaringen på hvorfor vi har anbefalt passordfraser gjennom hele Cyberskolen.
:::

---

<p class="cs-eyebrow">Metodene</p>

## Slik ==gjetter== de

<ul class="cs-compare">
<li class="bad"><span class="verdict">Ordliste</span><code>Millioner av passord fra gamle lekkasjer</code><span class="why">Det folk har brukt før, bruker de igjen.</span></li>
<li class="bad"><span class="verdict">Regler</span><code>Stor forbokstav, årstall og ! på slutten</code><span class="why">Akkurat det de fleste gjør for å oppfylle kravene.</span></li>
<li class="bad"><span class="verdict">Rå kraft</span><code>Alle kombinasjoner, en etter en</code><span class="why">Virker på korte passord.</span></li>
</ul>

:::notes
Programmer som Hashcat bruker skjermkort til å teste milliarder av gjett i sekundet mot raske hashtyper. Ordlistene er bygget på ekte passord fra lekkasjer, og reglene etterligner hvordan folk tenker. Derfor faller «Sommer2024!» nesten med en gang: det er et vanlig ord, stor forbokstav, et årstall og et utropstegn. Det tilfredsstiller passordkravene, men ikke angriperen.
:::

---

<p class="cs-eyebrow">Salt</p>

## Hvorfor ==salt== betyr noe

<figure><img src="/assets/img/lessons/hackerteknikker/03-salt.svg" alt="To brukere med samme passord. Uten salt får de lik hash, og knekker du én, har du begge. Med salt blir hashene ulike." width="480" height="480"></figure>

:::notes
Salt er en tilfeldig verdi som legges til hvert passord før det hashes. Uten salt får alle som har samme passord, samme hash, og angriperen kan knekke dem alle på en gang, eller slå dem opp i ferdige tabeller. Med salt må hvert passord knekkes for seg. Gode tjenester bruker også langsomme hashfunksjoner som bcrypt eller Argon2, som gjør hvert gjett tusenvis av ganger dyrere.
:::

---

<p class="cs-eyebrow">Lengde slår krumspring</p>

## Tid det tar å ==knekke==

<figure><img src="/assets/img/lessons/hackerteknikker/03-tid-a-knekke.svg" alt="Hvor lang tid det tar å knekke et passord: sommer under ett sekund, Sommer2024! på minutter, og ugle sykkel taco fjord på århundrer." width="480" height="480"></figure>

:::notes
Tallene er omtrentlige og avhenger av hashtypen og utstyret. Men forskjellen er det viktige. Hvert ekstra tilfeldige ord i en passordfrase ganger antall muligheter med flere tusen. Fire tilfeldige ord fra en stor ordliste gir så mange kombinasjoner at selv raske maskiner bruker urimelig lang tid. Nøkkelordet er tilfeldig: et kjent sitat eller sangtekst finnes i ordlistene.
:::

---

<blockquote class="cs-statement"><p>Et passord er bare så sterkt som det er <span class="cs-mark">uforutsigbart</span>.</p><cite>Piggens regel</cite></blockquote>

:::notes
Kompleksitetskrav som «minst ett tall og ett spesialtegn» gjør passord vanskelige for mennesker, men ikke nødvendigvis for maskiner. Lengde og tilfeldighet er det som teller. Det er derfor nyere anbefalinger, også fra Nasjonal sikkerhetsmyndighet, legger vekt på lange passordfraser.
:::

---

<p class="cs-eyebrow">Prøv selv</p>

## Knekk et passord, ==lovlig==

<ol class="cs-steps">
<li><span><b>Bruk et øvingsmiljø,</b> for eksempel en nybegynneroppgave om hashing på TryHackMe.</span></li>
<li><span><b>Eller lag din egen hash</b> av et testpassord du aldri har brukt.</span></li>
<li><span><b>Prøv med en ordliste</b> og se hvor fort de svake passordene faller.</span></li>
<li><span><b>Prøv en passordfrase på fire ord.</b> Se hvor lite som skjer.</span></li>
</ol>

:::notes
Øvingsmiljøene gir deg en ferdig maskin med verktøyene installert, så du trenger ikke installere noe selv. Knekk aldri hasher du ikke selv har laget eller fått i en øvingsoppgave. Hasher fra ekte lekkasjer tilhører ekte mennesker, og det er ikke lov å bruke dem.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Hvilket passord holder best?

<p>Alle tre oppfyller passordkravene til en tjeneste.</p>

<div class="cs-quiz" data-why="Riktig svar: C. Fire tilfeldige ord er lengst og mest uforutsigbart. A og B følger mønstre som knekkeprogrammene prøver først.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Fotball2025!</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>P@ssw0rd#1</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">C</span><span>kanel motor ugle fjell</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
B ser komplisert ut, men å bytte a med @ og o med 0 er en av de første reglene alle knekkeprogrammer prøver. Det gjør nesten ingen forskjell.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Tjenester lagrer hasher. Svake passord kan likevel gjettes.</li>
<li>Salt og langsomme hasher er tjenestens jobb. Lange passordfraser er din.</li>
<li>Ordlister og regler knekker «Sommer2024!» på minutter.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-key.svg" alt=""><p class="cs-speech__bubble">Fire tilfeldige ord. Lykke til med den, Hashcat!</p></div>

:::notes
Neste leksjon tar deg bak kulissene i en phishing-kampanje, der angriperne slipper å knekke passord fordi de får dem servert.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Bytt passord som følger mønsteret Ord + årstall + !<small>La passordbehandleren lage en frase.</small>
- Prøv en hashing-oppgave i et øvingsmiljø<small>Se selv hvor fort svake passord faller.</small>

:::notes
Sjekk lekkasjesjekken i passordbehandleren din. Den viser ofte hvilke passord som er svake eller gjenbrukt.
:::

