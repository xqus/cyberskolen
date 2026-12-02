---
title: "Passkeys: livet etter passord"
minutes: 20
status: review
goals:
  - "Forklare hva en passkey er og hvorfor den ikke kan phishes"
  - "Ta i bruk passkeys der det er mulig"
  - "Holde passkeys trygge på tvers av enheter"
---

<p class="cs-eyebrow">Viderekommen · leksjon 5 · ca. 20 min</p>

## Livet etter ==passord==

En passnøkkel, eller passkey på engelsk, lar deg logge inn med fingeren eller ansiktet. Og den kan ikke stjeles på en falsk side.

<figure><img src="/assets/img/lessons/viderekommen/05-ingen-passord-a-stjele.svg" alt="Et fingeravtrykk som lyser. Med passnøkkel finnes det ikke noe passord å stjele. Piggen jubler." width="480" height="480"></figure>

:::notes
Passord har to store svakheter: folk gjenbruker dem, og folk kan lures til å skrive dem inn på falske sider. Passnøkler løser begge deler. Google, Apple og Microsoft har gått sammen om standarden, og stadig flere tjenester støtter den. I Grunnleggende så du at passnøkkel er den sterkeste formen for totrinn. Nå skal du forstå hvorfor.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tjue minutter

<ol class="cs-goals">
<li><span><b>Forklare hva en passnøkkel er</b>, og hvorfor den ikke kan phishes.</span></li>
<li><span><b>Ta i bruk passnøkler</b> der det er mulig.</span></li>
<li><span><b>Holde dem trygge</b> på mobil, PC og nettbrett.</span></li>
</ol>

:::notes
Du trenger ikke forstå matematikken bak. Det holder å vite at passnøkkelen består av to deler, og at den hemmelige delen aldri forlater enheten din.
:::

---

<p class="cs-eyebrow">Slik virker den</p>

## Et ==nøkkelpar==

<ol class="cs-steps">
<li><span><b>Når du lager en passnøkkel,</b> lager enheten din to nøkler som hører sammen.</span></li>
<li><span><b>Den offentlige nøkkelen</b> får nettstedet. Den er ikke hemmelig.</span></li>
<li><span><b>Den private nøkkelen</b> blir på enheten din, låst med fingeren, ansiktet eller PIN-koden.</span></li>
<li><span><b>Når du logger inn,</b> beviser enheten at den har den private nøkkelen, uten å sende den.</span></li>
</ol>

:::notes
Tenk på det som en hengelås og en nøkkel. Nettstedet får hengelåsen, og du beholder nøkkelen. Hvis nettstedet blir hacket, får tyvene bare hengelåser, som ikke kan brukes til å logge inn. Det er stor forskjell fra passord, der en lekkasje kan gi tyvene alt de trenger.
:::

---

<p class="cs-eyebrow">Derfor kan den ikke phishes</p>

## Den passer bare ==ett sted==

<figure><img src="/assets/img/lessons/viderekommen/05-passer-bare-ett-sted.svg" alt="En passnøkkel er laget for minbank.no. Den logger inn der, men på den falske siden minbank-login.example passer den ikke." width="480" height="480"></figure>

:::notes
Hver passnøkkel er knyttet til nettadressen den ble laget for. Nettleseren sjekker adressen selv, og du kan ikke overstyre den. Om en falsk side ser helt lik ut som banken, får den ingenting, fordi adressen er en annen. Med passord er det du som må oppdage at siden er falsk. Med passnøkkel gjør nettleseren det for deg.
:::

---

<blockquote class="cs-statement"><p>Det du ikke <span class="cs-mark">vet</span>, kan ingen lure ut av deg.</p><cite>Piggens regel</cite></blockquote>

:::notes
Du kan ikke fortelle en svindler passnøkkelen din på telefon, selv om du ville. Den er ikke et ord eller en kode. Det er hovedgrunnen til at passnøkler er så mye tryggere enn passord og SMS-koder.
:::

---

<p class="cs-eyebrow">I praksis</p>

## Slik ==logger du inn==

<figure><img src="/assets/img/lessons/viderekommen/05-logg-inn-med-passnokkel.svg" alt="Mobilen spør om du vil logge inn på minbank.no med passnøkkel. Du bekrefter med fingeren og trykker Fortsett." width="480" height="480"></figure>

