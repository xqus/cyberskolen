---
title: 'Runde 3: Lenker og avsendere'
minutes: 10
status: review
goals:
- Lese en lenke og en avsenderadresse riktig
---

<p class="cs-eyebrow">Phishing-jakt · steg 4 av 5 · ca. 10 min</p>

## Runde 3: ==Lenkene==

Nesten all phishing ender i en lenke. Kan du lese den, kan du ikke bli lurt av den. Nå øver du.

![Piggen peker opp](/assets/img/piggen/piggen-point-up.svg)

:::notes
En lenke består av en adresse, og den viktigste delen er domenet: navnet rett foran den første enkle skråstreken. Alt annet kan svindleren skrive hva hen vil i. Øvelsen i denne runden er å finne domenet raskt.
:::

---

<p class="cs-eyebrow">Slik leser du en lenke</p>

## Domenet står ==foran første /==

Alt foran domenet og alt etter skråstreken kan svindleren velge fritt.

<figure><img src="/assets/img/lessons/phishing-jakt/04-domenet.svg" alt="Lenken logg-inn.fjordbank-kunde.example/side. Domenet, delen rett foran første skråstrek, er fjordbank-kunde.example. Det er ikke banken." width="480" height="480"></figure>

:::notes
I adressen logg-inn.fjordbank-kunde.example/side er domenet fjordbank-kunde.example. Ordet «fjordbank» står der, men det er bare en del av et helt annet domene. Svindlere bruker bindestreker, ekstra ord foran og ord etter skråstreken for å få falske adresser til å se ekte ut.
:::

---

<p class="cs-eyebrow">Ekte eller falsk?</p>

## Tre lenker til ==banken==

<ul class="cs-compare">
<li class="ok"><span class="verdict">✓ Ekte</span><code>https://www.<b>fjordbanken.example</b>/logg-inn</code><span class="why">Domenet er fjordbanken.example.</span></li>
<li class="bad"><span class="verdict">× Falsk</span><code>https://fjordbanken.example.<b>sikker-login.example</b>/</code><span class="why">Fjordbanken står først, men domenet er sikker-login.example.</span></li>
<li class="bad"><span class="verdict">× Falsk</span><code>https://<b>fjordbanken-kunde.example</b>/logg-inn</code><span class="why">Bindestrek og «kunde»: et helt annet domene.</span></li>
</ul>

:::notes
Legg merke til at alle tre inneholder «fjordbanken». Det er hele trikset. Bare den første har fjordbanken.example som domene. Les fra første skråstrek og bakover til du har domenet, så faller resten på plass.
:::

---

<p class="cs-eyebrow">Ekte eller falsk?</p>

## Tre avsendere fra ==Microsoft==

<ul class="cs-compare">
<li class="bad"><span class="verdict">× Falsk</span><code>Microsoft &lt;no-reply@<b>rnicrosoft.example</b>&gt;</code><span class="why">r og n ved siden av hverandre ser ut som m.</span></li>
<li class="ok"><span class="verdict">✓ Ekte</span><code>Microsoft &lt;account-security@<b>microsoft.example</b>&gt;</code><span class="why">Domenet etter @ er microsoft.example.</span></li>
<li class="bad"><span class="verdict">× Falsk</span><code>Microsoft Support &lt;<b>ms.konto@epost.example</b>&gt;</code><span class="why">En vanlig e-posttjeneste, ikke Microsoft.</span></li>
</ul>

:::notes
Avsenderadressen leses på samme måte som en lenke: det som står etter krøllalfa, er domenet. Navnet foran adressen, «Microsoft», kan hvem som helst skrive. På mobilen må du ofte trykke på navnet for å se selve adressen.
:::

---

<p class="cs-eyebrow">Slik gjør du</p>

## Se hvor lenken går, ==uten å trykke==

<ol class="cs-steps">
<li><span><b>Mobil:</b> trykk og hold på lenken til adressen vises. Ikke slipp med en gang.</span></li>
<li><span><b>PC:</b> hold musepekeren over lenken og se nederst i hjørnet av vinduet.</span></li>
<li><span><b>Les domenet:</b> er det ikke det du forventet, lukk meldingen.</span></li>
</ol>

:::notes
Bruk dette hver gang en melding vil at du skal klikke, også når den kommer fra noen du kjenner. Kontoer blir overtatt, og svindlere sender da meldinger fra ekte venner. Korte lenker, som starter med for eksempel bit.ly, skjuler hvor de går. Dem kan du ikke stole på i meldinger som haster.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Hvor går den?

<p>Du holder over knappen «Se fakturaen» i en e-post fra strømselskapet. Nederst i vinduet står: https://strom-faktura.example.kundeweb.example/f/8812</p>

<div class="cs-quiz" data-why="Riktig svar: B. Domenet er det som står rett foran første skråstrek: kundeweb.example. Alt foran er bare et underdomene som svindleren har valgt.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>strom-faktura.example</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">B</span><span>kundeweb.example</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Strømselskapet</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Lange adresser med mange punktum er lagd for å forvirre. Ta det rolig og les bakfra fra første skråstrek: f, så kundeweb.example. Det er domenet. Er du i tvil, gå til strømselskapets app eller nettside selv.
:::

---

## Sjekkliste

Kryss av etter hvert som du gjør dem. Vi husker det på denne enheten.

- Jeg finner domenet i en lenke<small>Rett foran første skråstrek.</small>
- Jeg sjekker avsenderens domene etter @<small>Ikke bare navnet.</small>
- Jeg holder over lenker før jeg trykker<small>Trykk og hold på mobilen.</small>

:::notes
Siste steg: hva gjør du med det du har lært, og hva gjør du når svindelen faktisk kommer?
:::
