---
title: "Slik fungerer nettet: DNS, HTTPS og sertifikater"
minutes: 30
status: review
goals:
  - "Forklare hva som skjer når du skriver inn en nettadresse"
  - "Lese et sertifikat i nettleseren"
  - "Kjenne igjen lure domenenavn"
---

<p class="cs-eyebrow">Avansert · leksjon 2 · ca. 30 min</p>

## Hva skjer når du ==trykker Enter==?

På et halvt sekund slår nettleseren opp adressen, sjekker et sertifikat og setter opp en kryptert forbindelse.

<figure><img src="/assets/img/lessons/avansert/02-hva-skjer.svg" alt="Hva skjer når du skriver en adresse: du skriver minbank.no, DNS slår opp IP-adressen, HTTPS sjekker sertifikatet, og siden lastes." width="480" height="480"></figure>

:::notes
Når du forstår hvordan nettet finner frem, blir det mye lettere å se hvor svindlere kan lure deg, og hvor de ikke kan. De fleste angrep på vanlige folk utnytter ikke feil i teknikken. De utnytter at vi ikke vet hvordan vi skal lese den. Denne leksjonen gjør deg til en som kan lese adresser og sertifikater.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tretti minutter

<ol class="cs-goals">
<li><span><b>Forklare hva som skjer</b> når du skriver inn en nettadresse.</span></li>
<li><span><b>Lese et sertifikat</b> i nettleseren.</span></li>
<li><span><b>Kjenne igjen lure domenenavn</b> før du klikker.</span></li>
</ol>

:::notes
Leksjonen er litt mer teknisk enn de tidligere. Ta den i to omganger hvis du vil. Alt du trenger å huske, står i oppsummeringen til slutt.
:::

---

<p class="cs-eyebrow">DNS</p>

## Nettets ==telefonkatalog==

<ol class="cs-steps">
<li><span><b>Datamaskiner snakker med tall,</b> kalt IP-adresser, som 192.0.2.10.</span></li>
<li><span><b>DNS oversetter navn til tall.</b> Du skriver minbank.no, DNS svarer med adressen.</span></li>
<li><span><b>Svaret kommer fra en DNS-server,</b> som regel hos internettleverandøren din.</span></li>
<li><span><b>Den som styrer DNS-svaret,</b> kan sende deg et annet sted.</span></li>
</ol>

:::notes
DNS står for Domain Name System. Det er som å slå opp et navn i en telefonkatalog for å finne nummeret. Angripere som tar over en ruter, kan endre hvilken DNS-server du bruker, og sende deg til falske sider selv om du skriver riktig adresse. Det er en av grunnene til at du lærte å bytte adminpassord på ruteren. Den gode nyheten er at HTTPS og sertifikater avslører dette, som du snart skal se.
:::

---

<p class="cs-eyebrow">Domenet</p>

## Les adressen ==bakfra==

<ul class="cs-compare">
<li class="ok"><span class="verdict">.no</span><code>Toppdomenet, helt til høyre</code><span class="why">Landet eller typen, som .no, .com eller .org.</span></li>
<li class="ok"><span class="verdict">minbank</span><code>Det registrerte navnet, rett før toppdomenet</code><span class="why">Dette er den som eier siden. Det viktigste å sjekke.</span></li>
<li class="bad"><span class="verdict">login.</span><code>Underdomener, alt til venstre for det</code><span class="why">Eieren kan skrive hva som helst her, også «minbank.no».</span></li>
</ul>

:::notes
Domenenavn leses fra høyre mot venstre. Det som står rett før toppdomenet, er den eieren som har registrert navnet. Alt foran det, underdomenene, bestemmer eieren selv. Derfor kan en svindler som eier login.example lage adressen minbank.no.login.example. Den begynner med noe kjent, men tilhører svindleren. Stopp alltid ved den første skråstreken, og les bakover derfra.
:::

---

<p class="cs-eyebrow">Lure domener</p>

## Ser like ut, er ==ikke== like

<figure><img src="/assets/img/lessons/avansert/02-lure-domener.svg" alt="Tre adresser: minbank.no er ekte. minbank.no.login.example eies egentlig av login.example. rninbank.no bruker r og n i stedet for m." width="480" height="480"></figure>

:::notes
Svindlere bruker flere triks. Underdomener som i eksempelet i midten. Bokstaver som ligner, som rn i stedet for m, eller tallet 0 i stedet for o. Bindestreker og ekstra ord, som minbank-sikker.no. Og bokstaver fra andre alfabeter som ser helt like ut, for eksempel en kyrillisk a. Nettlesere viser ofte slike adresser med rare tegn som starter med xn--, og da skal du være ekstra skeptisk.
:::

---

<p class="cs-eyebrow">HTTPS</p>

## Hengelåsen betyr ==kryptert==, ikke ==ekte==

