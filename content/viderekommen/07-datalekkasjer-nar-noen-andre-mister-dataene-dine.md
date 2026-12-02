---
title: "Datalekkasjer: når noen andre mister dataene dine"
minutes: 15
status: review
goals:
  - "Forklare hva som skjer etter en datalekkasje"
  - "Bruke varslingstjenester for lekkasjer"
  - "Vite hva du bytter først når du er rammet"
---

<p class="cs-eyebrow">Viderekommen · leksjon 7 · ca. 15 min</p>

## Ikke din feil, men ditt ==problem==

Du kan gjøre alt riktig og likevel bli rammet. Når en tjeneste du bruker blir hacket, er det dataene dine som lekker.

<figure><img src="/assets/img/lessons/viderekommen/07-lekkasjen.svg" alt="En database som lekker data. Ikke din feil, men ditt problem. Piggen er bekymret." width="480" height="480"></figure>

:::notes
En datalekkasje er når opplysninger fra en tjeneste kommer på avveie, fordi den blir hacket eller fordi noen har gjort en feil. Det skjer hver uke, også hos store og seriøse selskaper. Mest sannsynlig ligger e-postadressen din allerede i flere lekkasjer. Det er ikke grunn til panikk, men det er grunn til å vite hva du gjør når det skjer.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om femten minutter

<ol class="cs-goals">
<li><span><b>Forklare hva som skjer</b> etter en datalekkasje.</span></li>
<li><span><b>Bruke varslingstjenester</b> så du får vite det tidlig.</span></li>
<li><span><b>Vite hva du bytter først</b> når du er rammet.</span></li>
</ol>

:::notes
Workshopen «Har du lekket?» går gjennom en full sjekk av deg selv steg for steg. Denne leksjonen gir deg bakgrunnen og en plan for neste gang det skjer.
:::

---

<p class="cs-eyebrow">Etterpå</p>

## Hva skjer med ==dataene==?

<figure><img src="/assets/img/lessons/viderekommen/07-etter-lekkasjen.svg" alt="Hva som skjer etter en lekkasje: data stjeles, selges videre på nettet, og brukes mot deg til passordforsøk og svindel." width="480" height="480"></figure>

:::notes
Stjålne data blir ofte solgt eller delt på kriminelle markeder. Kjøperne bruker robotprogrammer til å prøve e-post og passord på hundrevis av andre tjenester. Det kalles «credential stuffing», og det virker fordi mange gjenbruker passord. Andre bruker opplysningene til målrettet svindel: «Hei, vi ser du er kunde hos oss» er mer troverdig når svindleren vet at du faktisk er det.
:::

---

<p class="cs-eyebrow">Hva lakk?</p>

## Ikke alle lekkasjer er ==like==

<ul class="cs-compare">
<li class="bad"><span class="verdict">!!! Alvorlig</span><code>Passord, kortnummer, fødselsnummer, helsedata</code><span class="why">Handle med en gang.</span></li>
<li class="bad"><span class="verdict">!! Middels</span><code>Adresse, telefonnummer, kjøpshistorikk</code><span class="why">Vær ekstra skeptisk til meldinger som virker å kjenne deg.</span></li>
<li class="ok"><span class="verdict">! Lite</span><code>Bare e-postadresse</code><span class="why">Forvent mer spam og phishing.</span></li>
</ul>

:::notes
Når selskaper varsler om en lekkasje, står det som regel hvilke typer data som er berørt. Les det nøye. Passord lagres ofte som «hash», en slags kryptert form, men svake passord kan likevel knekkes. Behandle et lekket passord som om det er offentlig, uansett hvordan det var lagret.
:::

---

<p class="cs-eyebrow">Få vite det tidlig</p>

## Lekkasjevarsel på ==mobilen==

<figure><img src="/assets/img/lessons/viderekommen/07-varsel.svg" alt="Et varsel på mobilen fra en lekkasjetjeneste: e-posten din er funnet i en ny lekkasje fra en treningsapp." width="480" height="480"></figure>

