---
title: "Sårbarheter på nett: OWASP topp 10"
minutes: 35
status: review
goals:
  - "Forklare SQL-injeksjon og XSS med egne ord"
  - "Finne en sårbarhet i et øvingsmiljø"
  - "Forstå hvordan utviklere stenger hullene"
---

<p class="cs-eyebrow">Hackerteknikker · leksjon 6 · ca. 35 min</p>

## Når nettsiden ==selv== har hull

Datalekkasjene du har lært om, starter ofte med en feil i en nettside. OWASP topp 10 er listen over de vanligste.

<figure><img src="/assets/img/lessons/hackerteknikker/06-fire-fra-lista.svg" alt="Fire typer sårbarheter fra OWASP topp 10: feil tilgangskontroll, injeksjon, feil oppsett og utdaterte deler." width="480" height="480"></figure>

:::notes
OWASP er en ideell organisasjon som jobber for sikrere programvare. Topp 10-listen oppdateres med noen års mellomrom og brukes av utviklere over hele verden. I denne leksjonen ser vi på fire av de viktigste, og går grundig inn i to klassikere: SQL-injeksjon og skripting på tvers av nettsteder, kalt XSS. Du trenger ikke kunne programmere for å forstå ideen.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om trettifem minutter

<ol class="cs-goals">
<li><span><b>Forklare SQL-injeksjon og XSS</b> med egne ord.</span></li>
<li><span><b>Finne en sårbarhet</b> i et øvingsmiljø.</span></li>
<li><span><b>Forstå hvordan</b> utviklere stenger hullene.</span></li>
</ol>

:::notes
Husk fra første leksjon: dette prøver du bare i øvingsmiljøer som er laget for det. Å teste ekte nettsider uten tillatelse er ulovlig, selv om du bare vil se om det virker.
:::

---

<p class="cs-eyebrow">Nummer én</p>

## Feil ==tilgangskontroll==

<p>Du ser din egen bestilling på <code>butikk.example/ordre/1042</code>. Hva skjer om du skriver 1043?</p>

:::notes
Hvis nettsiden viser deg en annen kundes bestilling, har den feil tilgangskontroll. Den sjekker at du er logget inn, men ikke at bestillingen er din. Dette har i mange år vært den vanligste alvorlige feilen på OWASP-listen, og den har ført til store lekkasjer. Løsningen for utvikleren er å sjekke på serveren, hver gang, at brukeren har lov til å se akkurat det de ber om.
:::

---

<p class="cs-eyebrow">Injeksjon</p>

## Når input blir til ==kommando==

<figure><img src="/assets/img/lessons/hackerteknikker/06-sql-injeksjon.svg" alt="SQL-injeksjon: i feltet for brukernavn står ' OR 1=1 --. Databasen får en spørring som alltid er sann, og angriperen kommer inn." width="480" height="480"></figure>

:::notes
Nettsider snakker med databaser i et språk som heter SQL. Hvis nettsiden limer det du skriver rett inn i spørringen, kan du skrive noe som endrer selve spørringen. Apostrofen avslutter teksten, «OR 1=1» er alltid sant, og de to bindestrekene gjør resten til en kommentar. Databasen svarer da med den første brukeren, ofte administratoren. Det har ført til noen av de største lekkasjene i historien.
:::

---

<p class="cs-eyebrow">XSS</p>

## Et skript i ==kommentarfeltet==

<figure><img src="/assets/img/lessons/hackerteknikker/06-xss.svg" alt="Skripting på tvers av nettsteder: en kommentar inneholder et skript som stjeler innloggingskapsler. Det kjører hos alle som leser siden." width="480" height="480"></figure>

:::notes
XSS betyr cross-site scripting. Hvis en nettside viser det brukere skriver uten å rense det, kan en angriper legge inn kode i stedet for tekst. Koden kjører i nettleseren til alle som besøker siden, som om den kom fra nettsiden selv. Den kan stjele innloggingskapsler, endre hva siden viser, eller sende deg til en falsk innloggingsside.
:::

---

