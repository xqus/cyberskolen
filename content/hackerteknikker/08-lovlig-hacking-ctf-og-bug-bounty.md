---
title: "Lovlig hacking: CTF og bug bounty"
minutes: 20
status: review
goals:
  - "Forklare hva en CTF er og hvordan du kommer i gang"
  - "Kjenne reglene for ansvarlig varsling"
  - "Finne norske miljøer og konkurranser å delta i"
---

<p class="cs-eyebrow">Hackerteknikker · leksjon 8 · ca. 20 min</p>

## Hack, men ==lovlig==

Det finnes mange måter å bruke hackerferdigheter på uten å bryte loven. Noen gir til og med penger.

<figure><img src="/assets/img/lessons/hackerteknikker/08-flagget.svg" alt="En terminal i en CTF-oppgave viser flagget flag{piggen_var_her}. Piggen i hvit hatt har funnet flagget." width="480" height="480"></figure>

:::notes
CTF står for Capture The Flag. Det er konkurranser og øvingsoppgaver der du skal finne et «flagg», en hemmelig tekst, ved å løse sikkerhetsoppgaver. Bug bounty er programmer der bedrifter betaler deg for å finne og melde fra om feil i systemene deres. Begge deler er lovlig fordi eieren har gitt tillatelse, og begge er en vanlig vei inn i en jobb innen sikkerhet.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tjue minutter

<ol class="cs-goals">
<li><span><b>Forklare hva en CTF er</b> og hvordan du kommer i gang.</span></li>
<li><span><b>Kjenne reglene</b> for ansvarlig varsling.</span></li>
<li><span><b>Finne norske miljøer</b> og konkurranser.</span></li>
</ol>

:::notes
Workshopen «Din første CTF» tar deg gjennom de første oppgavene steg for steg. Denne leksjonen gir deg oversikten.
:::

---

<p class="cs-eyebrow">CTF</p>

## Typer ==oppgaver==

<ul class="cs-compare">
<li class="ok"><span class="verdict">Web</span><code>Finn hull i en nettside</code><span class="why">Som SQL-injeksjon og XSS fra forrige leksjoner.</span></li>
<li class="ok"><span class="verdict">Krypto</span><code>Knekk en svak kryptering</code><span class="why">Fra gamle chiffer til moderne feil.</span></li>
<li class="ok"><span class="verdict">Forensics</span><code>Finn spor i filer, bilder og nettverkstrafikk</code><span class="why">Akkurat som en etterforsker.</span></li>
<li class="ok"><span class="verdict">OSINT</span><code>Finn svaret med åpne kilder</code><span class="why">Ofte den beste starten for nybegynnere.</span></li>
</ul>

:::notes
De fleste CTF-er har oppgaver i mange vanskelighetsgrader. Nybegynneroppgavene kan løses med en nettleser og litt tålmodighet. Det finnes alltid noen som har skrevet løsninger etterpå, kalt «write-ups». Les dem når du står fast. Det er slik alle lærer.
:::

---

<p class="cs-eyebrow">Kom i gang</p>

## Steder å ==øve==

<ol class="cs-steps">
<li><span><b>picoCTF:</b> laget for nybegynnere, med oppgaver som ligger ute hele året.</span></li>
<li><span><b>OverTheWire Bandit:</b> lær terminalen nivå for nivå.</span></li>
<li><span><b>TryHackMe og Hack The Box:</b> guidede rom og maskiner å hacke.</span></li>
</ol>

:::notes
Start med picoCTF eller Bandit. Begge er gratis og krever ingenting å installere. Når du har løst noen oppgaver, kan du melde deg på en ekte konkurranse. Det finnes CTF-er nesten hver helg, og mange kan løses som lag.
:::

---

<p class="cs-eyebrow">I Norge</p>

## Norske ==miljøer==

<ul class="cs-compare">
<li class="ok"><span class="verdict">Ungdom</span><code>Cyberlandslaget</code><span class="why">For unge opp til 25 år. Kvalifisering gjennom en åpen CTF.</span></li>
<li class="ok"><span class="verdict">Utfordring</span><code>Etterretningstjenestens Cybertalent</code><span class="why">Årlig utfordring, også en vei inn i jobb.</span></li>
<li class="ok"><span class="verdict">Studenter</span><code>CTF-grupper ved universitetene</code><span class="why">Mange studentmiljøer har egne lag og treninger.</span></li>
</ul>

