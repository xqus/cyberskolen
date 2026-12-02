---
title: "Herd Windows og macOS"
minutes: 35
status: review
goals:
  - "Bruke en vanlig brukerkonto til hverdags"
  - "Slå på innebygd brannmur, diskkryptering og sikker oppstart"
  - "Gå gjennom en sjekkliste for herding"
---

<p class="cs-eyebrow">Avansert · leksjon 4 · ca. 35 min</p>

## Gjør PC-en ==vanskelig== å ta

Å herde betyr å skru av det du ikke trenger og stramme inn resten. Det meste er allerede innebygd i Windows og macOS.

<figure><img src="/assets/img/lessons/avansert/04-to-kontoer.svg" alt="To brukerkontoer på samme PC: kari brukes hver dag, admin bare for å installere programmer. Piggen holder et skjold." width="480" height="480"></figure>

:::notes
Du trenger ikke kjøpe noe for å få en godt beskyttet PC. Windows og macOS har brannmur, diskkryptering, beskyttelse mot skadevare og sikker oppstart innebygd. Problemet er at ikke alt er slått på som standard, og at de fleste bruker en konto med full makt hele tiden. Denne leksjonen er en gjennomgang du gjør med PC-en foran deg.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om trettifem minutter

<ol class="cs-goals">
<li><span><b>Bruke en vanlig brukerkonto</b> til hverdags.</span></li>
<li><span><b>Slå på brannmur, diskkryptering</b> og sikker oppstart.</span></li>
<li><span><b>Gå gjennom en sjekkliste</b> for herding.</span></li>
</ol>

:::notes
Sett av god tid, og ta sikkerhetskopi før du begynner. Ingen av endringene er farlige, men det er god vane å ha en kopi før du endrer innstillinger på maskinen. Har du jobb-PC, er det IT-avdelingen som bestemmer dette. Da gjelder leksjonen hjemme-PC-en din.
:::

---

<p class="cs-eyebrow">Steg 1</p>

## To kontoer, ==én== til hverdags

<ol class="cs-steps">
<li><span><b>Lag en ny administratorkonto</b> med et sterkt passord.</span></li>
<li><span><b>Gjør din vanlige konto til standardbruker.</b> Den beholder filene dine.</span></li>
<li><span><b>Bruk standardkontoen hver dag.</b> Skriv admin-passordet bare når du installerer noe.</span></li>
</ol>

:::notes
På Windows finner du dette under Innstillinger, Kontoer, Andre brukere. På Mac under Systeminnstillinger, Brukere og grupper. Når du bruker en standardkonto, kan skadevare som lurer seg inn, ikke uten videre endre systemet. Hver gang noe vil ha administratorrettigheter, må du skrive passordet. Det gir deg et øyeblikk til å tenke: ba jeg om dette?
:::

---

<p class="cs-eyebrow">Spørsmålet som redder deg</p>

## Ba ==du== om dette?

<figure><img src="/assets/img/lessons/avansert/04-sporsmal-om-admin.svg" alt="Windows spør om gratis-pdf.exe fra en ukjent utgiver skal få gjøre endringer, og krever admin-passord. Nei er markert." width="480" height="480"></figure>

:::notes
Denne dialogboksen heter Brukerkontokontroll på Windows. På Mac kommer et lignende vindu som ber om passordet ditt. Les hva som ber om tilgang og hvem som har laget det. «Ukjent utgiver» betyr at programmet ikke er signert. Det trenger ikke være skadevare, men sammen med et navn som «gratis-pdf» er det grunn til å trykke Nei.
:::

---

<p class="cs-eyebrow">Steg 2</p>

## Det innebygde ==skjoldet==

<figure><img src="/assets/img/lessons/avansert/04-herdet.svg" alt="Sikkerhetsinnstillinger der brannmur, diskkryptering, sikker oppstart og automatiske oppdateringer er slått på." width="480" height="480"></figure>

:::notes
Brannmuren stopper ukjente forbindelser inn til maskinen. På Windows er den på som standard, men sjekk under Windows-sikkerhet, Brannmur og nettverksbeskyttelse. På Mac er brannmuren ofte av som standard, så slå den på under Systeminnstillinger, Nettverk, Brannmur. Diskkryptering heter BitLocker eller Enhetskryptering på Windows og FileVault på Mac, som du lærte i leksjonen om kryptering.
:::

---

<p class="cs-eyebrow">Windows</p>

## Sjekk i Windows-sikkerhet

<ul class="cs-compare">
<li class="ok"><span class="verdict">✓ På</span><code>Virus- og trusselbeskyttelse</code><span class="why">Microsoft Defender er godt nok for de fleste.</span></li>
<li class="ok"><span class="verdict">✓ På</span><code>Beskyttelse mot løsepengevirus</code><span class="why">Kontrollert mappetilgang. Hindrer ukjente programmer i å endre dokumentene dine.</span></li>
<li class="ok"><span class="verdict">✓ På</span><code>Kjerneisolering og minneintegritet</code><span class="why">Under Enhetssikkerhet. Gjør det vanskeligere for skadevare å gjemme seg.</span></li>
<li class="ok"><span class="verdict">✓ På</span><code>Sikker oppstart</code><span class="why">Sjekker at det som starter maskinen, ikke er tuklet med.</span></li>
</ul>