:::notes
Gratistjenesten Have I Been Pwned lar deg registrere e-postadressen din og sender deg en e-post når den dukker opp i en ny lekkasje. Mozilla Monitor gjør det samme. Mange passordbehandlere har også en innebygd lekkasjesjekk som varsler om passord du bør bytte. Bruk bare kjente tjenester til dette. Svindlere lager også falske «lekkasjesjekker» for å samle inn adresser.
:::

---

<blockquote class="cs-statement"><p>Et lekket passord er et <span class="cs-mark">offentlig</span> passord.</p><cite>Piggens regel</cite></blockquote>

:::notes
Du kan ikke få dataene tilbake når de har lekket. Det du kan gjøre, er å gjøre dem verdiløse. Et passord som er byttet, er ubrukelig for tyven. Et kort som er sperret, kan ikke brukes.
:::

---

<p class="cs-eyebrow">Du er rammet</p>

## Bytt i ==denne== rekkefølgen

<ol class="cs-steps">
<li><span><b>Passordet hos tjenesten som lakk,</b> og overalt der du har brukt det samme.</span></li>
<li><span><b>E-postkontoen</b> hvis det samme passordet var brukt der. Slå på totrinn.</span></li>
<li><span><b>Kortet,</b> hvis kortnummer lakk. Ring banken og be om nytt kort.</span></li>
<li><span><b>Følg med</b> på nettbank og kontoer de neste ukene, og vær skeptisk til meldinger.</span></li>
</ol>

:::notes
Lakk fødselsnummer eller kopi av legitimasjon, kan du vurdere kredittsperre, som du lærte om i leksjonen om BankID. Selskapet som lakk, skal etter personvernreglene varsle deg hvis lekkasjen kan gi deg en alvorlig ulempe. Du kan også klage til Datatilsynet hvis du mener selskapet har vært uforsiktig.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Treningsappen er hacket

<p>Du får vite at en treningsapp du sluttet å bruke for tre år siden, har lekket e-post og passord. Du husker ikke hvilket passord du brukte.</p>

<div class="cs-quiz" data-why="Riktig svar: B. Du vet ikke om passordet er brukt andre steder, så sjekk de viktigste kontoene. Slett deretter den gamle kontoen.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Ignorerer det, jeg bruker ikke appen lenger</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">B</span><span>Bytter passord på e-post og andre viktige kontoer, og sletter den gamle kontoen</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Bytter bare passordet i treningsappen</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Gamle passord er farlige nettopp fordi du ikke husker hvor du har brukt dem. Hvis du brukte det samme for tre år siden og fortsatt bruker det på e-posten, er e-posten i fare. Med en passordbehandler og unike passord blir slike lekkasjer et lite problem i stedet for et stort.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Lekkasjer skjer hos tjenestene, men dataene brukes mot deg.</li>
<li>Registrer deg for lekkasjevarsel, så du får vite det tidlig.</li>
<li>Bytt lekket passord overalt det er brukt, og start med e-posten.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-thumbs-up.svg" alt=""><p class="cs-speech__bubble">Unike passord gjør en lekkasje til en bagatell.</p></div>

:::notes
Siste leksjon i Viderekommen handler om sikkerhet på jobben, der svindlerne går etter firmaets penger i stedet for dine.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Registrer e-posten din for lekkasjevarsel<small>Have I Been Pwned eller Mozilla Monitor.</small>
- Slå på lekkasjesjekk i passordbehandleren<small>Ofte kalt «Watchtower», «Helsesjekk» eller lignende.</small>
- Bytt passord som er brukt mer enn ett sted<small>Start med e-posten og nettbanken.</small>

:::notes
Avkrysningene lagres bare på denne enheten. Har du lyst på en grundigere gjennomgang, ta workshopen «Har du lekket?».
:::

