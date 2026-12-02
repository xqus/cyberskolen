---
title: "Stuxnet: viruset som ødela sentrifuger"
minutes: 20
status: review
goals:
  - "Fortelle hvordan Stuxnet kom inn i et anlegg uten internett"
  - "Forklare hvordan skadevare kan gjøre fysisk skade"
  - "Kjenne igjen grepene fra Stuxnet i dagens angrep"
---

<p class="cs-eyebrow">Hackerteknikker · leksjon 9 · ca. 20 min</p>

## Kode som ødela ==maskiner==

I 2010 ble det oppdaget et dataprogram som hadde ødelagt urananrikning i Iran. Verden ble aldri den samme.

<figure><img src="/assets/img/lessons/hackerteknikker/09-minnepinne.svg" alt="En datamaskin uten internett får skadevare fra en minnepinne. Piggen er overrasket." width="480" height="480"></figure>

:::notes
Stuxnet regnes som det første kjente digitale våpenet. Det var laget for å sabotere sentrifugene i atomanlegget i Natanz i Iran. Ingen land har offisielt tatt på seg ansvaret, men journalister og forskere har knyttet det til USA og Israel. For oss er det interessante hvordan det ble gjort, fordi grepene brukes fortsatt.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tjue minutter

<ol class="cs-goals">
<li><span><b>Fortelle hvordan</b> Stuxnet kom inn i et anlegg uten internett.</span></li>
<li><span><b>Forklare hvordan</b> skadevare kan gjøre fysisk skade.</span></li>
<li><span><b>Kjenne igjen grepene</b> fra Stuxnet i dagens angrep.</span></li>
</ol>

:::notes
Denne leksjonen er en fortelling mer enn en oppskrift. Den samler mye av det du har lært i kurset: angrepskjeden, skadevare, sårbarheter og det menneskelige leddet.
:::

---

<p class="cs-eyebrow">Utfordringen</p>

## Et anlegg ==uten== internett

<p>Datamaskinene i Natanz var ikke koblet til internett. Det kalles et «luftgap». Så hvordan kommer man inn?</p>

:::notes
Svaret var det samme som så ofte: gjennom mennesker. Stuxnet spredte seg via minnepinner. Det er sannsynlig at det først ble sluppet løs hos underleverandører som jobbet med anlegget, og så ble båret inn av folk som ikke visste om det. Et luftgap er bare så tett som rutinene for hva som får komme inn.
:::

---

<p class="cs-eyebrow">Angrepet</p>

## Steg for ==steg==

<figure><img src="/assets/img/lessons/hackerteknikker/09-angrepet.svg" alt="Slik gikk Stuxnet-angrepet: inn via minnepinne, spredte seg i nettverket, fant styringssystemet for sentrifugene, og ødela dem mens alt så normalt ut." width="480" height="480"></figure>

:::notes
Stuxnet brukte fire ukjente sårbarheter i Windows, såkalte nulldagssårbarheter, og var signert med stjålne digitale sertifikater, slik at det så ut som ekte programvare. Det spredte seg i nettverket til det fant datamaskinene som styrte sentrifugene, med et bestemt styringssystem fra Siemens. På alle andre maskiner gjorde det nesten ingenting. Det var skreddersydd for ett mål.
:::

---

<p class="cs-eyebrow">Sabotasjen</p>

## Skjermen ==løy==

<figure><img src="/assets/img/lessons/hackerteknikker/09-sentrifugene.svg" alt="Stuxnet viste normale verdier, 1 064 Hz, på operatørenes skjerm, mens sentrifugene egentlig ble kjørt opp til 1 410 Hz og så nesten stoppet." width="480" height="480"></figure>

:::notes
Sentrifugene skulle gå på en jevn hastighet. Stuxnet endret den med jevne mellomrom: først opp til 1 410 Hz, så ned nesten til stillstand. Det slet på maskinene til de gikk i stykker. Samtidig viste skjermene til operatørene opptak av normale verdier. Ingeniørene byttet ødelagte sentrifuger i lang tid uten å forstå hvorfor de feilet. Anslagene er at rundt tusen sentrifuger ble ødelagt.
:::

---

