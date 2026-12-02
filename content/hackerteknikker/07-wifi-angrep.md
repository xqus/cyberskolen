---
title: "Wifi-angrep"
minutes: 25
status: review
goals:
  - "Forklare onde tvillinger og falske tilgangspunkter"
  - "Forstå hvorfor WPA3 og sterke passord hjelper"
  - "Kjenne igjen et mistenkelig nettverk"
---

<p class="cs-eyebrow">Hackerteknikker · leksjon 7 · ca. 25 min</p>

## Lufta er ==delt==

Wifi sender alt gjennom lufta. Alle i nærheten kan lytte, og alle kan sette opp et nett med hvilket navn som helst.

<figure><img src="/assets/img/lessons/hackerteknikker/07-kastet-av.svg" alt="Slik lures du over på en ond tvilling: angriperen kaster deg av det ekte nettet, mobilen kobler seg til tvillingen, og trafikken går via angriperen." width="480" height="480"></figure>

:::notes
I Cyberhygiene lærte du å være forsiktig på offentlig wifi. Nå ser du hvordan angrepene faktisk gjøres. Utstyret som trengs, er billig og lite, ofte ikke større enn en mobil. Men husk at HTTPS beskytter det meste av det du gjør på nett i dag. Angriperen må derfor ofte lure deg til å gjøre noe, for eksempel skrive inn et passord på en falsk side.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tjuefem minutter

<ol class="cs-goals">
<li><span><b>Forklare onde tvillinger</b> og falske tilgangspunkter.</span></li>
<li><span><b>Forstå hvorfor</b> WPA3 og sterke passord hjelper.</span></li>
<li><span><b>Kjenne igjen</b> et mistenkelig nettverk.</span></li>
</ol>

:::notes
Å forstyrre eller lytte på andres nett er ulovlig, også å sende signaler som kaster folk av. Alt du prøver selv, gjør du på ditt eget nett og med dine egne enheter.
:::

---

<p class="cs-eyebrow">Ond tvilling</p>

## Samme navn, ==annen== eier

<ol class="cs-steps">
<li><span><b>Angriperen setter opp et nett</b> med samme navn som kafeens.</span></li>
<li><span><b>Mobilen husker navnet,</b> ikke hvem som eier nettet, og kobler seg til det sterkeste signalet.</span></li>
<li><span><b>Ofte sender angriperen</b> et signal som kaster deg av det ekte nettet først.</span></li>
<li><span><b>Nå går trafikken din</b> gjennom angriperens utstyr.</span></li>
</ol>

:::notes
På åpne nett uten passord kan mobilen ikke vite om det er det ekte nettet. Derfor kobler den seg gladelig til en kopi. Det er en god grunn til å slette gamle, åpne nett fra listen over lagrede nettverk, så mobilen ikke kobler seg automatisk til et navn som «Gratis_WiFi» hvor som helst i verden.
:::

---

<p class="cs-eyebrow">Fellen</p>

## «Logg inn for gratis ==wifi==»

<figure><img src="/assets/img/lessons/hackerteknikker/07-falsk-innlogging.svg" alt="En innloggingsside for gratis wifi ber om e-post og passord. Wifi trenger ikke passordet ditt. Piggen sier stopp." width="480" height="480"></figure>

:::notes
Når du kobler deg til, viser angriperen en side som ligner en vanlig wifi-innlogging. Den ber deg logge inn med e-post og passord, eller med Facebook eller Google. Ekte wifi-sider ber om å godta vilkår, et romnummer eller en kode fra kvitteringen, men aldri passordet til e-posten din. Det er her de fleste wifi-angrep mot vanlige folk lykkes.
:::

---

<blockquote class="cs-statement"><p>Wifi trenger aldri <span class="cs-mark">passordet</span> til e-posten din.</p><cite>Piggens regel</cite></blockquote>

:::notes
Er du i tvil, bruk mobildata i stedet. Det er nesten alltid tryggere enn et ukjent nett, og i Norge har de fleste nok data til det meste.
:::

---

<p class="cs-eyebrow">Passordet på nettet</p>

## WPA2 eller ==WPA3==?

<figure><img src="/assets/img/lessons/hackerteknikker/07-wpa2-og-wpa3.svg" alt="WPA2 med svakt passord kan fanges og knekkes hjemme i fred. Med WPA3 må hvert gjett spørre ruteren, så knekking tar for lang tid." width="480" height="480"></figure>

:::notes
Med WPA2 kan en angriper fange opp «håndtrykket» når en enhet kobler seg til, og så prøve millioner av passord hjemme på egen maskin, akkurat som i leksjonen om passordknekking. Et svakt wifi-passord faller fort. WPA3 bruker en annen metode som gjør at hvert gjett må gå via ruteren, og den beskytter også mot at noen kaster deg av nettet. Bruk WPA3 hvis ruteren støtter det, og uansett et langt wifi-passord.
:::

---

<p class="cs-eyebrow">Faretegn</p>

## Mistenkelige ==nett==

<ul class="cs-compare">
<li class="bad"><span class="verdict">! Dobbel</span><code>To nett med samme navn, ett med og ett uten lås</code><span class="why">Det uten lås kan være en tvilling.</span></li>
<li class="bad"><span class="verdict">! Generisk</span><code>«Free WiFi», «Gratis_Internett»</code><span class="why">Hvem eier det egentlig?</span></li>
<li class="bad"><span class="verdict">! Innlogging</span><code>Ber om e-postpassord eller kortnummer</code><span class="why">Ekte wifi gjør ikke det.</span></li>
<li class="bad"><span class="verdict">! Advarsel</span><code>Nettleseren klager på sertifikater</code><span class="why">Noen prøver å lese trafikken din.</span></li>
</ul>

:::notes
Ser du sertifikatadvarsler på mange sider etter at du har koblet deg til et nett, koble fra med en gang. Det er et av få tekniske tegn på at noen prøver å sitte i midten. Trykk aldri «Fortsett likevel».
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## På flyplassen

<p>Du ser «Flyplass_Gratis» og «Flyplass_Gratis_5G». Det første ber deg logge inn med Google-kontoen din.</p>

<div class="cs-quiz" data-why="Riktig svar: B. Wifi skal ikke ha passordet til Google-kontoen din. Bruk mobildata, eller spør personalet hvilket nett som er det ekte.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Logger inn, Google er jo trygt</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">B</span><span>Lukker siden og bruker mobildata</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Logger inn og bytter passord etterpå</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Google er trygt, men siden som ber om passordet, er ikke Google. Den ligger på wifi-nettet. Har du allerede logget inn, bytt passord fra mobildata og logg ut alle økter.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Hvem som helst kan lage et nett med samme navn som kafeens.</li>
<li>Wifi-innlogging som ber om passord eller kort, er en felle.</li>
<li>Hjemme: WPA3 og et langt wifi-passord.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-phone.svg" alt=""><p class="cs-speech__bubble">Mobildata er min beste venn på reise.</p></div>

:::notes
Workshopen «Herd ruteren» viser deg hvordan du slår på WPA3 og lager et godt wifi-passord hjemme. Neste leksjon handler om hvordan du kan bruke det du har lært lovlig, i CTF-konkurranser og bug bounty.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Slett gamle, åpne nett fra mobilens wifi-liste<small>Så den ikke kobler seg til automatisk.</small>
- Sjekk at ruteren bruker WPA3 eller WPA2/WPA3<small>Under trådløse innstillinger.</small>
- Gi wifi-nettet et langt passord<small>Gjerne en passordfrase.</small>

:::notes
Slå også av «koble til åpne nett automatisk» hvis mobilen din har den innstillingen.
:::

