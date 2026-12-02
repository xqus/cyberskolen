---
title: "E-post som ikke leses"
minutes: 15
status: review
goals:
  - "Forklare hva kryptert e-post beskytter, og hva den ikke beskytter"
  - "Kjenne Proton Mail og Tuta"
  - "Flytte e-posten uten å miste noe"
---

<p class="cs-eyebrow">Ut av Google og Apple · leksjon 3 · ca. 15 min</p>

## E-post som ==ikke leses==

E-posten din er arkivet ditt: kvitteringer, legetimer, kontrakter. Den bør ligge et sted der bare du kan lese den.

![Piggen med et brev](/assets/img/piggen/piggen-mail.svg)

:::notes
I Grunnleggende lærte du at e-posten er nøkkelen til de andre kontoene dine. Den er også et arkiv over livet ditt, ofte mange år tilbake. Hos Gmail og iCloud Mail har selskapet nøkkelen til alt dette. Proton Mail og Tuta lagrer e-posten slik at selskapet ikke kan lese den. I denne leksjonen ser vi hva det betyr i praksis, og hvordan du flytter.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om femten minutter

<ol class="cs-goals">
<li><span><b>Forklare hva kryptert e-post</b> beskytter, og hva den ikke beskytter.</span></li>
<li><span><b>Kjenne Proton Mail og Tuta.</b></span></li>
<li><span><b>Flytte e-posten</b> uten å miste noe.</span></li>
</ol>

:::notes
E-post er et gammelt system som ble laget lenge før noen tenkte på personvern. Derfor er det ingen e-posttjeneste som kan gjøre alt perfekt. Men forskjellen mellom en vanlig og en kryptert tjeneste er stor, særlig for alt som ligger lagret.
:::

---

<p class="cs-eyebrow">Postkort eller brev?</p>

## Hvem kan ==lese== posten?

<figure><img src="/assets/img/lessons/ut-av-google-og-apple/03-postkort-eller-brev.svg" alt="Vanlig e-post er som et postkort som leverandøren kan lese. Kryptert e-post er som et forseglet brev." width="480" height="480"></figure>

:::notes
Vanlig e-post er beskyttet på veien, men ligger lesbar hos leverandøren. Det er litt som et postkort: postkontoret kan lese det. Hos Proton og Tuta ligger e-posten kryptert med en nøkkel som bare du har. Selskapet ser at du har e-post, men ikke hva som står i den. Hvis selskapet blir hacket, får angriperen bare uleselig rot.
:::

---

<p class="cs-eyebrow">Alternativene</p>

## To gode ==valg==

<ul class="cs-compare">
<li class="ok"><span class="verdict">✓ Sveits</span><code>Proton Mail</code><span class="why">Gratisnivå. Importerer fra Gmail og Outlook. Del av Proton-pakken med Drive, kalender, VPN og passord.</span></li>
<li class="ok"><span class="verdict">✓ Tyskland</span><code>Tuta</code><span class="why">Gratisnivå. Krypterer også emnefeltet. Egen kalender inkludert.</span></li>
<li class="bad"><span class="verdict">× Lesbar</span><code>Gmail, Outlook, iCloud Mail</code><span class="why">Selskapet har nøkkelen til alt som ligger lagret.</span></li>
</ul>

:::notes
Begge er gode valg, og begge har apper for mobil og PC. Proton passer for deg som vil ha mange tjenester på ett sted. Tuta er enklere og litt billigere. Gratisnivået holder for å prøve, men har lite lagringsplass. Skal du flytte et stort arkiv, trenger du et betalt abonnement. Vi har ingen avtaler med noen av dem.
:::

---

<p class="cs-eyebrow">Grensene</p>

## Hva krypteringen ==ikke== gjør

<figure><img src="/assets/img/lessons/ut-av-google-og-apple/03-proton-til-gmail.svg" alt="Mellom to Proton-brukere er e-posten kryptert hele veien. Sender du til Gmail, kan Google lese kopien hos mottakeren." width="480" height="480"></figure>

:::notes
Sender du e-post fra Proton til en annen Proton-bruker, er den ende-til-ende-kryptert hele veien. Sender du til noen med Gmail, er den beskyttet på veien, men ligger lesbar i Gmail hos mottakeren. Det samme gjelder Tuta. Avsender, mottaker og tidspunkt er heller aldri hemmelig. Krypteringen beskytter først og fremst arkivet ditt.
:::

---

<blockquote class="cs-statement"><p>Glemmer du passordet, kan ingen åpne e-posten. <span class="cs-mark">Heller ikke</span> kundeservice.</p><cite>Piggens regel nr. 22</cite></blockquote>

