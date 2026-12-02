---
title: "Hjemmenettet og ruteren"
minutes: 25
status: review
goals:
  - "Bytte standardpassordet på ruteren"
  - "Sette opp eget gjestenett"
  - "Holde ruteren oppdatert"
---

<p class="cs-eyebrow">Cyberhygiene · leksjon 3 · ca. 25 min</p>

## Hjemmenettet og ==ruteren==

Ruteren er døra mellom hjemmet ditt og internett. Mange har aldri endret noe siden den ble satt opp.

<figure><img src="/assets/img/lessons/cyberhygiene/03-hjemmenettet.svg" alt="Et hus med en ruter inni og en hengelås. Piggen holder en hengelås." width="800" height="450"></figure>

:::notes
Ruteren er den lille boksen med blinkende lys som gir deg wifi. Alt hjemme som er på nett, går gjennom den: mobiler, PC-er, TV-en, kanskje også kameraet, lyspærene og støvsugeren. Er ruteren dårlig sikret, kan naboer bruke nettet ditt, og i verste fall kan noen se eller endre trafikken. Denne leksjonen tar deg gjennom de viktigste innstillingene.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tjuefem minutter

<ol class="cs-goals">
<li><span><b>Bytte standardpassordene</b> på ruteren og wifi-nettet.</span></li>
<li><span><b>Sette opp et gjestenett</b> for besøk og smarte ting.</span></li>
<li><span><b>Holde ruteren oppdatert</b>, eller sjekke at leverandøren gjør det.</span></li>
</ol>

:::notes
Mange får ruteren fra internettleverandøren, og den styres da ofte gjennom en app eller «Min side». Har du kjøpt ruteren selv, har den som regel en egen app eller en nettside du åpner i nettleseren. Finn ut hvilken type du har før du starter. Det står ofte på et klistremerke under ruteren.
:::

---

<p class="cs-eyebrow">To passord</p>

## Wifi-passord og ==admin==-passord

<ul class="cs-compare">
<li class="ok"><span class="verdict">Wifi-passord</span><code>Det gjestene dine skriver inn</code><span class="why">Gir tilgang til nettet. Bør være langt, og byttes hvis mange har fått det.</span></li>
<li class="bad"><span class="verdict">Admin-passord</span><code>Det som styrer selve ruteren</code><span class="why">Gir full kontroll over innstillingene. Må aldri være standardpassordet fra fabrikken.</span></li>
</ul>

:::notes
Mange blander disse to. Wifi-passordet slipper folk inn på nettet. Admin-passordet lar noen endre alt: slå av sikkerhet, sende trafikken et annet sted eller låse deg ute. Står admin-passordet på et klistremerke under ruteren, eller er det «admin», må det byttes. Lagre begge i passordbehandleren.
:::

---

<p class="cs-eyebrow">Slik gjør du</p>

## Logg inn på ruteren

<ol class="cs-steps">
<li><span><b>Leverandørens ruter:</b> åpne leverandørens app eller «Min side» og se etter «Ruter» eller «Wifi».</span></li>
<li><span><b>Egen ruter:</b> åpne ruterens app, eller skriv adressen fra klistremerket i nettleseren, ofte 192.168.1.1 eller 192.168.0.1.</span></li>
<li><span><b>Bytt admin-passordet</b> til et langt, tilfeldig passord fra passordbehandleren.</span></li>
<li><span><b>Bytt wifi-passordet</b> hvis det fortsatt er det som sto på klistremerket, og mange har fått det.</span></li>
</ol>

:::notes
Når du bytter wifi-passordet, må alle enheter kobles til på nytt. Gjør det en dag du har tid. Velg gjerne en passordfrase, siden du må skrive den på TV-en og skriveren. Ikke ha med navnet ditt eller adressen i nettverksnavnet. Det forteller bare naboene hvilket nett som er ditt.
:::

---

<p class="cs-eyebrow">Innstillingene</p>

## Slik ser en ==trygg== ruter ut

<figure><img src="/assets/img/lessons/cyberhygiene/03-ruteroppsett.svg" alt="Ruterens oppsettside: admin-passord endret, WPA3, gjestenett på, fastvare oppdatert, WPS og fjernadministrasjon av." width="800" height="450"></figure>

:::notes
WPA3 eller WPA2 er krypteringen av wifi-nettet. Velg WPA3 hvis alle enhetene dine støtter det, ellers den blandede modusen. WPS er en knapp for enkel tilkobling som har hatt kjente svakheter, så slå den av. Fjernadministrasjon lar noen styre ruteren fra internett, og bør være av med mindre leverandøren bruker det til å hjelpe deg. Fastvare er programvaren inne i ruteren.
:::

---

<p class="cs-eyebrow">Gjestenett</p>

## Del nettet i ==to==

<figure><img src="/assets/img/lessons/cyberhygiene/03-gjestenett.svg" alt="Diagram: ruteren deler nettet i to. Hovednettet har dine egne enheter, gjestenettet har gjester og smarte ting som TV og kamera." width="800" height="450"></figure>

:::notes
Et gjestenett er et eget wifi-nett fra samme ruter. Enheter på gjestenettet kommer seg på internett, men kan ikke se PC-ene og mobilene på hovednettet. Gi gjestenettet til besøkende, og koble gjerne smart-TV, kameraer og andre smarte ting dit også. De får ofte dårligere oppdateringer enn PC-er og mobiler, så det er lurt å holde dem adskilt.
:::

---

<p class="cs-eyebrow">Slik gjør du</p>

