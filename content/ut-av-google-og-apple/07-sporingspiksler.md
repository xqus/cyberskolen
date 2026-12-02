---
title: "Sporingspiksler: de usynlige spionene"
minutes: 15
status: review
goals:
  - "Forklare hva en sporingspiksel er og hva den avslører"
  - "Stoppe piksler i e-posten"
  - "Begrense piksler på nettsider"
---

<p class="cs-eyebrow">Ut av Google og Apple · leksjon 7 · ca. 15 min</p>

## Et bilde du ==ikke ser==

Mange e-poster og nettsider har et lite bilde på ett punkt. Du ser det ikke, men det ser deg.

<figure><img src="/assets/img/lessons/ut-av-google-og-apple/07-usynlig-piksel.svg" alt="En vanlig reklame-e-post. Piggen har funnet en usynlig piksel på 1 × 1 punkt gjemt i teksten." width="480" height="480"></figure>

:::notes
En sporingspiksel er et bilde på ett ganger ett punkt, ofte gjennomsiktig. Det er der ikke for å vises, men for å bli hentet. Hver gang noen åpner e-posten eller siden, må bildet lastes ned fra en server, og serveren noterer hvem som spurte. Nyhetsbrev, nettbutikker og annonsenettverk bruker dette hele tiden, også Google og Meta.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om femten minutter

<ol class="cs-goals">
<li><span><b>Forklare hva en sporingspiksel er</b> og hva den avslører.</span></li>
<li><span><b>Stoppe pikslene</b> i e-posten.</span></li>
<li><span><b>Begrense pikslene</b> på nettsider.</span></li>
</ol>

:::notes
Sporingspiksler er ikke ulovlige eller farlige på samme måte som skadevare. Men de er en stor del av grunnen til at reklameselskapene vet så mye om deg, og de er lette å stoppe.
:::

---

<p class="cs-eyebrow">Slik virker det</p>

## Pikselen ==ringer hjem==

<figure><img src="/assets/img/lessons/ut-av-google-og-apple/07-pikselen-ringer-hjem.svg" alt="Når du åpner e-posten, hentes pikselen fra avsenderens server. Da ser avsenderen når du åpnet, omtrent hvor du er og hvilken enhet du bruker." width="480" height="480"></figure>

:::notes
Bildeadressen er unik for hver mottaker, for eksempel med et nummer som bare hører til deg. Når e-postprogrammet ditt henter bildet, får avsenderen vite at akkurat du åpnet e-posten, når du gjorde det og hvor mange ganger. Serveren ser også IP-adressen din, som avslører omtrent hvor du er, og hva slags enhet og program du bruker. Svindlere kan bruke det samme for å se hvilke adresser som er i bruk.
:::

---

<p class="cs-eyebrow">På nettsider</p>

## Pikselen ==sladrer== om handlekurven

<ul class="cs-compare">
<li class="bad"><span class="verdict">! Besøk</span><code>Du ser på en side om gjeld</code><span class="why">Pikselen kan sende det til et reklameselskap.</span></li>
<li class="bad"><span class="verdict">! Kjøp</span><code>Du kjøper graviditetstest</code><span class="why">Butikken kan melde kjøpet tilbake for å måle annonsene.</span></li>
<li class="bad"><span class="verdict">! Kobling</span><code>Du er logget inn på Facebook</code><span class="why">Da kan besøket kobles til deg og profilen din.</span></li>
</ul>

:::notes
På nettsider heter det gjerne Meta-piksel, Google-tagg eller lignende. Butikken legger den inn for å måle om annonsene virker. Resultatet er at reklameselskapet får vite hvilke sider du besøker, også utenfor deres egne tjenester. I 2022 avslørte journalister i USA at mange sykehus hadde Meta-pikselen på sidene der pasienter bestilte time. I Norge må nettsider spørre om lov før de bruker sporing som ikke er nødvendig, så det lønner seg å si nei i samtykkevinduet.
:::

---

<p class="cs-eyebrow">E-posten</p>

## Slå av ==bilder== som lastes automatisk

