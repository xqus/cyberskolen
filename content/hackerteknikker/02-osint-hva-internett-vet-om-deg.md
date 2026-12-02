---
title: "OSINT: hva internett vet om deg"
minutes: 30
status: review
goals:
  - "Bruke åpne kilder til å kartlegge et mål"
  - "Gjøre et OSINT-søk på deg selv"
  - "Fjerne eller begrense det du finner"
---

<p class="cs-eyebrow">Hackerteknikker · leksjon 2 · ca. 30 min</p>

## Små biter, ==helt== bilde

OSINT betyr etterretning fra åpne kilder. Alt er offentlig hver for seg, men sammen forteller det mye.

<figure><img src="/assets/img/lessons/hackerteknikker/02-puslespill.svg" alt="Små biter om en person samles som et puslespill: navn, jobb, skole, hunden Luna og født 1988. Piggen etterforsker." width="480" height="480"></figure>

:::notes
OSINT står for Open Source Intelligence. Journalister, politi og forskere bruker det hver dag. Angripere bruker det til rekognosering, det første steget i angrepskjeden. De leter etter alt som kan gjøre en svindel troverdig eller et passord lett å gjette. I denne leksjonen lærer du metodene, og så bruker du dem på den eneste personen du trygt kan undersøke: deg selv.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tretti minutter

<ol class="cs-goals">
<li><span><b>Bruke åpne kilder</b> til å kartlegge et mål.</span></li>
<li><span><b>Gjøre et OSINT-søk</b> på deg selv.</span></li>
<li><span><b>Fjerne eller begrense</b> det du finner.</span></li>
</ol>

:::notes
Workshopen «Hvor synlig er du?» tar deg gjennom en grundig sjekk av deg selv. Her lærer du hvordan angriperen tenker, og hvilke kilder de bruker.
:::

---

<p class="cs-eyebrow">Kildene</p>

## Hvor ==leter== de?

<ul class="cs-compare">
<li class="bad"><span class="verdict">Sosiale medier</span><code>Bilder, venner, steder, kjæledyr, bursdager</code><span class="why">Også gamle innlegg du har glemt.</span></li>
<li class="bad"><span class="verdict">Jobb</span><code>LinkedIn, firmaets nettside, pressemeldinger</code><span class="why">Hvem som er sjef, hvem som betaler regninger.</span></li>
<li class="bad"><span class="verdict">Registre</span><code>1881, Gulesider, Proff, Brønnøysund</code><span class="why">Adresse, telefon, styreverv og alder.</span></li>
<li class="bad"><span class="verdict">Lekkasjer</span><code>E-post og gamle passord</code><span class="why">Fra datalekkasjer som deles på nettet.</span></li>
</ul>

:::notes
Norge er uvanlig åpent. Mye som er hemmelig i andre land, som skatteliste, adresse og telefonnummer, er lett å finne her. Det er ikke farlig i seg selv, men det gjør jobben lett for den som vil virke troverdig. «Hei Kari, jeg ringer fra banken om leiligheten din i Storgata» høres mye mer ekte ut enn «Hei kunde».
:::

---

<p class="cs-eyebrow">Fra spor til angrep</p>

## Fra hundebilde til ==passord==

<figure><img src="/assets/img/lessons/hackerteknikker/02-fra-spor-til-passord.svg" alt="Fra spor til passord: et bilde av hunden Luna og en bursdag i 1988 blir til det gjettede passordet Luna1988!." width="480" height="480"></figure>

:::notes
Mange bruker navn på kjæledyr, barn eller favorittlag sammen med et årstall. Det samme gjelder sikkerhetsspørsmål som «Hva het ditt første kjæledyr?». En angriper trenger ikke hacke noe for å gjette disse. De bare leser profilen din. Derfor anbefaler vi tilfeldige passordfraser fra en passordbehandler, og falske svar på sikkerhetsspørsmål, lagret i passordbehandleren.
:::

---

<p class="cs-eyebrow">Verktøy</p>

## Søk som en ==etterforsker==

<figure><img src="/assets/img/lessons/hackerteknikker/02-sokeoperatorer.svg" alt="Et nettsøk med søkeoperatoren filetype:pdf finner tre PDF-filer om en person, blant annet en gammel CV." width="480" height="480"></figure>