## Sett opp gjestenett

<ol class="cs-steps">
<li><span><b>Finn «Gjestenett»</b> eller «Gjest-wifi» i ruterens app eller innstillinger, og slå det på.</span></li>
<li><span><b>Gi det et eget navn og passord.</b> Dette kan du dele fritt med besøkende.</span></li>
<li><span><b>Slå av tilgang til lokalnettet</b> hvis det er et valg. Det er ofte på som standard.</span></li>
<li><span><b>Flytt smarte ting</b> over til gjestenettet når du har tid.</span></li>
</ol>

:::notes
Noen smarte ting, som skrivere eller høyttalere du vil styre fra mobilen, fungerer dårlig hvis de ligger på et annet nett enn mobilen. Da er det greit å la dem være på hovednettet. Poenget er ikke å være perfekt, men å holde gjester og de dårligst oppdaterte tingene borte fra PC-en og mobilen din.
:::

---

<p class="cs-eyebrow">Oppdateringer</p>

## Ruteren trenger også ==oppdateringer==

<p>Rutere har sikkerhetshull som alt annet. Mange leverandører oppdaterer sine rutere automatisk, men ikke alle, og gamle rutere får ofte ingenting.</p>

<ol class="cs-steps">
<li><span><b>Leverandørens ruter:</b> spør leverandøren om den oppdateres automatisk.</span></li>
<li><span><b>Egen ruter:</b> slå på automatiske oppdateringer i appen eller innstillingene.</span></li>
<li><span><b>Mer enn fem til sju år gammel?</b> Sjekk om produsenten fortsatt lager oppdateringer. Hvis ikke, bytt den.</span></li>
</ol>

:::notes
Kriminelle skanner hele internett etter rutere med kjente hull, og tar dem over for å bruke dem i angrep mot andre. Du merker det ofte ikke. En ruter som ikke lenger får oppdateringer, kan være like ulåst som en dør uten lås. Leverandøren bytter ofte ut gamle rutere gratis hvis du spør.
:::

---

<p class="cs-eyebrow">Sant eller usant?</p>

<div class="cs-tf" data-answer="false" data-why="Usant. Å skjule nettverksnavnet hjelper nesten ingenting. Det kan fortsatt finnes med enkle verktøy, og enhetene dine roper ut navnet når de leter etter det. Et sterkt passord og WPA3 eller WPA2 er det som faktisk beskytter.">

<p class="cs-tf__claim">«Hvis du skjuler navnet på wifi-nettet, kan ingen finne det.»</p>

<div class="cs-tf__btns"><button class="cs-btn cs-btn--secondary" type="button" data-tf="true">Sant</button><button class="cs-btn cs-btn--secondary" type="button" data-tf="false">Usant</button></div>
</div>

:::notes
Det finnes mange slike råd som høres smarte ut, men som gir lite. Skjult nettverksnavn og filtrering på enhetenes maskinadresse stopper ingen som vil inn, og gjør hverdagen mer tungvint. Bruk tiden på det som virker: sterke passord, WPA3 eller WPA2, oppdateringer og gjestenett.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Ukjente enheter

<p>Du ser på lista over tilkoblede enheter i ruteren og finner en du ikke kjenner igjen, som heter «ESP-3F2A».</p>

<div class="cs-quiz" data-why="Riktig svar: B. Mange smarte ting har rare navn, så sjekk først om det er en av dine. Er du fortsatt usikker, bytt wifi-passordet. Da må alle koble seg til på nytt, og bare de som har det nye passordet kommer inn.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Kaster ruteren og kjøper en ny</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">B</span><span>Sjekker om det er en smart ting jeg har, og bytter wifi-passordet hvis jeg er usikker</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Lar den være. Det er sikkert naboen.</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Navn som «ESP», «Tuya» eller en rekke tall og bokstaver er ofte smarte stikkontakter, lyspærer eller robotstøvsugere. Prøv å slå av en og en ting og se hvilken som forsvinner fra lista. Er det faktisk naboen, har de fått passordet ditt en gang, og da er det uansett på tide å bytte det.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Bytt admin-passordet fra fabrikken, og bruk et langt wifi-passord.</li>
<li>Gi gjester og smarte ting et eget gjestenett.</li>
<li>Ruteren trenger oppdateringer. Bytt den hvis den ikke får dem lenger.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-shield.svg" alt=""><p class="cs-speech__bubble">Ruteren er ytterdøra til hele det digitale hjemmet. Lås den skikkelig.</p></div>

:::notes
Hjemme har du kontroll over nettet. Det har du ikke på kafeen, flyplassen eller hotellet. Neste leksjon handler om offentlig wifi: hva andre faktisk kan se, og når en VPN hjelper og når den ikke gjør det.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Finn ut hvordan du logger inn på ruteren din<small>Leverandørens app, eller adressen på klistremerket.</small>
- Bytt admin-passordet og lagre det i passordbehandleren<small>Aldri standardpassordet fra fabrikken.</small>
- Slå på gjestenett og gi det til besøkende<small>Flytt smarte ting dit når du har tid.</small>
- Sjekk at ruteren oppdateres<small>Spør leverandøren, eller slå på automatiske oppdateringer.</small>

:::notes
Sjekklisten er det viktigste i leksjonen: kunnskap hjelper først når du bruker den. Bor du sammen med noen, gjør det gjerne sammen, så alle vet hvor passordene ligger. Avkrysningene lagres bare på denne enheten, så du kan komme tilbake og fortsette der du slapp.
:::