<blockquote class="cs-statement"><p>Den farligste skadevaren er den du <span class="cs-mark">ikke ser</span>.</p><cite>Piggens regel</cite></blockquote>

:::notes
Stuxnet var designet for å gjemme seg. Det er en lekse for alle forsvarere: du kan ikke bare stole på det systemet forteller deg. Derfor er uavhengige logger og kontroller, som du lærte om i Avansert, så viktige.
:::

---

<p class="cs-eyebrow">Arven</p>

## Grepene ==lever== videre

<ul class="cs-compare">
<li class="bad"><span class="verdict">Minnepinne</span><code>Ukjente minnepinner kobles fortsatt til</code><span class="why">Forsøk har vist at mange plugger inn pinner de finner.</span></li>
<li class="bad"><span class="verdict">Leverandør</span><code>Angrep via underleverandører</code><span class="why">Den svakeste i kjeden blir inngangen.</span></li>
<li class="bad"><span class="verdict">Signatur</span><code>Stjålne sertifikater gjør skadevare «ekte»</code><span class="why">Brukes fortsatt i store angrep.</span></li>
<li class="bad"><span class="verdict">Fysisk</span><code>Angrep mot strøm, vann og industri</code><span class="why">For eksempel mot strømnettet i Ukraina i 2015 og 2016.</span></li>
</ul>

:::notes
Etter Stuxnet har kritisk infrastruktur blitt et vanlig mål. Norge har også vært rammet av angrep mot industri, som løsepengeangrepet mot Norsk Hydro i 2019. Myndigheter og bedrifter jobber hardt med å skille styringssystemer fra resten av nettet, og med å kontrollere hva som kobles til.
:::

---

<p class="cs-eyebrow">For deg</p>

## Hva lærer ==du== av det?

<ol class="cs-steps">
<li><span><b>Ikke koble til ukjente minnepinner</b>, heller ikke de du finner på parkeringsplassen.</span></li>
<li><span><b>Følg reglene på jobben</b> for hva som kan kobles til maskinene.</span></li>
<li><span><b>Oppdateringer</b> stenger hullene når de blir kjent.</span></li>
</ol>

:::notes
Du blir neppe målet for en statlig operasjon. Men den samme minnepinnetrikset brukes av vanlige kriminelle, og det virker fordi vi er nysgjerrige. En minnepinne du finner, hører hjemme hos hittegods eller IT-avdelingen, ikke i PC-en din.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## En minnepinne på parkeringsplassen

<p>Du finner en minnepinne merket «Lønninger 2026» utenfor jobben.</p>

<div class="cs-quiz" data-why="Riktig svar: C. Lever den til IT eller sikkerhetsansvarlig uten å koble den til. Fristende etiketter er et kjent triks.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Kobler den til jobb-PC-en for å finne eieren</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>Tar den med hjem og sjekker den der</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">C</span><span>Leverer den til IT uten å koble den til</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
B flytter bare problemet hjem. En minnepinne kan også være utstyr som later som det er et tastatur og skriver kommandoer på sekunder. Etiketter som «Lønninger» eller «Private bilder» er valgt fordi de er fristende.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Stuxnet kom inn i et anlegg uten internett via minnepinner.</li>
<li>Det ødela sentrifuger mens skjermene viste at alt var normalt.</li>
<li>Minnepinner, leverandører og stjålne sertifikater brukes fortsatt.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-cheer.svg" alt=""><p class="cs-speech__bubble">Du har fullført Hackerteknikker! Bruk kreftene til det gode.</p></div>

:::notes
Gratulerer, du har fullført Hackerteknikker. Du har sett angrepene fra innsiden, fra rekognosering til sabotasje. Vil du øve videre, er workshopen «Din første CTF» et naturlig neste steg.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Bestem deg: ukjente minnepinner kobles aldri til<small>Heller ikke de du finner.</small>
- Finn ut hvem som tar imot funnet utstyr på jobben<small>IT eller sikkerhetsansvarlig.</small>
- Slå av autokjøring for flyttbare enheter<small>I Windows under Innstillinger, Bluetooth og enheter, Autokjør.</small>

:::notes
Vil du lese mer, er boka «Countdown to Zero Day» av Kim Zetter den grundigste fortellingen om Stuxnet.
:::

