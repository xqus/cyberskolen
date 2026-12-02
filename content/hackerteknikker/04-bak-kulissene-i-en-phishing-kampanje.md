---
title: "Bak kulissene i en phishing-kampanje"
minutes: 25
status: review
goals:
  - "Forklare hvordan en phishing-kampanje bygges"
  - "Kjenne igjen falske innloggingssider og lure domener"
  - "Forstå hvorfor totrinnsbekreftelse ikke alltid holder"
---

<p class="cs-eyebrow">Hackerteknikker · leksjon 4 · ca. 25 min</p>

## En ==fabrikk== for svindel

Phishing er ikke lenger enkeltpersoner som skriver e-poster. Det er ferdige pakker du kan leie, med kundeservice.

<figure><img src="/assets/img/lessons/hackerteknikker/04-oppskriften.svg" alt="Oppskriften på en phishing-kampanje: kjøp et domene som ligner, kopier innloggingssiden, send e-post til tusenvis, og samle passordene." width="480" height="480"></figure>

:::notes
På kriminelle markeder kan hvem som helst kjøpe et «phishing-kit»: en ferdig kopi av innloggingssiden til en bank eller e-posttjeneste, maler for e-poster og et panel som samler inn passordene. Noen tjenester leies ut per måned, med oppdateringer når banken endrer utseendet. Det betyr at svindlerne ikke trenger å være flinke teknisk. De trenger bare å betale.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tjuefem minutter

<ol class="cs-goals">
<li><span><b>Forklare hvordan</b> en phishing-kampanje bygges.</span></li>
<li><span><b>Kjenne igjen</b> falske innloggingssider og lure domener.</span></li>
<li><span><b>Forstå hvorfor</b> totrinnsbekreftelse ikke alltid holder.</span></li>
</ol>

:::notes
Du har lært å kjenne igjen phishing som mottaker. Nå skal du se det fra svindlerens side. Det gjør det lettere å forstå hvorfor rådene er som de er, og hvorfor passnøkler er så viktige.
:::

---

<p class="cs-eyebrow">Domenet</p>

## Et navn som ==nesten== stemmer

<ul class="cs-compare">
<li class="bad"><span class="verdict">Ekstra ord</span><code>fjordbank-sikker, fjordbank-kundeservice</code><span class="why">Ser offisielt ut, men tilhører hvem som helst.</span></li>
<li class="bad"><span class="verdict">Feilstaving</span><code>fjordbnak, fjord-bank</code><span class="why">Øyet leser det det forventer.</span></li>
<li class="bad"><span class="verdict">Annet toppdomene</span><code>fjordbank.com i stedet for .no</code><span class="why">Kjøpes for noen få kroner.</span></li>
<li class="bad"><span class="verdict">Lånt domene</span><code>En hacket, ekte nettside</code><span class="why">Har god historikk, og slipper lettere gjennom filtre.</span></li>
</ul>

:::notes
Domenene registreres ofte bare timer før kampanjen starter, og brukes i noen dager før de blir blokkert. Derfor hjelper det at nettlesere og e-posttjenester sjekker nye domener, men det tar tid. De første timene er siden ofte ikke blokkert ennå, og da er det din egen sjekk av adressen som redder deg.
:::

---

<p class="cs-eyebrow">Fangsten</p>

## Det svindleren ==ser==

<figure><img src="/assets/img/lessons/hackerteknikker/04-panelet.svg" alt="Svindlerens kontrollpanel viser 37 fangster i dag: e-postadresser, skjulte passord og engangskoder, og lagrede innlogginger." width="480" height="480"></figure>

:::notes
Mens du skriver inn passordet, dukker det opp i svindlerens panel. Mange kits sender det også rett til en chat-app, slik at svindleren kan logge inn med en gang. Det er derfor tid betyr så mye. Har du skrevet passordet inn på en falsk side, bytt det med en gang fra en side du vet er ekte, og logg ut alle andre økter.
:::

---

<p class="cs-eyebrow">Totrinn</p>

## Når ==koden== også blir stjålet

<figure><img src="/assets/img/lessons/hackerteknikker/04-mellommann.svg" alt="En mellommann-side: du skriver passord og kode på en falsk side, som sender dem videre til den ekte banken og beholder en kopi." width="480" height="480"></figure>

