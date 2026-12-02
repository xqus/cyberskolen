---
title: "Logger og spor: oppdag inntrengere"
minutes: 30
status: review
goals:
  - "Finne innloggingshistorikk i dine viktigste kontoer"
  - "Lese enkle systemlogger"
  - "Sette opp varsler på mistenkelig aktivitet"
---

<p class="cs-eyebrow">Avansert · leksjon 5 · ca. 30 min</p>

## Alle etterlater ==spor==

Ingen lås er perfekt. Derfor er det like viktig å oppdage et innbrudd som å hindre det.

<figure><img src="/assets/img/lessons/avansert/05-spor.svg" alt="Rosa fotspor leder bort til en bærbar PC. Alle etterlater spor. Piggen etterforsker." width="480" height="480"></figure>

:::notes
I bedrifter går det ofte uker eller måneder fra en angriper kommer inn til noen oppdager det. Jo lenger de får være i fred, jo mer skade gjør de. Hjemme er det ikke annerledes. Mange merker først at e-posten er overtatt når vennene får rare meldinger. Med noen få varsler og en vane med å sjekke historikken kan du oppdage det mye tidligere.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tretti minutter

<ol class="cs-goals">
<li><span><b>Finne innloggingshistorikken</b> i dine viktigste kontoer.</span></li>
<li><span><b>Lese enkle systemlogger</b> på PC-en.</span></li>
<li><span><b>Sette opp varsler</b> på mistenkelig aktivitet.</span></li>
</ol>

:::notes
En logg er en dagbok som systemet skriver selv. Den forteller hva som skjedde, når og ofte hvem eller hvor fra. Du trenger ikke lese logger hver dag. Det viktige er at du vet hvor de er når du lurer på om noe er galt.
:::

---

<p class="cs-eyebrow">Kontoene først</p>

## Hvor har ==du== logget inn?

<figure><img src="/assets/img/lessons/avansert/05-innloggingshistorikk.svg" alt="Innloggingshistorikken i en e-postkonto: Oslo på iPhone nå, Oslo på Windows i går, og et ukjent land på Linux klokka 03:12. Knappen sier «Det var ikke meg»." width="480" height="480"></figure>

:::notes
Google har dette under «Sikkerhet», «Nylig sikkerhetsaktivitet» og «Enhetene dine». Microsoft har «Logg på-aktivitet» under kontoens sikkerhet. Apple viser enhetene under Apple-ID-en. Facebook og Instagram har «Hvor du er logget inn» under Kontosenter. Plasseringen er omtrentlig, ofte basert på internettleverandøren, så Bergen kan stå som Oslo. Det du ser etter, er enheter og land du ikke kjenner igjen, og innlogginger på rare tidspunkt.
:::

---

<p class="cs-eyebrow">Hva er normalt?</p>

## Mistenkelig eller ==ufarlig==?

<ul class="cs-compare">
<li class="ok"><span class="verdict">✓ Ufarlig</span><code>Feil by i Norge</code><span class="why">Plassering etter IP-adresse er ofte unøyaktig.</span></li>
<li class="ok"><span class="verdict">✓ Ufarlig</span><code>Utlandet mens du er på ferie eller bruker VPN</code><span class="why">VPN gjør at du ser ut til å være et annet sted.</span></li>
<li class="bad"><span class="verdict">! Sjekk</span><code>Ukjent enhet eller nettleser</code><span class="why">Særlig hvis du ikke har kjøpt noe nytt.</span></li>
<li class="bad"><span class="verdict">! Handle</span><code>Ukjent land midt på natta, eller mange mislykkede forsøk</code><span class="why">Bytt passord og logg ut alle andre.</span></li>
</ul>

:::notes
Lær deg hvordan din normale historikk ser ut. Det er grunnlaget for å se avvik, akkurat som en analytiker i et sikkerhetsteam. Mange mislykkede innloggingsforsøk betyr at noen prøver, men ikke at de er inne. Har du sterkt passord og totrinn, er det ikke farlig, men det er et tegn på at e-postadressen din er i omløp.
:::

---

<p class="cs-eyebrow">PC-en</p>

## Windows sin ==dagbok==

<figure><img src="/assets/img/lessons/avansert/05-hendelseslogg.svg" alt="Windows sin hendelseslogg: fire mislykkede pålogginger med ID 4625 klokka 03:12, så en vellykket pålogging med ID 4624 klokka 03:14." width="480" height="480"></figure>

