---
title: "Clickjacking: klikket som ble kapret"
minutes: 20
status: review
goals:
  - "Forklare hvordan clickjacking lurer et klikk med usynlige lag"
  - "Teste om en nettside kan rammes inn av andre"
  - "Stoppe angrepet med frame-ancestors og X-Frame-Options"
---

<p class="cs-eyebrow">Hackerteknikker · leksjon 11 · ca. 20 min</p>

## Du ser én knapp, men ==trykker en annen==

En side lover deg en ny mobil hvis du trykker «Klikk her». Men over knappen ligger en annen side du ikke ser.

<figure><img src="/assets/img/lessons/hackerteknikker/11-klikk-her.svg" alt="En side med teksten «Vinn en mobil!» og knappen «Klikk her». Over knappen ligger en usynlig knapp: «Godkjenn betaling». Piggen trykker." width="480" height="480"></figure>

:::notes
Clickjacking betyr å kapre et klikk. Angriperen laster inn en ekte nettside, for eksempel en innstillingsside der du allerede er logget inn, og gjør den usynlig. Så legger de den over en side med en fristende knapp. Du tror du trykker «Klikk her», men klikket går til den usynlige siden. Rundt 2010 ble dette brukt mye på Facebook, der folk trykket «Liker» på sider uten å vite det. Det fikk navnet likejacking.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tjue minutter

<ol class="cs-goals">
<li><span><b>Forklare hvordan clickjacking</b> lurer et klikk med usynlige lag.</span></li>
<li><span><b>Teste om en nettside</b> kan rammes inn av andre.</span></li>
<li><span><b>Stoppe angrepet</b> med frame-ancestors og X-Frame-Options.</span></li>
</ol>

:::notes
Du trenger ikke kunne programmere, men det hjelper å ha sett litt HTML. Test bare på sider du eier selv, eller på lovlige øvingsmål som dem du fant i leksjonen om OWASP topp 10.
:::

---

<p class="cs-eyebrow">Slik virker det</p>

## To ==lag==, ett klikk

<figure><img src="/assets/img/lessons/hackerteknikker/11-lagene.svg" alt="To lag: øverst en usynlig ramme med knappen «Slett konto», under den synlige siden med «Spill av». Klikket treffer det øverste laget." width="480" height="480"></figure>

:::notes
Nettsider kan vise andre nettsider inne i seg med en ramme, en såkalt iframe. Angriperen legger rammen øverst og setter gjennomsiktigheten til null, med CSS-regelen opacity: 0. Så flytter de rammen slik at den farlige knappen, for eksempel «Slett konto» eller «Godkjenn», havner rett over den uskyldige knappen på siden under. Nettleseren sender klikket til det øverste laget, selv om det er usynlig. Fordi du allerede er logget inn på den ekte siden, ser klikket helt ekte ut for den.
:::

---

<p class="cs-eyebrow">Koden</p>

## Bare noen ==få linjer==

<pre><code>&lt;iframe src="https://offer.example/innstillinger"
  style="opacity:0; position:absolute;
         top:120px; left:80px"&gt;
&lt;/iframe&gt;
&lt;button&gt;Klikk her&lt;/button&gt;</code></pre>

:::notes
Mer skal ikke til. Rammen laster den ekte siden, stilen gjør den usynlig og flytter den på plass. Knappen under er agnet. Varianter av samme triks kalles cursorjacking, der musepekeren vises et annet sted enn den egentlig er, og angrep der folk lures til å trykke flere ganger i et spill mens knappene under bytter plass. Felles for alle er at nettleseren gjør nøyaktig det den skal. Feilen ligger i at offerets side lar seg rammes inn.
:::

---

<p class="cs-eyebrow">Test det</p>

## Kan siden din ==rammes inn==?