:::notes
Søkemotorer har operatorer som gjør søket mye mer presist. Anførselstegn rundt navnet ditt gir bare treff på akkurat det navnet. filetype:pdf viser bare PDF-er, der gamle CV-er, styrereferater og påmeldingslister ofte havner. site:linkedin.com begrenser søket til ett nettsted. Prøv også bildesøk på profilbildet ditt, og Wayback Machine på archive.org for å se gamle versjoner av nettsider.
:::

---

<blockquote class="cs-statement"><p>Det du deler for <span class="cs-mark">vennene</span> dine, leser angriperen også.</p><cite>Piggens regel</cite></blockquote>

:::notes
Du trenger ikke slette alt eller slutte å dele. Men tenk over hva som kan brukes mot deg: billetter og boardingkort, bilder av huset med husnummer, når du er bortreist, og svar på typiske sikkerhetsspørsmål.
:::

---

<p class="cs-eyebrow">Øvelse</p>

## Gjør et søk på ==deg selv==

<ol class="cs-steps">
<li><span><b>Søk på navnet ditt</b> i anførselstegn, og legg til byen eller jobben din.</span></li>
<li><span><b>Søk på e-postadressen og telefonnummeret</b> ditt.</span></li>
<li><span><b>Gjør et bildesøk</b> på profilbildet ditt.</span></li>
<li><span><b>Sjekk lekkasjer</b> på Have I Been Pwned.</span></li>
<li><span><b>Skriv ned</b> det som overrasket deg.</span></li>
</ol>

:::notes
Gjør søket i et privat nettleservindu, så søkemotoren ikke tilpasser treffene til deg. Les det du finner med angriperens øyne: hva kan brukes til å lure deg eller noen du kjenner? Gjør dette bare på deg selv, eller på noen som har bedt deg om det. Å kartlegge andre uten grunn kan bli trakassering.
:::

---

<p class="cs-eyebrow">Rydd opp</p>

## Begrens det du ==fant==

<ol class="cs-steps">
<li><span><b>Reserver deg</b> hos 1881, Gulesider og andre opplysningstjenester.</span></li>
<li><span><b>Stram inn personvernet</b> på sosiale medier, og arkiver gamle innlegg.</span></li>
<li><span><b>Be om sletting</b> hos nettsteder som har gamle opplysninger om deg.</span></li>
<li><span><b>Bytt svar på sikkerhetsspørsmål</b> til noe som ikke kan gjettes.</span></li>
</ol>

:::notes
Du kan reservere deg mot å stå oppført med adresse og telefonnummer hos opplysningstjenestene, ofte via teleselskapet ditt. Søkemotorer har skjemaer for å fjerne personopplysninger fra søkeresultatene. Du får ikke fjernet alt, og det er ikke målet. Målet er å gjøre angriperens jobb vanskeligere.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Det perfekte sikkerhetsspørsmålet

<p>Banken spør: «Hva het ditt første kjæledyr?» Hunden din har egen Instagram-konto.</p>

<div class="cs-quiz" data-why="Riktig svar: C. Et tilfeldig svar som ingen kan finne på nett, lagret i passordbehandleren, er det tryggeste.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Skriver navnet på hunden</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>Skriver navnet baklengs</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">C</span><span>Skriver et tilfeldig svar og lagrer det i passordbehandleren</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
B ser lurt ut, men det er et kjent triks, og angripere prøver det. Sikkerhetsspørsmål er egentlig bare et ekstra passord. Behandle dem som det.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>OSINT er å sette sammen små, offentlige biter til et helt bilde.</li>
<li>Søk på deg selv med anførselstegn, filetype og bildesøk.</li>
<li>Reserver deg, stram inn og bruk tilfeldige svar på sikkerhetsspørsmål.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-detective.svg" alt=""><p class="cs-speech__bubble">Det var mye om meg der ute. Nå er det litt mindre.</p></div>

:::notes
Neste leksjon handler om passordknekking: hva som skjer med passordet ditt når en tjeneste blir hacket, og hvorfor lange passordfraser holder.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Søk på navnet ditt i anførselstegn<small>Legg til by eller jobb.</small>
- Reserver deg hos opplysningstjenestene<small>1881, Gulesider og lignende.</small>
- Bytt sikkerhetsspørsmål som kan gjettes<small>Bruk tilfeldige svar i passordbehandleren.</small>

:::notes
Gjenta søket på deg selv en gang i året. Det tar et kvarter, og du oppdager ofte noe nytt.
:::