:::notes
Åpne Hendelsesliste, eller Event Viewer, ved å søke etter det i startmenyen. Gå til Windows-logger og Sikkerhet. Hendelse 4624 betyr vellykket pålogging, og 4625 betyr mislykket. Mange 4625 etterfulgt av en 4624, særlig på et tidspunkt du ikke var ved maskinen, er et klassisk tegn på at noen har gjettet seg inn. Bruk «Filtrer gjeldende logg» og skriv inn hendelses-ID-ene for å slippe å bla.
:::

---

<p class="cs-eyebrow">Mac og Linux</p>

## Loggene ==andre steder==

<ol class="cs-steps">
<li><span><b>Mac:</b> appen Konsoll viser loggene. Under Rapporter ligger krasj og feilmeldinger.</span></li>
<li><span><b>Mac i Terminal:</b> <code>last</code> viser hvem som har logget inn og når.</span></li>
<li><span><b>Linux:</b> <code>last</code> og <code>journalctl</code>, eller filen <code>/var/log/auth.log</code> på mange systemer.</span></li>
</ol>

:::notes
Systemlogger er laget for feilsøking, så de inneholder mye støy. Ikke bli redd av feilmeldinger. Det er normalt at det står hundrevis av dem. Se etter innlogginger, nye brukere og programmer som starter når du ikke bruker maskinen. Kommandoen last finnes på både Mac og Linux, og gir en kort liste som er lett å lese.
:::

---

<blockquote class="cs-statement"><p>Du ser ikke det du ikke <span class="cs-mark">ser etter</span>. La varslene se for deg.</p><cite>Piggens regel</cite></blockquote>

:::notes
Ingen orker å sjekke logger hver dag. Heldigvis kan de fleste tjenester varsle deg når noe uvanlig skjer. Da trenger du bare å reagere når varselet kommer.
:::

---

<p class="cs-eyebrow">Varsler</p>

## Slå på ==alarmene==

<ol class="cs-steps">
<li><span><b>Varsel om ny innlogging</b> på e-post, Apple-ID, Google og Microsoft.</span></li>
<li><span><b>Varsel om endret passord og gjenopprettingsinfo.</b> Ofte på som standard, men sjekk.</span></li>
<li><span><b>Varsel i nettbanken</b> for kortbruk, store beløp og nye mottakere.</span></li>
<li><span><b>Lekkasjevarsel</b> fra Have I Been Pwned eller passordbehandleren.</span></li>
</ol>

:::notes
Varslene i nettbanken er undervurdert. Får du en push-melding hver gang kortet brukes, oppdager du misbruk samme dag i stedet for når fakturaen kommer. Sjekk også at varslene går til en e-post eller telefon som angriperen ikke kan endre uten at du merker det. Det er derfor det er så viktig å få varsel når gjenopprettingsinfo endres.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Ny innlogging kl. 03:12

<p>Du våkner og ser et varsel: «Ny pålogging fra Linux i et land du ikke har vært i». Passordet er det samme som i går.</p>

<div class="cs-quiz" data-why="Riktig svar: A. Noen kan passordet ditt. Bytt det, kast ut ukjente økter, og slå på eller sjekk totrinn med en gang.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">A</span><span>Bytter passord, logger ut alle andre økter og sjekker totrinn</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>Venter og ser om det skjer igjen</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Trykker på lenken i varselet for å sjekke</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
C er en felle du kanskje husker: falske varsler om innlogging er et vanlig phishing-triks. Gå alltid til kontoen via appen eller bokmerket ditt. Har noen vært inne, sjekk også videresending og regler i e-posten, slik du lærte i Cyberhygiene.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Sjekk innloggingshistorikken i e-post og sky. Lær hvordan normalt ser ut.</li>
<li>4625 er mislykket og 4624 vellykket pålogging i Windows.</li>
<li>Slå på varsler, så du slipper å lete.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-detective.svg" alt=""><p class="cs-speech__bubble">Sporene var der hele tiden. Nå vet du hvor du skal se.</p></div>

:::notes
Neste og siste leksjon i Avansert handler om hva du gjør når du har funnet noe: hendelseshåndtering, steg for steg.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Se gjennom innloggingshistorikken på e-posten<small>Logg ut enheter du ikke kjenner.</small>
- Slå på varsel om ny innlogging<small>E-post, Apple-ID, Google eller Microsoft.</small>
- Slå på push-varsel for kortbruk i nettbanken<small>Da ser du misbruk samme dag.</small>
- Åpne Hendelsesliste eller Konsoll én gang<small>Bare for å vite hvor den er.</small>

:::notes
Sett gjerne en påminnelse i kalenderen om å se på innloggingshistorikken én gang i måneden. Det tar to minutter.
:::

