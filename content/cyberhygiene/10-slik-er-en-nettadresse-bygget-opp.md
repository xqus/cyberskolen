---
title: "Slik er en nettadresse bygget opp"
minutes: 15
status: review
goals:
  - "Dele en nettadresse i biter og vite hva hver bit betyr"
  - "Finne den egentlige eieren av en adresse"
  - "Kjenne igjen de vanligste adressetriksene"
---

<p class="cs-eyebrow">Cyberhygiene · leksjon 10 · ca. 15 min</p>

## Hvem ==eier== adressen?

En nettadresse kan begynne med navnet til banken din og likevel tilhøre en svindler. Når du vet hvordan adressen er bygget opp, ser du det på sekunder.

<figure><img src="/assets/img/lessons/cyberhygiene/10-hvem-eier-adressen.svg" alt="Piggen er detektiv og ser på adressen minbank.no.svindel.example. Den egentlige eieren er svindel.example." width="480" height="480"></figure>

:::notes
Nesten all svindel på nett ender med en lenke. Svindlerne lager adresser som ser kjente ut ved første øyekast. Trikset er at vi leser adresser fra venstre, slik vi leser tekst, mens det som avgjør hvem som eier adressen, står lenger til høyre. I denne leksjonen lærer du å lese adressen riktig vei.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om femten minutter

<ol class="cs-goals">
<li><span><b>Dele en nettadresse i biter</b> og vite hva hver bit betyr.</span></li>
<li><span><b>Finne den egentlige eieren</b> av en adresse.</span></li>
<li><span><b>Kjenne igjen triksene</b> svindlere bruker i adresser.</span></li>
</ol>

:::notes
Du trenger ingen forkunnskaper. Har du tatt Avansert, kjenner du igjen dette fra leksjonen om DNS. Her ser vi bare på det du trenger for å lese en adresse trygt.
:::

---

<p class="cs-eyebrow">Bitene</p>

## Fem ==biter== i én adresse

<figure><img src="/assets/img/lessons/cyberhygiene/10-adressen-i-biter.svg" alt="Adressen https://www.minbank.no/logg-inn delt i biter: protokoll, underdomene, domenenavn, toppdomene og side. Eieren er minbank.no." width="480" height="480"></figure>

:::notes
https:// forteller hvordan nettleseren snakker med siden, og at forbindelsen er kryptert. www er et underdomene. Det bestemmer eieren selv. minbank er domenenavnet, og .no er toppdomenet. Sammen, minbank.no, er det dette noen har registrert og betaler for. Det er den delen som forteller hvem som eier siden. Til slutt kommer stien, /logg-inn, som er hvilken side du er på inne på nettstedet.
:::

---

<p class="cs-eyebrow">Toppdomenet</p>

## .no, .com og ==alle de andre==

<ul class="cs-compare">
<li class="ok"><span class="verdict">.no</span><code>Norge</code><span class="why">Styres av Norid. Du må ha norsk adresse eller organisasjonsnummer for å registrere.</span></li>
<li class="ok"><span class="verdict">.com</span><code>Hvem som helst, hvor som helst</code><span class="why">Det største toppdomenet i verden.</span></li>
<li class="bad"><span class="verdict">! Nye</span><code>.shop, .xyz, .top, .online</code><span class="why">Billige og populære hos svindlere. Ikke farlige i seg selv, men vær ekstra våken.</span></li>
</ul>

:::notes
Toppdomenet står helt til høyre, før den første skråstreken. Hvert land har sitt eget, som .no for Norge og .se for Sverige. I tillegg finnes det hundrevis av andre, som .com, .org og nyere navn som .shop. En .no-adresse er ikke automatisk trygg, men den er registrert på noen med tilknytning til Norge. Svindlere velger ofte billige toppdomener, fordi de kaster dem etter noen dager.
:::

---

<p class="cs-eyebrow">Les riktig vei</p>

## Start ved første ==/==, og les bakover

<ol class="cs-steps">
<li><span><b>Finn den første skråstreken</b> etter https://. Alt etter den er bare hvilken side du er på.</span></li>
<li><span><b>Les bakover derfra:</b> først toppdomenet, så navnet rett foran.</span></li>
<li><span><b>De to bitene sammen er eieren,</b> for eksempel minbank.no.</span></li>
<li><span><b>Alt lenger til venstre</b> har eieren skrevet selv. Det beviser ingenting.</span></li>
</ol>

