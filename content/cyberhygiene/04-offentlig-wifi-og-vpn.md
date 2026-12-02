---
title: "Offentlig wifi og VPN"
minutes: 15
status: review
goals:
  - "Forklare hva andre kan se på et åpent nett"
  - "Vite når en VPN hjelper, og når den ikke gjør det"
  - "Bruke mobildata i stedet når det gjelder"
---

<p class="cs-eyebrow">Cyberhygiene · leksjon 4 · ca. 15 min</p>

## Offentlig wifi og ==VPN==

Gratis wifi på kafeen, flyplassen og hotellet. Er det farlig? Mindre enn før, men det finnes noen feller.

![Piggen er mistenksom](/assets/img/piggen/piggen-suspicious.svg)

:::notes
Du har kanskje hørt at du aldri må bruke offentlig wifi, og at du trenger en VPN. Sannheten er mer nyansert. Nesten alle nettsider er i dag kryptert, og det har gjort offentlig wifi mye tryggere enn for ti år siden. Men det finnes fortsatt noen feller, og de handler mer om å bli lurt enn om avansert hacking.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om femten minutter

<ol class="cs-goals">
<li><span><b>Forklare hva andre kan se</b> når du bruker et åpent nett.</span></li>
<li><span><b>Vite når en VPN hjelper</b>, og når den ikke gjør det.</span></li>
<li><span><b>Velge mobildata</b> når det gjelder noe viktig.</span></li>
</ol>

:::notes
VPN står for virtuelt privat nettverk. Det er en tjeneste som sender all trafikken din gjennom en kryptert tunnel til et annet sted, før den går videre ut på internett. Mange reklamerer kraftig for VPN. I denne leksjonen ser vi på hva den faktisk gjør.
:::

---

<p class="cs-eyebrow">Hva ser de?</p>

## Det eieren av nettet ==kan== se

<figure><img src="/assets/img/lessons/cyberhygiene/04-hva-ser-de.svg" alt="Diagram: hva eieren av et offentlig wifi-nett kan se. Med HTTPS ser de nettstedene, men ikke innholdet. Med VPN ser de bare at du bruker VPN. En falsk innloggingsside kan få det du skriver." width="800" height="450"></figure>

:::notes
Med HTTPS, som nesten alle nettsider bruker i dag, kan eieren av nettet se hvilke nettsteder du besøker, men ikke hva du gjør der. Passord, meldinger og kortnumre er kryptert. Med VPN ser eieren av nettet bare at du bruker en VPN. Men da ser VPN-selskapet det kafeen ellers ville sett, så du flytter tilliten, du fjerner den ikke.
:::

---

<p class="cs-eyebrow">Fellen</p>

## Den falske ==tvillingen==

<figure><img src="/assets/img/lessons/cyberhygiene/04-falsk-tvilling.svg" alt="Diagram: en falsk ruter sender ut samme navn som kafeens ekte nett, og mobilen kobler seg til den falske fordi signalet er sterkest." width="800" height="450"></figure>

:::notes
Hvem som helst kan sette opp et wifi-nett med samme navn som kafeens. Kobler du deg til det, går all trafikken gjennom svindlerens utstyr. HTTPS beskytter fortsatt innholdet, men svindleren kan vise deg en falsk side som ber deg logge inn med e-post og passord «for å få gratis wifi». Det er den vanligste fellen.
:::

---

<p class="cs-eyebrow">Velg riktig nett</p>

## Hvilket av disse er ==ekte==?

<figure><img src="/assets/img/lessons/cyberhygiene/04-hvilket-nett.svg" alt="Wifi-listen på en mobil på en kafé. To åpne nettverk med nesten samme navn kan være falske. Piggen er mistenksom." width="800" height="450"></figure>

:::notes
Du kan ikke se på navnet om et nett er ekte. Spør betjeningen hva nettet heter og om det har passord, og se etter et skilt. Er det flere nett med nesten samme navn, er det et faresignal. Mobilen husker nett du har brukt før og kobler seg til automatisk, så slå av «Koble til automatisk» for offentlige nett.
:::

---

<blockquote class="cs-statement"><p>Skriv aldri <span class="cs-mark">passord</span> for å få wifi.</p><cite>Piggens regel nr. 11</cite></blockquote>

:::notes
Mange offentlige nett har en side du må godta før du kommer på nett. Den kan be om e-postadresse eller romnummer, og det er greit. Men ber den deg logge inn med passordet til e-posten, Facebook eller Google, skal du lukke den. Ingen ekte kafé trenger passordet ditt for å gi deg internett.
:::

---