:::notes
Du skriver inn e-postadressen eller trykker «Logg inn med passnøkkel». Mobilen eller PC-en spør om du vil bruke passnøkkelen, og du bekrefter med fingeren, ansiktet eller PIN-koden din. Fingeravtrykket sendes aldri til nettstedet. Det brukes bare til å låse opp nøkkelen på din egen enhet.
:::

---

<p class="cs-eyebrow">Kom i gang</p>

## Lag din første passnøkkel

<ol class="cs-steps">
<li><span><b>Start med e-posten.</b> Google, Microsoft og Apple har det under kontoens sikkerhetsinnstillinger.</span></li>
<li><span><b>Se etter «Passnøkler» eller «Passkeys»</b> under sikkerhet eller innlogging.</span></li>
<li><span><b>Velg hvor den lagres:</b> mobilen, PC-en eller passordbehandleren din.</span></li>
<li><span><b>Behold en reserve,</b> som reservekoder eller en passnøkkel på en annen enhet.</span></li>
</ol>

:::notes
Andre tjenester som støtter passnøkler, er blant annet PayPal, Amazon, GitHub og flere sosiale medier, og listen vokser. Du kan beholde passordet i tillegg i begynnelsen. Når du har brukt passnøkkelen en stund og stoler på den, kan noen tjenester la deg fjerne passordet helt.
:::

---

<p class="cs-eyebrow">Hvor lagres de?</p>

## Mist mobilen, men ==ikke== kontoene

<ul class="cs-compare">
<li class="ok"><span class="verdict">✓ Synk</span><code>iCloud-nøkkelring, Google Passordbehandling eller en passordbehandler</code><span class="why">Følger med til ny mobil og andre enheter.</span></li>
<li class="ok"><span class="verdict">✓ Fysisk</span><code>En sikkerhetsnøkkel på nøkkelringen</code><span class="why">For de viktigste kontoene. Ha to, i tilfelle du mister én.</span></li>
<li class="bad"><span class="verdict">! Risiko</span><code>Bare på én enhet, uten reserve</code><span class="why">Mister du enheten, må du gjennom gjenoppretting.</span></li>
</ul>

:::notes
De fleste passnøkler i dag synkroniseres kryptert mellom enhetene dine. Det betyr at kontoen som synkroniserer dem, for eksempel Apple-ID-en eller Google-kontoen, blir ekstra viktig. Den må ha et sterkt passord og totrinn. En passordbehandler som 1Password eller Bitwarden kan også lagre passnøkler og virker på tvers av Apple, Android og Windows.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## En e-post fra «banken»

<p>Du har passnøkkel i nettbanken. En e-post ber deg logge inn på en side som ser helt ekte ut. Mobilen sier at det ikke finnes noen passnøkkel for denne siden.</p>

<div class="cs-quiz" data-why="Riktig svar: B. Når passnøkkelen ikke dukker opp, er det et sterkt tegn på at du er på feil side. Det er akkurat slik passnøkkelen beskytter deg.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Logger inn med passordet i stedet</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">B</span><span>Lukker siden. Den er nok falsk</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Lager en ny passnøkkel på siden</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
A er fellen: har du fortsatt et passord på kontoen, kan svindleren be deg bruke det i stedet. Derfor er det lurt å fjerne passordet der tjenesten tillater det. C hjelper ikke svindleren med å komme inn, men gir dem kanskje opplysninger. Gå alltid til banken via din egen app eller ditt eget bokmerke.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>En passnøkkel er et nøkkelpar. Den hemmelige delen forlater aldri enheten.</li>
<li>Den virker bare på den ekte nettadressen, så den kan ikke phishes.</li>
<li>Start med e-posten, og sørg for en reserve.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-key.svg" alt=""><p class="cs-speech__bubble">Én berøring, og ingen passord å glemme. Endelig!</p></div>

:::notes
Neste leksjon handler om kryptering, teknologien som gjør passnøkler, HTTPS og sikre meldingsapper mulig.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Lag en passnøkkel på e-postkontoen din<small>Under sikkerhet eller innlogging.</small>
- Sjekk at du har en reserve<small>Reservekoder eller en passnøkkel på en annen enhet.</small>
- Sjekk at kontoen som synkroniserer passnøklene, har totrinn<small>Apple-ID, Google-konto eller passordbehandler.</small>

:::notes
Når du har én passnøkkel som virker, går de neste raskt. Se etter tilbudet neste gang du logger inn på en tjeneste.
:::