:::notes
Alt dette finner du i appen Windows-sikkerhet. Står det et gult eller rødt merke ved noe, følg anbefalingen. Kontrollert mappetilgang kan av og til blokkere programmer du stoler på. Da kan du gi akkurat det programmet tilgang. Sikker oppstart er som regel på i nyere PC-er. Står det at den er av, ikke gå inn i BIOS-innstillingene med mindre du er trygg på hva du gjør.
:::

---

<p class="cs-eyebrow">macOS</p>

## Sjekk i Systeminnstillinger

<ul class="cs-compare">
<li class="ok"><span class="verdict">✓ På</span><code>FileVault og brannmur</code><span class="why">Under Personvern og sikkerhet, og Nettverk.</span></li>
<li class="ok"><span class="verdict">✓ Valgt</span><code>Tillat apper fra App Store og identifiserte utviklere</code><span class="why">Gatekeeper sjekker at programmer er signert.</span></li>
<li class="ok"><span class="verdict">✓ På</span><code>Automatiske oppdateringer, også sikkerhetssvar</code><span class="why">Under Generelt, Programvareoppdatering.</span></li>
<li class="ok"><span class="verdict">? Vurder</span><code>Isolert modus</code><span class="why">For deg som kan være utsatt for målrettede angrep.</span></li>
</ul>

:::notes
Isolert modus, eller Lockdown Mode, stenger av mange funksjoner som avanserte angripere har brukt mot journalister og aktivister. Det gjør maskinen litt mindre praktisk, så det er ikke for alle. Hvis trusselmodellen din fra første leksjon sier at noen kan gå målrettet etter deg, er det verdt å slå på, også på iPhone.
:::

---

<blockquote class="cs-statement"><p>Det du ikke <span class="cs-mark">bruker</span>, kan ikke angripes.</p><cite>Piggens regel</cite></blockquote>

:::notes
Hvert program og hver tjeneste på maskinen er en mulig vei inn. Gamle programmer som ikke oppdateres, er særlig farlige. Rydd derfor ut det du ikke bruker. Det gjør også maskinen raskere.
:::

---

<p class="cs-eyebrow">Steg 3</p>

## Rydd og ==stram inn==

<ol class="cs-steps">
<li><span><b>Avinstaller programmer</b> du ikke har brukt på et år, særlig gamle PDF-lesere og nettlesere.</span></li>
<li><span><b>Slå av fjernskrivebord og deling</b> hvis du ikke bruker det.</span></li>
<li><span><b>Sjekk oppstartsprogrammer.</b> Det som starter automatisk, bør du kjenne igjen.</span></li>
<li><span><b>Lås skjermen automatisk</b> etter fem minutter, og bruk Windows + L eller Ctrl + Cmd + Q når du går.</span></li>
</ol>

:::notes
Oppstartsprogrammer finner du i Oppgavebehandling på Windows under Oppstartsapper, og på Mac under Generelt, Påloggingsobjekter. Fjernskrivebord kalles Eksternt skrivebord på Windows og Fjerninnlogging eller Skjermdeling på Mac. Disse er ofte av, men det er verdt å sjekke, fordi svindlere som har ringt folk, ofte har slått dem på.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Et program vil ha admin

<p>Du er logget inn med standardkontoen og vil bare åpne en PDF fra en e-post. Det kommer opp en boks som ber om administratorpassordet.</p>

<div class="cs-quiz" data-why="Riktig svar: C. Å åpne en PDF skal aldri kreve administratorrettigheter. Dette er nettopp situasjonen standardkontoen skal fange.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Skriver passordet, PDF-en er sikkert viktig</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>Bytter til admin-kontoen og åpner den der</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">C</span><span>Trykker Nei og sletter filen</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Sjekk filnavnet. En «PDF» som spør om administratorrettigheter, er nesten alltid et program forkledd som et dokument, for eksempel faktura.pdf.exe. B er like farlig som A, bare med flere klikk. Meld gjerne e-posten som phishing før du sletter den.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Bruk en standardkonto til hverdags, og admin bare når du installerer.</li>
<li>Slå på brannmur, diskkryptering, sikker oppstart og automatiske oppdateringer.</li>
<li>Rydd ut programmer og tjenester du ikke bruker.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-shield.svg" alt=""><p class="cs-speech__bubble">Gratis, innebygd og bare noen klikk unna.</p></div>

:::notes
Neste leksjon handler om å oppdage når noe har gått galt, ved å lese logger og innloggingshistorikk.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Gjør hverdagskontoen din til standardbruker<small>Lag en egen admin-konto først.</small>
- Slå på brannmuren<small>Særlig på Mac, der den ofte er av.</small>
- Slå på diskkryptering og lagre nøkkelen<small>BitLocker, Enhetskryptering eller FileVault.</small>
- Avinstaller tre programmer du ikke bruker<small>Start med gamle PDF-lesere og verktøy.</small>
- Slå på automatisk skjermlås<small>Etter fem minutter.</small>

:::notes
Avkrysningene lagres bare på denne enheten. Herder du flere maskiner i familien, gjør sjekklisten på hver av dem.
:::