<p class="cs-eyebrow">Slik gjør du</p>

## Trygg på reise og kafé

<ol class="cs-steps">
<li><span><b>Bruk mobildata eller del nett fra mobilen</b> når det gjelder nettbank, jobb eller viktige ting.</span></li>
<li><span><b>Sjekk navnet</b> på nettet med betjeningen eller et skilt.</span></li>
<li><span><b>Slå av automatisk tilkobling</b> til offentlige nett.</span></li>
<li><span><b>Hold enhetene oppdatert</b>, slik du lærte i Grunnleggende.</span></li>
</ol>

:::notes
Med EUs regler for roaming kan du bruke mobildata i hele EU og EØS til samme pris som hjemme, innenfor rimelig bruk. Det gjør det enklere å la være å bruke hotellets nett. Deling av nett fra mobilen, også kalt hotspot, gir PC-en din en trygg forbindelse uten å stole på et fremmed nett.
:::

---

<p class="cs-eyebrow">VPN</p>

## Når hjelper en VPN?

<ul class="cs-compare">
<li class="ok"><span class="verdict">✓ Hjelper</span><code>Du må bruke et nett du ikke stoler på</code><span class="why">Hotell, flyplass eller kafé, der du ikke kan bruke mobildata.</span></li>
<li class="ok"><span class="verdict">✓ Hjelper</span><code>Jobben krever det</code><span class="why">Mange arbeidsplasser bruker VPN for å slippe deg inn på interne systemer.</span></li>
<li class="bad"><span class="verdict">× Hjelper ikke</span><code>Mot phishing og svindel</code><span class="why">En falsk nettside er like falsk gjennom en VPN.</span></li>
<li class="bad"><span class="verdict">× Hjelper ikke</span><code>Gratis VPN med reklame</code><span class="why">Den kan selge det den ser. Da er du dårligere beskyttet enn uten.</span></li>
</ul>

:::notes
Velger du en VPN, velg en betalt tjeneste fra et selskap med godt rykte, som er tydelige på at de ikke lagrer hva du gjør. Husk at VPN-selskapet ser like mye som kafeen ville sett. For de fleste vanlige folk er mobildata og HTTPS like bra, og gratis. En VPN gjør deg heller ikke anonym på nettet.
:::

---

<p class="cs-eyebrow">Sant eller usant?</p>

<div class="cs-tf" data-answer="false" data-why="Usant. En VPN krypterer trafikken mellom deg og VPN-selskapet, men den stopper ikke falske nettsider, skadevare eller svindel. Det beskytter de andre vanene i kurset deg mot.">

<p class="cs-tf__claim">«Med VPN er du trygg mot hackere på nettet.»</p>

<div class="cs-tf__btns"><button class="cs-btn cs-btn--secondary" type="button" data-tf="true">Sant</button><button class="cs-btn cs-btn--secondary" type="button" data-tf="false">Usant</button></div>
</div>

:::notes
VPN-reklame lover ofte mer enn den kan holde. De fleste angrep mot vanlige folk skjer gjennom phishing, gjenbrukte passord og svindel på telefon. Mot det hjelper en VPN ingenting. Passordbehandler, totrinnsbekreftelse og sunn skepsis gjør mye mer.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Med HTTPS ser andre hvilke nettsteder du besøker, men ikke hva du gjør der.</li>
<li>Den største fellen er falske nett og sider som ber om passord.</li>
<li>Bruk mobildata for viktige ting. En VPN er et tillegg, ikke et skjold.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-wink.svg" alt=""><p class="cs-speech__bubble">Mobildata er din egen private wifi i lomma. Bruk den.</p></div>

:::notes
Neste leksjon handler om sosiale medier, og om alt vi deler uten å tenke over det. Svindlere bruker det du legger ut for å lage troverdige historier, og for å vite når du er borte hjemmefra.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Slå av automatisk tilkobling til offentlige nett<small>I wifi-innstillingene på mobilen.</small>
- Glem gamle nett du ikke bruker lenger<small>Hotell, flyplasser og kafeer.</small>
- Lær hvordan du deler nett fra mobilen<small>Søk etter «Personlig hotspot» eller «Wifi-sone».</small>
- Sjekk om abonnementet ditt har nok data til reise<small>Da slipper du hotellets nett.</small>

:::notes
Sjekklisten er det viktigste i leksjonen: kunnskap hjelper først når du bruker den. Lista over lagrede nett på mobilen kan være lang. Slett alle offentlige nett, så kobler du deg bare til dem når du selv velger det. Avkrysningene lagres bare på denne enheten, så du kan fortsette senere.
:::