:::notes
Når bare du har nøkkelen, kan ingen hjelpe deg hvis du mister den. Du kan få tilbake kontoen, men den gamle e-posten blir uleselig. Derfor ber Proton og Tuta deg lagre en gjenopprettingsfrase eller -kode. Legg den i passordbehandleren, og skriv den gjerne ut og legg den et trygt sted. Slå også på totrinnsbekreftelse, slik du lærte i Grunnleggende.
:::

---

<p class="cs-eyebrow">Slik flytter du</p>

## Flytt uten å ==miste== noe

<figure><img src="/assets/img/lessons/ut-av-google-og-apple/03-flytt-e-posten.svg" alt="Fire steg: importer gammel e-post, videresend ny e-post, bytt adresse på kontoene, behold den gamle i et år." width="480" height="480"></figure>

:::notes
Proton har et verktøy som heter Easy Switch, og Tuta har en importfunksjon. Begge henter gammel e-post, kontakter og kalender fra Gmail. Slå så på videresending i Gmail, så du får med deg det som fortsatt kommer dit. Bytt adresse på de viktigste kontoene først: bank, offentlige tjenester, mobilselskap. Behold den gamle kontoen i minst et år før du sletter den.
:::

---

<p class="cs-eyebrow">Hva gjør du?</p>

## Den gamle kontoen

<p>Du har flyttet til Proton, og alt ser ut til å virke. Hva gjør du med Gmail-kontoen?</p>

<div class="cs-quiz" data-why="Riktig svar: B. Noen tjenester glemmer du å flytte, og de sender fortsatt til den gamle adressen. Sletter du Gmail nå, mister du tilgang til kontoer som fortsatt bruker den til «Glemt passord?». Lar du den ligge urørt, blir den en glemt konto som ingen passer på.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Sletter den med en gang</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">B</span><span>Beholder den med videresending i minst et år</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Lar den være, uten å logge inn igjen</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
En glemt konto er en risiko, som du lærte i Cyberhygiene. Behold den gamle kontoen med sterkt passord og totrinnsbekreftelse, og sjekk innimellom hvem som fortsatt sender dit. Hver gang du ser en tjeneste der, bytter du adresse hos den. Når det har vært stille lenge, kan du slette kontoen.
:::

---

<p class="cs-eyebrow">Ett steg videre</p>

## Aliaser og eget domene

<ul class="cs-compare">
<li class="ok"><span class="verdict">✓ Aliaser</span><code>Én adresse per tjeneste</code><span class="why">Proton har SimpleLogin innebygd. DuckDuckGo har Email Protection. Lekker én, slår du den av.</span></li>
<li class="ok"><span class="verdict">✓ Eget domene</span><code>deg@dittnavn.no</code><span class="why">Da kan du bytte leverandør senere uten å bytte adresse.</span></li>
</ul>

:::notes
Når du likevel bytter adresse overalt, er det et godt tidspunkt å ta i bruk aliaser. Det lærer du steg for steg i workshopen E-postaliaser. Et eget domene koster noen hundrelapper i året, og gjør deg uavhengig av leverandøren. Flytter du igjen om fem år, tar du med deg adressen.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Proton Mail og Tuta lagrer e-posten din slik at bare du kan lese den.</li>
<li>Ta vare på gjenopprettingsfrasen. Uten den er e-posten borte.</li>
<li>Flytt i ro og mak, og behold den gamle kontoen i et år.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-point.svg" alt=""><p class="cs-speech__bubble">Start med de viktigste kontoene. Resten flytter du når de dukker opp.</p></div>

:::notes
Neste leksjon handler om bildene dine. For mange er de det mest personlige de har i skyen, og her finnes det et godt alternativ som heter Ente.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Lag en gratiskonto hos Proton Mail eller Tuta<small>Prøv den i et par uker før du flytter alt.</small>
- Lagre gjenopprettingsfrasen i passordbehandleren<small>Og slå på totrinnsbekreftelse med en gang.</small>
- Importer gammel e-post og slå på videresending<small>Easy Switch hos Proton, import hos Tuta.</small>
- Bytt adresse hos banken og mobilselskapet<small>Ta resten etter hvert som de sender e-post.</small>

:::notes
Sjekklisten er det viktigste i leksjonen: kunnskap hjelper først når du bruker den. Du trenger ikke gjøre alt i dag. Det holder å lage kontoen og lagre gjenopprettingsfrasen. Resten kan gjøres over noen uker. Avkrysningene lagres bare på denne enheten.
:::