<ol class="cs-steps">
<li><span><b>Lag en tom HTML-fil</b> på din egen PC med en iframe som peker på siden du vil teste.</span></li>
<li><span><b>Åpne filen</b> i nettleseren.</span></li>
<li><span><b>Vises siden inne i rammen,</b> kan den brukes til clickjacking.</span></li>
<li><span><b>Blir rammen tom,</b> eller viser nettleseren en feil i konsollen, er siden beskyttet.</span></li>
</ol>

:::notes
Dette er en av de første testene sikkerhetstestere gjør på en nettside, fordi den tar ett minutt. I utviklerverktøyene i nettleseren ser du svarhodene fra serveren under fanen Nettverk. Se etter Content-Security-Policy og X-Frame-Options. Husk at du bare skal teste sider du eier eller har lov til å teste.
:::

---

<p class="cs-eyebrow">Forsvaret</p>

## Si ==nei== til rammer

<figure><img src="/assets/img/lessons/hackerteknikker/11-forsvaret.svg" alt="To svarhoder fra serveren stopper clickjacking: Content-Security-Policy med frame-ancestors 'self', og X-Frame-Options: DENY." width="480" height="480"></figure>

:::notes
Forsvaret ligger hos nettsiden, ikke hos brukeren. Den moderne måten er Content-Security-Policy med frame-ancestors. Verdien 'none' betyr at ingen kan ramme inn siden, og 'self' betyr at bare siden selv kan det. Det eldre hodet X-Frame-Options med DENY eller SAMEORIGIN gjør det samme, og brukes gjerne i tillegg for eldre nettlesere. Moderne nettlesere hjelper også ved at innloggingscookies ofte ikke sendes med inn i rammer fra andre nettsteder. Det gjør angrepet vanskeligere, men erstatter ikke svarhodene.
:::

---

<blockquote class="cs-statement"><p>En side som ikke skal vises i andres rammer, må <span class="cs-mark">si det</span> selv.</p><cite>Piggens regel nr. 32</cite></blockquote>

:::notes
Nettleseren lar alle sider rammes inn med mindre siden sier noe annet. Utvikler du nettsider, legg inn frame-ancestors i Content-Security-Policy fra dag én.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Funn i ==bug bounty==

<p>Du tester en nettbutikk som har et bug bounty-program. Forsiden lar seg rammes inn, men den har ingen knapper som endrer noe.</p>

<div class="cs-quiz" data-why="Riktig svar: C. Clickjacking er bare alvorlig når det finnes en handling å kapre. Mange programmer avviser rammbare sider uten slike handlinger. Let etter sider som endrer noe.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Melder det som et kritisk funn med en gang</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>Lager en falsk side og prøver det på ekte kunder</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">C</span><span>Sjekker om sider med viktige knapper også kan rammes inn</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
B er ulovlig, og bryter alle regler for bug bounty: du tester aldri på ekte brukere. A gir deg sannsynligvis et avslag. Et godt funn viser en side der et klikk gjør skade, som å slette en konto, endre e-postadresse eller godkjenne et kjøp, og et eksempel som viser at det virker.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Clickjacking legger en usynlig ekte side over en falsk knapp.</li>
<li>Test med en iframe i en lokal fil, bare på sider du har lov til å teste.</li>
<li>Forsvaret er frame-ancestors i Content-Security-Policy, og X-Frame-Options.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-whitehat.svg" alt=""><p class="cs-speech__bubble">Én linje i svarhodet, og klikket er ditt igjen.</p></div>

:::notes
Neste og siste leksjon er litt annerledes. Den handler om en podkast med sanne historier om hacking, og hvordan du kan bruke den til å lære mer.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Test en side du eier med en iframe i en lokal fil<small>Vises den, mangler beskyttelsen.</small>
- Se etter Content-Security-Policy i utviklerverktøyene<small>Fanen Nettverk, svarhodene til siden.</small>
- Legg inn frame-ancestors på dine egne sider<small>'self' eller 'none'.</small>

:::notes
Sjekklisten er det viktigste i leksjonen: kunnskap hjelper først når du bruker den. Avkrysningene lagres bare på denne enheten, så du kan fortsette senere.
:::
