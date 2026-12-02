---
# Example lesson: every slide type, ported from the mockups. Files in content/_examples are never synced.
# Copy the slides you need into a real lesson. Preview it with: npm run preview -- content/_examples/sjekk-lenken.md
title: "Sjekk lenken før du klikker"
minutes: 6
status: drafting
goals:
  - "Se hvor en lenke går uten å åpne den"
  - "Lese en nettadresse bakfra"
  - "Avsløre en falsk melding på fire typiske faretegn"
---

<p class="cs-eyebrow">Leksjon 3 av 6 · ca. 6 min</p>

## Sjekk lenken ==før== du klikker

De fleste svindelforsøk vil at du skal klikke på én ting: en lenke. Her lærer du å se hvor en lenke egentlig går.

![Piggen pinnsvinet vinker](/assets/img/piggen/piggen-hello.svg)

:::notes
Svindlere trenger sjelden å «hacke» noe. Det holder at du trykker på feil lenke. Derfor er dette kanskje den viktigste vanen i hele kurset. Du trenger ikke kunne noe teknisk fra før. Bla videre med pilene, eller sveip på mobilen. Trykk på «Les mer» når du vil ha en grundigere forklaring.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

<h2>Dette kan du om seks minutter</h2>

<ol class="cs-goals">
<li><span><b>Se hvor en lenke går</b> uten å åpne den, på mobil og PC.</span></li>
<li><span><b>Lese en nettadresse bakfra</b> og finne det ekte nettstedet.</span></li>
<li><span><b>Avsløre en falsk melding</b> på fire typiske faretegn.</span></li>
</ol>

:::notes
Målene står også på kursoversikten, så du kan se hva du har lært. Hvis du allerede kan alle tre, kan du hoppe rett til sjekklisten med prikkene nederst.
:::

---

<p class="cs-eyebrow">Begrep</p>

## En lenke kan lyve

Teksten du ser i en melding er bare pynt. Adressen bak kan være en helt annen. Svindlere skriver «posten.no» eller «Logg inn i nettbanken», men sender deg til sin egen side.

<figure><img src="/assets/img/illustrations/phishing-hook.svg" alt="En konvolutt med en fiskekrok: svindel på e-post" width="800" height="450"></figure>

:::notes
En lenke har to deler: teksten du ser og adressen den faktisk går til. I en e-post eller SMS kan avsenderen skrive hva som helst som tekst, akkurat som du kan skrive «Kongen» på en konvolutt uten å være kongen. Derfor ser falske meldinger så ekte ut. Phishing (uttales «fisjing») er navnet på denne typen svindel: svindleren «fisker» etter passord, kortnummer eller BankID.
:::

---

<blockquote class="cs-statement"><p>Teksten i en lenke er <span class="cs-mark">pynt</span>. Adressen er sannheten.</p><cite>Piggens regel nr. 1</cite></blockquote>

:::notes
Dette er regelen du skal ta med deg: stol aldri på teksten, sjekk alltid adressen. Den gjelder e-post, SMS, Messenger, Snapchat og QR-koder.
:::

---

<p class="cs-eyebrow">Eksempel</p>

<h2>Hvor går denne lenken?</h2>

<p>Du får denne SMS-en. Lenken ser ut til å gå til Posten. Trykk på lenken i telefonen for å se hele adressen, slik du ville gjort ved å trykke og holde.</p>

<div class="phone"><span class="who">Posten · i dag 09:41</span><p class="bubble">Pakken din er stoppet i tollen. Betal 29 kr innen i dag: <button class="link" type="button" data-reveal="r1">posten.no/toll</button></p><p class="reveal" id="r1" hidden>Egentlig adresse:<br>https://posten-no.<b>paket-toll.top</b>/betal</p></div>

:::notes
Pakkesvindel er blant de vanligste svindelforsøkene i Norge, fordi nesten alle venter på en pakke av og til. På en ekte mobil trykker du og holder fingeren på lenken. Da dukker den ekte adressen opp uten at siden åpnes. Slipp ikke fingeren for tidlig, for da åpnes lenken.
:::

