---
title: "Les e-posthoder som en analytiker"
minutes: 30
status: review
goals:
  - "Finne avsenderens ekte adresse og server"
  - "Forklare SPF, DKIM og DMARC"
  - "Avgjøre om en e-post er forfalsket"
---

<p class="cs-eyebrow">Avansert · leksjon 3 · ca. 30 min</p>

## E-posten har en ==bakside==

Navnet du ser øverst, kan avsenderen skrive selv. Men i e-posthodene ligger sporene etter hvor den egentlig kom fra.

<figure><img src="/assets/img/lessons/avansert/03-vis-original.svg" alt="Headerne i en e-post. Den sier at den er fra Fjordbanken, men Return-Path og Received viser billig-post.example. Piggen etterforsker." width="480" height="480"></figure>

:::notes
En e-post er som et brev med en konvolutt. Det du ser i innboksen, er brevet: avsendernavn, emne og tekst. E-posthodene, eller «headerne», er konvolutten med poststemplene fra hver server meldingen har passert. Avsenderen kan skrive hva som helst i brevet, men serverne på veien legger til sine egne stempler. Det er der en analytiker leter.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tretti minutter

<ol class="cs-goals">
<li><span><b>Finne avsenderens ekte adresse</b> og server.</span></li>
<li><span><b>Forklare SPF, DKIM og DMARC</b> med egne ord.</span></li>
<li><span><b>Avgjøre om en e-post er forfalsket.</b></span></li>
</ol>

:::notes
Workshopen «Analyser en phishing-e-post» bygger på denne leksjonen og lar deg øve på en ekte melding fra start til slutt. Her får du forståelsen du trenger først.
:::

---

<p class="cs-eyebrow">Finn headerne</p>

## «Vis ==original==»

<ol class="cs-steps">
<li><span><b>Gmail:</b> de tre prikkene ved meldingen, så «Vis original».</span></li>
<li><span><b>Outlook på nett:</b> de tre prikkene, «Vis», så «Vis meldingsdetaljer».</span></li>
<li><span><b>Apple Mail:</b> «Vis», «Melding», så «Rå kilde».</span></li>
</ol>

:::notes
Menyene flytter seg litt fra versjon til versjon, men ordene «original», «kilde» eller «meldingsdetaljer» går igjen. Det du får opp, ser rotete ut: mange linjer med tekniske felt. Ikke la deg skremme. Du trenger bare noen få av dem. Åpne aldri vedlegg eller lenker mens du undersøker en mistenkelig e-post.
:::

---

<p class="cs-eyebrow">Feltene som teller</p>

## Fire felt å ==lese==

<ul class="cs-compare">
<li class="bad"><span class="verdict">From</span><code>Navnet og adressen du ser i innboksen</code><span class="why">Kan forfalskes helt. Stol minst på dette.</span></li>
<li class="ok"><span class="verdict">Return-Path</span><code>Hvor feilmeldinger sendes</code><span class="why">Avslører ofte den ekte avsenderen.</span></li>
<li class="ok"><span class="verdict">Received</span><code>Ett stempel per server på veien</code><span class="why">Les nedenfra og opp. Det nederste er der e-posten startet.</span></li>
<li class="ok"><span class="verdict">Auth-Results</span><code>Resultatet av SPF, DKIM og DMARC</code><span class="why">Mottakerens egen kontroll. Den mest nyttige linja.</span></li>
</ul>

:::notes
Received-linjene legges til øverst av hver server som tar imot meldingen. Derfor er den nederste den eldste. Den øverste er din egen e-posttjeneste, som du kan stole på. Lenger ned kan avsenderen ha lagt inn falske linjer, så se særlig på den første linja din egen tjeneste har skrevet. Den viser hvilken server som faktisk leverte meldingen.
:::

---

<p class="cs-eyebrow">Kontrollene</p>

## SPF, DKIM og DMARC

<figure><img src="/assets/img/lessons/avansert/03-spf-dkim-dmarc.svg" alt="Tre kontroller: SPF sjekker om serveren har lov å sende for domenet, DKIM er en signatur som viser at e-posten ikke er endret, og DMARC sier hva mottakeren skal gjøre hvis det feiler." width="480" height="480"></figure>