:::notes
Cyberlandslaget representerer Norge i den europeiske mesterskapskonkurransen ECSC. Kvalifiseringen er åpen, og du trenger ikke være ekspert for å prøve. Se etter lokale sikkerhetsmøter og konferanser også. Miljøet er stort sett åpent og hyggelig mot nybegynnere.
:::

---

<p class="cs-eyebrow">Bug bounty</p>

## Les ==reglene== først

<figure><img src="/assets/img/lessons/hackerteknikker/08-reglene.svg" alt="Reglene i et bug bounty-program: testing av minbank.example og appen er tillatt, tjenestenekt og å lure ansatte er ikke tillatt." width="480" height="480"></figure>

:::notes
Hvert bug bounty-program har regler som sier hva du kan teste, hva som er forbudt, og hva de betaler for. Det kalles «scope». Det du tester utenfor reglene, er ikke dekket av tillatelsen. Plattformer som HackerOne, Bugcrowd og Intigriti samler mange programmer. Noen norske selskaper har egne programmer eller en side for sårbarhetsvarsling.
:::

---

<blockquote class="cs-statement"><p>Tillatelse er forskjellen på en <span class="cs-mark">forsker</span> og en kriminell.</p><cite>Piggens regel</cite></blockquote>

:::notes
Teknikken er den samme. Det juridiske og etiske er helt forskjellig. Les reglene, hold deg innenfor dem, og spør hvis du er usikker.
:::

---

<p class="cs-eyebrow">Ansvarlig varsling</p>

## Fant du noe? ==Si ifra== riktig

<figure><img src="/assets/img/lessons/hackerteknikker/08-ansvarlig-varsling.svg" alt="Ansvarlig varsling i fire steg: finn hullet innenfor reglene, meld fra privat til eieren, gi dem tid til å fikse, og publiser først når det er fikset." width="480" height="480"></figure>

:::notes
Ansvarlig varsling betyr at du gir eieren sjansen til å fikse feilen før andre får vite om den. Beskriv hva du fant, hvordan det kan gjenskapes, og hvorfor det er alvorlig. Ikke last ned eller behold mer data enn du trenger for å vise problemet. Finner du ingen kontakt hos eieren, kan du melde fra til Nasjonal sikkerhetsmyndighet, som kan hjelpe med å formidle.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Funn utenfor reglene

<p>Under et bug bounty-program ser du at et annet domene som ikke står i reglene, har det samme hullet.</p>

<div class="cs-quiz" data-why="Riktig svar: A. Test bare det som er tillatt. Nevn gjerne observasjonen i rapporten, og spør om de vil at du tester det.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">A</span><span>Tester det ikke, men nevner det i rapporten</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>Tester det, de har jo et program</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Selger det til noen andre</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Tillatelsen gjelder bare det som står i reglene. B kan bli tolket som et uautorisert angrep. C er kriminelt. A viser at du er en forsker de kan stole på, og fører ofte til at programmet utvides.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>CTF er lovlig øving med flagg som premie. Start med picoCTF eller Bandit.</li>
<li>Bug bounty: les reglene, hold deg innenfor og meld fra privat.</li>
<li>Cyberlandslaget og Cybertalent er gode norske startsteder.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-whitehat.svg" alt=""><p class="cs-speech__bubble">Flagget er mitt, og helt lovlig!</p></div>

:::notes
Siste leksjon i kurset handler om Stuxnet, det mest berømte cyberangrepet i historien, som viste at kode kan ødelegge maskiner i den fysiske verden.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Løs din første oppgave på picoCTF eller Bandit<small>Begge er gratis.</small>
- Finn neste CTF du kan delta i<small>Gjerne sammen med noen.</small>
- Les reglene til ett bug bounty-program<small>Se hva som er tillatt og ikke.</small>

:::notes
Du trenger ikke være flink for å starte. Alle som driver med dette, begynte med den første oppgaven.
:::