---

<p class="cs-eyebrow">Slik leser du den</p>

<h2>Les adressen <span class="cs-mark">bakfra</span></h2>

<p>Finn den første enkle skråstreken etter https://. Ordet rett foran den, med endelsen, er nettstedet du faktisk havner på. Alt foran det kan svindleren skrive fritt.</p>

<div class="slide-visual stack-sm"><p class="url"><span class="dim">https://</span><span class="dim">posten-no.</span><span class="dom">paket-toll.top</span><span class="dim">/betal</span></p>

<ul class="url-key"><li><span class="sw sw--dim"></span><span>Pynt som svindleren velger selv</span></li><li><span class="sw sw--dom"></span><span>Det ekte nettstedet: <b>paket-toll.top</b>, ikke Posten</span></li></ul></div>

:::notes
Tenk på adressen som en postadresse som leses fra høyre: land, by, gate. Delen rett foran første enkle skråstrek, den som ender på .no, .com, .top eller lignende, er selve nettstedet. Alt til venstre for det, også ord som «posten» eller «dnb», kan eieren av nettstedet skrive fritt. Derfor er posten-no.paket-toll.top et nettsted som heter paket-toll.top.
:::

---

<p class="cs-eyebrow">Ekte eller falsk?</p>

<h2>Tre adresser, ett ekte nettsted</h2>

<ul class="cs-compare">
<li class="ok"><span class="verdict">✓ Ekte</span><code>https://www.<b>posten.no</b>/sporing</code><span class="why">Nettstedet er posten.no.</span></li>
<li class="bad"><span class="verdict">× Falsk</span><code>https://posten.no.<b>sporing-info.com</b>/pakke</code><span class="why">«posten.no» står først, men nettstedet er sporing-info.com.</span></li>
<li class="bad"><span class="verdict">× Falsk</span><code>https://<b>posten-no.top</b>/toll</code><span class="why">Bindestrek og .top: et helt annet nettsted.</span></li>
</ul>

:::notes
Legg merke til at alle tre adressene inneholder ordet «posten». Det er nettopp trikset. Bare den første har posten.no som selve nettstedet. Endelser som .top, .xyz og .ru er ikke farlige i seg selv, men de er sjelden brukt av norske etater og banker.
:::

---

<p class="cs-eyebrow">Øvelse</p>

<h2>Finn de fire faretegnene</h2>

<p>Trykk på alt som virker mistenkelig i e-posten.</p>

<p class="spot-count" data-spot-count>0 av 4 funnet</p>

<ul class="spot-list" data-spot-list></ul>

<div class="mail slide-visual" data-spot>

<div class="mail-head"><span class="mail-row"><span class="k">Fra</span><button class="hot" type="button" data-flag="Avsenderen er fjordbank-sikker.ru, ikke bankens egen adresse.">Fjordbanken &lt;varsel@fjordbank-sikker.ru&gt;</button></span><span class="mail-row"><span class="k">Emne</span><span>Kontoen din er sperret</span></span></div>

<div class="mail-body"><p><button class="hot" type="button" data-flag="Generell hilsen: banken din kjenner navnet ditt.">Kjære kunde,</button></p>

<p>Vi har oppdaget uvanlig aktivitet. <button class="hot" type="button" data-flag="Hastverk og trusler skal få deg til å handle før du tenker.">Bekreft innen 24 timer, ellers stenges kontoen.</button></p>

<p><button class="hot hot--btn" type="button" data-flag="Knappen sender deg til en innloggingsside. Banken ber aldri om BankID via e-post.">Logg inn med BankID</button></p></div>
</div>

:::notes
Faretegnene kommer nesten alltid i en pakke: feil avsender, generell hilsen, hastverk og en knapp som vil ha deg til å logge inn. Ett tegn alene betyr ikke at noe er svindel, men to eller flere er en sterk advarsel. Fant du ikke alle? Hold musen over eller trykk på hver del av e-posten.
:::