:::notes
Den som eier svindel.example, kan lage så mange underdomener den vil, for eksempel minbank.no.svindel.example. Adressen begynner med noe kjent, men eieren er svindel.example. Det samme gjelder stien: svindel.example/minbank.no ser også kjent ut, men minbank.no står etter skråstreken og betyr ingenting. Derfor leser du alltid fra den første skråstreken og bakover.
:::

---

<p class="cs-eyebrow">Krøllalfa-trikset</p>

## Alt før ==@== teller ikke

<figure><img src="/assets/img/lessons/cyberhygiene/10-krollalfa-trikset.svg" alt="Adressen minbank.no@svindel.example går til svindel.example. Alt foran krøllalfaen blir ignorert." width="480" height="480"></figure>

:::notes
En krøllalfa i en nettadresse er en gammel funksjon for å sende med brukernavn. Alt foran @ blir behandlet som et brukernavn og ikke som en del av adressen. Så https://minbank.no@svindel.example går rett til svindel.example. Moderne nettlesere advarer ofte mot dette, men lenken kan se overbevisende ut i en SMS. Ser du en @ i en nettadresse, skal du stoppe.
:::

---

<p class="cs-eyebrow">Flere triks</p>

## Ser nesten ==riktig== ut

<ul class="cs-compare">
<li class="bad"><span class="verdict">× Bokstaver</span><code>rninbank.no</code><span class="why">r og n ved siden av hverandre ligner en m.</span></li>
<li class="bad"><span class="verdict">× Tillegg</span><code>minbank-sikker.no</code><span class="why">Bindestrek og et ekstra ord gir et helt annet domene.</span></li>
<li class="bad"><span class="verdict">× Tall</span><code>minb4nk.no</code><span class="why">4 for a, 0 for o, 1 for l.</span></li>
<li class="bad"><span class="verdict">× xn--</span><code>xn--minbnk-...</code><span class="why">Bokstaver fra andre alfabeter som ser like ut.</span></li>
</ul>

:::notes
Mange svindeladresser er bare litt feil. På mobilen, med liten skrift, er det lett å overse. Den sikreste vanen er derfor å ikke trykke på lenker til banken, Altinn eller lignende i det hele tatt. Skriv adressen selv, bruk et bokmerke eller åpne appen. Da spiller det ingen rolle hvor god forfalskningen er.
:::

---

<blockquote class="cs-statement"><p>Den som eier adressen, står <span class="cs-mark">rett før</span> den første skråstreken.</p><cite>Piggens regel nr. 27</cite></blockquote>

:::notes
Ikke i starten av adressen, ikke etter skråstreken, og ikke foran en krøllalfa. Rett før den første skråstreken, med toppdomenet og navnet foran.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Hvilken går til ==banken==?

<p>Du får en SMS som ber deg logge inn. Hvilken av disse adressene tilhører minbank.no?</p>

<div class="cs-quiz" data-why="Riktig svar: C. I A er eieren sikker-login.example. I B er eieren svindel.example, fordi alt før @ ignoreres. I C står minbank.no rett før den første skråstreken.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>minbank.no.sikker-login.example/logg-inn</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>minbank.no@svindel.example</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">C</span><span>login.minbank.no/sikker</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
C er riktig adresse, men husk at banken ikke sender deg innloggingslenker på SMS. Selv med riktig adresse er den beste vanen å åpne appen eller skrive adressen selv.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Eieren er navnet og toppdomenet rett før den første skråstreken.</li>
<li>Alt til venstre for eieren, og alt før en @, kan svindleren skrive selv.</li>
<li>Viktige sider åpner du selv, med bokmerke eller app.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-cheer.svg" alt=""><p class="cs-speech__bubble">Du har fullført Cyberhygiene! Nå leser du adresser som en detektiv.</p></div>

:::notes
Med denne leksjonen har du fullført Cyberhygiene. Du har ryddet i kontoene, sikret mobilen og hjemmenettet, lært om offentlig wifi, deling, spam og nettadresser, og du vet hva du gjør hvis du blir hacket. Gratulerer! Vil du øve mer på lenker, er workshopen «Phishing-jakt» et godt neste steg.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Lag bokmerker til banken, Altinn og e-posten<small>Da trenger du aldri lenker til dem.</small>
- Øv på tre lenker i innboksen<small>Hold fingeren på lenken og finn eieren før den første skråstreken.</small>
- Vis en du kjenner krøllalfa-trikset<small>Det tar ett minutt og kan spare dem for mye.</small>

:::notes
Sjekklisten er det viktigste i leksjonen: kunnskap hjelper først når du bruker den. Avkrysningene lagres bare på denne enheten, så du kan fortsette senere.
:::