:::notes
Moderne phishing-kits fungerer som en mellommann. Den falske siden sender alt du skriver videre til den ekte siden i sanntid, også engangskoden fra SMS eller kodeappen. Når du er logget inn, stjeler den innloggingskapselen, den lille filen som sier at du allerede er logget inn. Da kan svindleren bruke kontoen uten å trenge koden igjen. Totrinn med kode stopper mye, men ikke dette.
:::

---

<blockquote class="cs-statement"><p>En kode kan <span class="cs-mark">videresendes</span>. En passnøkkel kan ikke.</p><cite>Piggens regel</cite></blockquote>

:::notes
Passnøkler og fysiske sikkerhetsnøkler er knyttet til den ekte adressen. Nettleseren nekter å bruke dem på en falsk side, uansett hvor ekte den ser ut. Det er grunnen til at passnøkler regnes som phishing-sikre, og at mange bedrifter bytter til dem.
:::

---

<p class="cs-eyebrow">Kjenn igjen siden</p>

## Fire ting den falske ==ikke== kan skjule

<ol class="cs-steps">
<li><span><b>Adressen</b> er alltid svindlerens egen. Les den bakfra.</span></li>
<li><span><b>Passordbehandleren</b> fyller ikke ut, fordi adressen er feil.</span></li>
<li><span><b>Passnøkkelen</b> dukker ikke opp.</span></li>
<li><span><b>Du kom dit via en lenke,</b> ikke via ditt eget bokmerke eller app.</span></li>
</ol>

:::notes
Utseendet kan kopieres perfekt, også logoer, farger og tekst. Men adressen kan ikke kopieres. Derfor er de beste tegnene de som sjekker adressen for deg: passordbehandleren og passnøkkelen. Når de ikke virker på en side der de pleier å virke, skal alarmen gå.
:::

---

<p class="cs-eyebrow">Lovlig øving</p>

## Phishing-test på jobben

<p>Mange bedrifter sender falske phishing-e-poster til egne ansatte for å øve. Det gjøres med verktøy som GoPhish, med ledelsens tillatelse, og målet er læring, ikke å ta noen.</p>

:::notes
Hvis du klikker på en slik test, er det ingen skam. Det er nettopp derfor testene finnes. Det viktigste du kan gjøre, er å melde fra, også når du ikke klikket. Gode testprogrammer måler hvor mange som melder fra, ikke bare hvor mange som klikker.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Du har skrevet inn koden

<p>Du skrev passord og SMS-kode på det du trodde var e-posten din. Så ser du at adressen var feil.</p>

<div class="cs-quiz" data-why="Riktig svar: B. Svindleren kan allerede være logget inn. Bytt passord og logg ut alle økter, så blir den stjålne innloggingen ugyldig.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Det går fint, koden er jo brukt opp</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">B</span><span>Bytter passord og logger ut alle andre økter med en gang</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Venter på varsel om ny innlogging</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
A er en vanlig misforståelse. Koden er brukt opp, men den ble brukt av svindleren, som nå har en gyldig innlogging. «Logg ut alle andre økter» gjør innloggingskapselen ugyldig. Sjekk også videresending og regler i e-posten etterpå.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Phishing er en industri med ferdige pakker og lure domener.</li>
<li>Mellommann-sider stjeler både passord og kode.</li>
<li>Passnøkler og passordbehandlere sjekker adressen for deg.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-suspicious.svg" alt=""><p class="cs-speech__bubble">Fylte ikke passordbehandleren ut? Da er jeg ute herfra.</p></div>

:::notes
Neste leksjon handler om skadevare og løsepengevirus, det som skjer når angriperen ikke bare vil ha passordet, men hele maskinen.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Lag passnøkkel på e-posten din<small>Den kan ikke videresendes av en falsk side.</small>
- Øv på å finne «Logg ut alle andre økter»<small>I e-post og sosiale medier.</small>
- Meld fra om phishing når du ser det<small>Til e-posttjenesten eller IT på jobben.</small>

:::notes
Å vite hvor «Logg ut alle» er før du trenger det, sparer deg for verdifulle minutter.
:::