:::notes
SPF er en liste domeneeieren publiserer i DNS over servere som har lov til å sende e-post for domenet. DKIM er en digital signatur: avsenderens server signerer meldingen, og mottakeren sjekker signaturen mot en nøkkel i DNS. DMARC binder det sammen med adressen i From-feltet, og forteller mottakeren om den skal slippe gjennom, legge i søppelpost eller avvise e-poster som feiler.
:::

---

<p class="cs-eyebrow">Les resultatet</p>

## Tre ord ==avslører== alt

<figure><img src="/assets/img/lessons/avansert/03-resultatene.svg" alt="Feltet Authentication-Results viser spf=fail, dkim=none og dmarc=fail. Konklusjon: forfalsket avsender." width="480" height="480"></figure>

:::notes
pass betyr at kontrollen gikk bra. fail betyr at den feilet. none betyr at det ikke var noe å sjekke, for eksempel ingen signatur. Når DMARC er fail på en e-post som sier den er fra banken din, er det et sterkt tegn på forfalskning. Når alt er pass, vet du at e-posten kom fra domenet i From-feltet, men ikke at domenet er ærlig.
:::

---

<blockquote class="cs-statement"><p>Pass betyr <span class="cs-mark">ekte domene</span>, ikke ærlig avsender.</p><cite>Piggens regel</cite></blockquote>

:::notes
En svindler som registrerer fjordbank-sikker.example og setter opp SPF, DKIM og DMARC riktig, får pass på alle tre. Kontrollene beviser bare at e-posten kom fra domenet den sier. Derfor må du alltid også sjekke selve domenet, slik du lærte i forrige leksjon.
:::

---

<p class="cs-eyebrow">Fremgangsmåte</p>

## Analysen i ==fem== steg

<ol class="cs-steps">
<li><span><b>Les From-adressen</b> og sjekk domenet bakfra.</span></li>
<li><span><b>Sammenlign med Return-Path</b> og Reply-To. Ulike domener er et faretegn.</span></li>
<li><span><b>Les Authentication-Results:</b> spf, dkim og dmarc.</span></li>
<li><span><b>Finn den første Received-linja</b> din egen tjeneste skrev. Hvilken server leverte?</span></li>
<li><span><b>Konkluder:</b> ekte, forfalsket, eller ekte domene med uærlig eier.</span></li>
</ol>

:::notes
Reply-To er feltet som bestemmer hvor svaret ditt går. Svindlere setter det ofte til sin egen adresse, slik at e-posten ser ut til å komme fra sjefen, men svaret ditt havner hos dem. Det er vanlig i direktørsvindel, som du lærte om i Viderekommen. Har du gjort de fem stegene, har du gjort det samme som en analytiker i et sikkerhetsteam gjør først.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Hvilken e-post er forfalsket?

<p>Alle tre sier at de er fra <code>post@fjordbank.no</code>.</p>

<div class="cs-quiz" data-why="Riktig svar: B. DMARC feiler for fjordbank.no, og svaret går til et helt annet domene. A er ekte, C er en annen avsender som ikke en gang later som den er banken.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>spf=pass, dkim=pass, dmarc=pass</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">B</span><span>dmarc=fail, Reply-To: hjelp@kundeservice.example</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Alle pass, men From er nyhetsbrev@butikk.example</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
C er ikke forfalsket i teknisk forstand, men det betyr ikke at den er trygg. Den ville du vurdert ut fra innholdet. Det er B som later som den er banken uten å være det.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>From kan forfalskes. Return-Path, Received og Authentication-Results avslører.</li>
<li>SPF: riktig server. DKIM: signert og uendret. DMARC: hva gjør vi hvis det feiler.</li>
<li>Pass betyr ekte domene, ikke ærlig avsender.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-detective.svg" alt=""><p class="cs-speech__bubble">Konvolutten lyver sjeldnere enn brevet.</p></div>

:::notes
Har du eget domene til e-post, for eksempel for en forening eller et lite firma, bør du sjekke at SPF, DKIM og DMARC er satt opp. Det hindrer andre i å sende e-post i ditt navn. Neste leksjon handler om å herde Windows og macOS.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Finn «Vis original» i e-postprogrammet ditt<small>Gjør det på en vanlig e-post først.</small>
- Les Authentication-Results på en e-post fra banken din<small>Ser du pass på alle tre?</small>
- Undersøk headerne på en søppelpost<small>Hvor kom den egentlig fra?</small>

:::notes
Det er lettere å oppdage det unormale når du har sett hvordan det normale ser ut. Bruk fem minutter på en ekte e-post fra banken før du ser på en svindel.
:::