<figure><img src="/assets/img/lessons/ut-av-google-og-apple/07-blokker-bilder.svg" alt="E-postinnstillinger på en mobil: eksterne bilder lastes ikke inn automatisk, og IP-adressen er skjult." width="480" height="480"></figure>

:::notes
Den enkleste beskyttelsen er å ikke laste inn bilder automatisk. I Apple Mail finner du «Beskytt Mail-aktivitet» under Mail i Innstillinger. Den henter bildene gjennom Apple, slik at avsenderen ikke ser IP-adressen eller når du leste. Gmail henter også bildene via Googles servere, men avsenderen kan fortsatt se at du åpnet. Der kan du velge «Spør før eksterne bilder vises» under Innstillinger. Proton Mail og Tuta blokkerer sporingspiksler som standard. I Outlook og Thunderbird kan du slå av automatisk nedlasting av bilder.
:::

---

<blockquote class="cs-statement"><p>Bilder i e-post lastes inn når <span class="cs-mark">du</span> vil, ikke når avsenderen vil.</p><cite>Piggens regel nr. 28</cite></blockquote>

:::notes
Du mister ikke mye på å slå av automatisk lasting. Vil du se bildene i et nyhetsbrev du stoler på, trykker du «Vis bilder» for akkurat den e-posten.
:::

---

<p class="cs-eyebrow">Nettleseren</p>

## Stopp pikslene på ==nettsidene==

<ol class="cs-steps">
<li><span><b>Velg en nettleser som blokkerer sporing,</b> som Firefox, Brave eller DuckDuckGo-nettleseren.</span></li>
<li><span><b>I Safari:</b> slå på «Forhindre sporing på tvers av nettsteder».</span></li>
<li><span><b>Legg til en blokkering,</b> for eksempel uBlock Origin i Firefox.</span></li>
<li><span><b>Si nei i samtykkevinduet.</b> «Bare nødvendige» er nesten alltid et valg.</span></li>
</ol>

:::notes
I leksjonen om søk og nettleser byttet du kanskje allerede nettleser. Da er mye av jobben gjort. En blokkering som uBlock Origin stopper pikslene før de lastes, i tillegg til mye reklame. Den finnes for Firefox på både PC og Android. Logg gjerne ut av Facebook og Google i nettleseren når du ikke bruker dem, slik at besøkene dine ikke kobles så lett til deg.
:::

---

<p class="cs-eyebrow">Sant eller usant?</p>

<div class="cs-tf" data-answer="false" data-why="Usant. Pikselen virker i det øyeblikket bildet lastes inn, uansett om du trykker på noe eller ikke.">

<p class="cs-tf__claim">«Så lenge jeg ikke trykker på noe i e-posten, vet ikke avsenderen at jeg har lest den.»</p>

<div class="cs-tf__btns"><button class="cs-btn cs-btn--secondary" type="button" data-tf="true">Sant</button><button class="cs-btn cs-btn--secondary" type="button" data-tf="false">Usant</button></div>
</div>

:::notes
Det er nettopp derfor pikslene er så populære. Å åpne e-posten er nok. Med automatisk lasting av bilder slått av, eller med Apples beskyttelse, får avsenderen ikke vite det.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>En sporingspiksel er et usynlig bilde som forteller når og hvor du åpnet.</li>
<li>Slå av automatisk lasting av bilder i e-posten.</li>
<li>Bruk en nettleser som blokkerer sporing, og si nei i samtykkevinduet.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-wink.svg" alt=""><p class="cs-speech__bubble">Usynlige spioner liker ikke blokkerte bilder.</p></div>

:::notes
Neste leksjon handler om posisjonen din: hvordan mobilen vet hvor du er, og hvem som får vite det.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Slå av automatisk lasting av bilder i e-posten<small>Eller slå på «Beskytt Mail-aktivitet» på iPhone.</small>
- Slå på sporingsbeskyttelse i nettleseren<small>Firefox, Brave, DuckDuckGo eller Safari.</small>
- Velg «Bare nødvendige» neste gang du får et samtykkevindu<small>Det tar like kort tid som «Godta alle».</small>

:::notes
Sjekklisten er det viktigste i leksjonen: kunnskap hjelper først når du bruker den. Avkrysningene lagres bare på denne enheten, så du kan fortsette senere.
:::