---

<p class="cs-eyebrow">Slik gjør du</p>

<h2>Sjekk en lenke på tre sekunder</h2>

<ol class="cs-steps">
<li><span><b>Mobil:</b> trykk og hold på lenken til adressen vises. Ikke slipp med en gang.</span></li>
<li><span><b>PC:</b> hold musepekeren over lenken og se nederst i hjørnet av vinduet.</span></li>
<li><span><b>Les bakfra:</b> finn nettstedet foran første skråstrek. Er det ikke det du forventet, lukk meldingen.</span></li>
</ol>

:::notes
Bruk dette hver gang en melding vil at du skal klikke, også når den ser ut til å komme fra noen du kjenner. Kontoer blir overtatt, og svindlere sender da meldinger fra ekte venner. Er du usikker etter steg 3, lukk meldingen og gå til tjenesten selv.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

<h2>E-post fra «banken»</h2>

<p>Du får en e-post fra «Fjordbanken»: kontoen din er sperret, og du må logge inn via lenken innen 24 timer.</p>

<div class="cs-quiz" data-why="Riktig svar: B. Gå alltid til banken selv, via appen eller ved å skrive adressen. Da spiller det ingen rolle hvor lenken går.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Klikker på lenken for å sjekke om det stemmer</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">B</span><span>Åpner bank-appen selv og ser om noe er galt</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Svarer på e-posten og spør om den er ekte</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Det finnes ikke noe dumt svar her. Mange velger A fordi de vil sjekke. Problemet er at selve sjekkingen er det svindleren vil at du skal gjøre. C er bedre, men svaret kommer fra svindleren selv.
:::

---

<p class="cs-eyebrow">Sant eller usant?</p>

<div class="cs-tf" data-answer="false" data-why="Usant. Hengelåsen betyr bare at forbindelsen er kryptert. Svindlere kan lage en sikker forbindelse til sin egen falske side på to minutter.">

<p class="cs-tf__claim">«Har nettsiden en hengelås i adressefeltet, er den trygg.»</p>

<div class="cs-tf__btns"><button class="cs-btn cs-btn--secondary" type="button" data-tf="true">Sant</button><button class="cs-btn cs-btn--secondary" type="button" data-tf="false">Usant</button></div>
</div>

:::notes
Hengelåsen (https) har aldri betydd «trygg nettside». Den betyr at ingen kan lese det du sender underveis. Det hjelper ikke hvis du sender passordet ditt rett til svindleren. I dag har nesten alle svindelsider hengelås.
:::

---

<p class="cs-eyebrow">Husk dette</p>

<h2>Tre ting å ta med deg</h2>

<ul class="cs-takeaways">
<li>Lenketekst er pynt. Sjekk adressen.</li>
<li>Les adressen bakfra fra første skråstrek.</li>
<li>Er du i tvil, gå til tjenesten selv i stedet for å klikke.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-point.svg" alt=""><p class="cs-speech__bubble">Har du det travelt? Det er akkurat det svindleren vil. Ta en pause og sjekk adressen.</p></div>

:::notes
Dette er alt du trenger fra denne leksjonen. Neste leksjon handler om falske SMS-er fra «Posten», «Helsenorge» og «Skatteetaten», og bruker det du nettopp har lært.
:::

---

## Sjekkliste

<p>Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.</p>

<ul>
<li>Øv på å trykke og holde på en lenke på mobilen<small>Da ser du adressen uten å åpne den.</small></li>
<li>Finn den ekte adressen i den siste e-posten fra banken din<small>Les bakfra fra første skråstrek.</small></li>
<li>Legg banken og Posten som bokmerker<small>Bruk dem i stedet for lenker i meldinger.</small></li>
<li>Fortell én person du kjenner om «les adressen bakfra»</li>
</ul>

:::notes
Sjekklisten er det viktigste i leksjonen: kunnskap hjelper først når du bruker den. Du kan krysse av nå eller komme tilbake senere. Avkrysningene lagres bare på denne enheten.
:::