<ol class="cs-steps">
<li><span><b>HTTPS krypterer</b> forbindelsen, så ingen på veien kan lese eller endre den.</span></li>
<li><span><b>Sertifikatet beviser</b> at serveren faktisk eier domenet.</span></li>
<li><span><b>Men</b> svindleren kan få et gyldig sertifikat for sitt eget domene, gratis.</span></li>
</ol>

:::notes
Mange har lært at hengelåsen betyr at siden er trygg. Det stemmer ikke lenger. I dag har nesten alle sider HTTPS, også falske sider. Hengelåsen forteller deg at du snakker kryptert med eieren av domenet i adresselinjen. Den sier ingenting om hvorvidt eieren er en bank eller en svindler. Derfor er det domenet du må sjekke.
:::

---

<blockquote class="cs-statement"><p>Hengelåsen sier <span class="cs-mark">hvem</span> du snakker med. Du må sjekke om det er riktig.</p><cite>Piggens regel</cite></blockquote>

:::notes
Hvis DNS er manipulert og sender deg til en falsk server, vil ikke den falske serveren ha et gyldig sertifikat for minbank.no. Da får du en stor advarsel i nettleseren. Trykk aldri «Fortsett likevel» på en side der du skal logge inn.
:::

---

<p class="cs-eyebrow">Sertifikatet</p>

## Slik leser du det

<figure><img src="/assets/img/lessons/avansert/02-sertifikat.svg" alt="Et sertifikat i nettleseren: utstedt til minbank.no av et kjent sertifikatsenter, gyldig til 14.03.2027." width="480" height="480"></figure>

:::notes
Trykk på ikonet til venstre for adressen, velg «Tilkoblingen er sikker» og deretter «Sertifikatet er gyldig» eller lignende. Det viktigste feltet er «Utstedt til». Det skal være domenet du tror du er på. «Utstedt av» er sertifikatsenteret som har kontrollert at domenet eies av den som ba om sertifikatet. Gyldighetsdatoen er som regel noen måneder frem i tid.
:::

---

<p class="cs-eyebrow">Advarsler</p>

## Når nettleseren ==roper==

<ul class="cs-compare">
<li class="bad"><span class="verdict">! Stopp</span><code>«Tilkoblingen din er ikke privat»</code><span class="why">Sertifikatet passer ikke med adressen, eller er utløpt.</span></li>
<li class="bad"><span class="verdict">! Stopp</span><code>«Villedende nettsted fremover»</code><span class="why">Siden er meldt som phishing eller skadevare.</span></li>
<li class="ok"><span class="verdict">✓ Riktig</span><code>Gå tilbake, og skriv adressen selv eller bruk bokmerket</code><span class="why">Da vet du hvor du havner.</span></li>
</ul>

:::notes
Advarslene er laget nettopp for de situasjonene der noe er galt. Et utløpt sertifikat på en liten hobbyside er sjelden farlig, men på en side der du skal logge inn eller betale, skal du aldri trykke deg forbi. Kommer advarselen på mange sider samtidig, kan noe være galt med nettet du er på, eller med klokka på enheten din.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Hvem eier siden?

<p>Du får en lenke til <code>https://www.minbank.no-sikker.example/logg-inn</code>. Hvem eier siden?</p>

<div class="cs-quiz" data-why="Riktig svar: C. Les bakfra fra den første skråstreken: toppdomenet er .example og navnet foran er no-sikker. Alt til venstre er underdomener eieren har laget.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>minbank.no, det står jo der</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>Det er trygt, adressen har https</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">C</span><span>Den som eier no-sikker.example</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Denne er lumsk fordi «minbank.no» står helt synlig i adressen. Men punktumet etter «no» er byttet med en bindestrek, så «no» er bare en del av et lengre navn. Små tegn betyr mye i en adresse.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>DNS oversetter navn til tall. HTTPS krypterer og sjekker sertifikatet.</li>
<li>Les adressen bakfra fra første skråstrek. Navnet før toppdomenet er eieren.</li>
<li>Hengelås betyr kryptert, ikke ekte. Trykk aldri forbi en advarsel.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-point.svg" alt=""><p class="cs-speech__bubble">Bakfra, fra første skråstrek. Da lurer de deg ikke.</p></div>

:::notes
Neste leksjon tar samme tankegang inn i e-posten. Du lærer å lese e-posthodene, der den ekte avsenderen avslører seg.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Åpne sertifikatet på nettbanken din<small>Sjekk «Utstedt til».</small>
- Lag bokmerker for bank, e-post og offentlige tjenester<small>Bruk dem i stedet for lenker.</small>
- Øv på å lese tre adresser bakfra i dag<small>For eksempel i e-poster du får.</small>

:::notes
Bokmerkene er det enkleste tiltaket i hele leksjonen. Når du alltid går til banken via bokmerket, kan ingen lenke lure deg til feil side.
:::