<blockquote class="cs-statement"><p>Stol aldri på det <span class="cs-mark">brukeren</span> skriver.</p><cite>Utviklernes regel nr. 1</cite></blockquote>

:::notes
Nesten alle injeksjonsfeil kommer av det samme: programmet behandler input fra brukeren som om det var kode. Løsningen er også den samme: hold data og kode adskilt.
:::

---

<p class="cs-eyebrow">Slik tettes hullene</p>

## Utviklerens ==verktøy==

<ul class="cs-compare">
<li class="ok"><span class="verdict">SQL</span><code>Parameteriserte spørringer</code><span class="why">Input sendes alltid som data, aldri som en del av kommandoen.</span></li>
<li class="ok"><span class="verdict">XSS</span><code>Rens og kod om alt som vises</code><span class="why">Moderne rammeverk gjør det automatisk. Pluss en innholdssikkerhetspolicy.</span></li>
<li class="ok"><span class="verdict">Tilgang</span><code>Sjekk eierskap på serveren, hver gang</code><span class="why">Ikke stol på at brukeren ikke endrer adressen.</span></li>
<li class="ok"><span class="verdict">Oppsett</span><code>Fjern standardpassord, oppdater biblioteker</code><span class="why">Feil oppsett og gamle deler står også på listen.</span></li>
</ul>

:::notes
Mange av feilene kan oppdages automatisk med verktøy som skanner koden. Men de beste utviklingsteamene tenker sikkerhet fra starten, med trusselmodellering som du lærte om i Avansert. Som bruker kan du ikke fikse feilene, men du kan begrense skaden: unike passord, totrinn, og så lite data som mulig hos tjenestene du bruker.
:::

---

<p class="cs-eyebrow">Prøv selv</p>

## Lovlige ==øvingsmål==

<ol class="cs-steps">
<li><span><b>PortSwigger Web Security Academy:</b> gratis kurs med laboratorier for hver sårbarhet.</span></li>
<li><span><b>OWASP Juice Shop:</b> en nettbutikk full av hull, laget for å øve.</span></li>
<li><span><b>TryHackMe:</b> nybegynnerrom om OWASP topp 10.</span></li>
</ol>

:::notes
Start med en SQL-injeksjon i en innlogging og en enkel XSS i et søkefelt. Begge finnes som nybegynneroppgaver i alle tre. Det er en spesiell følelse første gang det virker, og du vil aldri se på et skjema på samme måte igjen.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Skjemaet svarer rart

<p>Du skriver en apostrof i søkefeltet på en nettbutikk, og siden viser en feilmelding fra databasen.</p>

<div class="cs-quiz" data-why="Riktig svar: C. Det kan være tegn på en sårbarhet. Ikke test videre, men meld fra til butikken, gjerne via en sikkerhetskontakt.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Prøver ' OR 1=1 -- for å se om det virker</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>Deler det i et forum</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">C</span><span>Stopper og melder fra til butikken</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Å gå videre med A er å teste et system du ikke har tillatelse til, og det kan være straffbart. Det å melde fra er både lovlig og nyttig. Mange nettsteder har en fil på adressen /.well-known/security.txt med kontaktinformasjon til sikkerhetsteamet.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>SQL-injeksjon: input endrer databasespørringen. XSS: input blir kode i nettleseren.</li>
<li>Utviklere skiller data og kode, og sjekker tilgang på serveren.</li>
<li>Øv i Juice Shop, PortSwigger eller TryHackMe. Aldri på ekte sider.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-typing.svg" alt=""><p class="cs-speech__bubble">' OR 1=1 --. Bare i Juice Shop, selvfølgelig.</p></div>

:::notes
Neste leksjon handler om angrep på wifi: onde tvillinger, falske innloggingssider og hvorfor WPA3 hjelper.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Lag en gratis konto på PortSwigger Web Security Academy<small>Start med SQL-injeksjon.</small>
- Løs én nybegynneroppgave om XSS<small>I Juice Shop eller TryHackMe.</small>

:::notes
Er du utvikler selv, les gjennom hele OWASP topp 10 på owasp.org. Den er gratis og har eksempler for hver feil.
:::

