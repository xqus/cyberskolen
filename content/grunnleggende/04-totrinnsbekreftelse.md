---
title: "Totrinnsbekreftelse"
minutes: 20
status: review
goals:
  - "Forklare hva totrinnsbekreftelse er"
  - "Skru det på for e-post, bank og sosiale medier"
  - "Velge mellom SMS, app og sikkerhetsnøkkel"
---

<p class="cs-eyebrow">Grunnleggende · leksjon 4 · ca. 20 min</p>

## En ekstra lås på ==døra==

Passord kan lekke, gjettes eller lures fra deg. Totrinnsbekreftelse sørger for at et passord alene ikke er nok til å komme inn.

![Piggen holder et skjold](/assets/img/piggen/piggen-shield.svg)

:::notes
Du har allerede brukt totrinnsbekreftelse mange ganger uten å tenke over det. Når du logger inn med BankID, trenger du både noe du vet, passordet, og noe du har, mobilen eller kodebrikken. I denne leksjonen skrur du på det samme for e-posten og de andre viktige kontoene dine. Ha mobilen klar.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tjue minutter

<ol class="cs-goals">
<li><span><b>Forklare hva totrinnsbekreftelse er</b>, og hvorfor det stopper de fleste innbrudd.</span></li>
<li><span><b>Skru det på</b> for e-post, sosiale medier og andre viktige kontoer.</span></li>
<li><span><b>Velge riktig metode</b>: SMS, kodeapp eller sikkerhetsnøkkel.</span></li>
</ol>

:::notes
Totrinnsbekreftelse kalles også tofaktorautentisering, 2FA eller MFA. Det betyr det samme. Tjenestene bruker forskjellige navn, så se etter alle disse når du leter i innstillingene. Sammen med en passordbehandler fra forrige leksjon er dette den viktigste beskyttelsen du kan ha.
:::

---

<p class="cs-eyebrow">Begrep</p>

## Passordet er ikke ==nok==

<figure><img src="/assets/img/lessons/grunnleggende/04-passordet-er-ikke-nok.svg" alt="En ukjent person har passordet ditt, men stoppes av et skjold fordi den ikke har mobilen din. Piggen holder skjoldet." width="800" height="450"></figure>

:::notes
Med totrinnsbekreftelse må den som logger inn, vise to ting: noe du vet, som passordet, og noe du har, som mobilen din. En svindler på den andre siden av jorda kan ha fått tak i passordet ditt fra en lekkasje. Men mobilen din ligger i lomma di. Uten den kommer ikke svindleren inn, og du får ofte et varsel om at noen har prøvd.
:::

---

<blockquote class="cs-statement"><p>Noe du <span class="cs-mark">vet</span>, og noe du <span class="cs-mark">har</span>.</p><cite>Piggens regel nr. 4</cite></blockquote>

:::notes
Det er derfor det heter totrinns: to trinn, to ulike ting. Det tredje som kan brukes, er noe du er, som fingeravtrykket eller ansiktet ditt. Det låser som regel opp mobilen eller passordbehandleren, slik at det er mobilen som er beviset. Poenget er at en svindler sjelden har mer enn én av tingene samtidig.
:::

---

<p class="cs-eyebrow">Hvilken metode?</p>

## Ikke alle trinn er like ==sterke==

<figure><img src="/assets/img/lessons/grunnleggende/04-metodene.svg" alt="Diagram: totrinnsmetoder fra svakest til sterkest. SMS-kode er bedre enn ingenting, kodeapp eller BankID-app er et godt valg, passnøkkel eller sikkerhetsnøkkel er best fordi den ikke kan phishes." width="800" height="450"></figure>

:::notes
SMS-kode er langt bedre enn ingenting, men svindlere kan i sjeldne tilfeller få nummeret ditt flyttet til et nytt SIM-kort, og de kan lure deg til å lese opp koden. En kodeapp lager koden på selve mobilen. Passnøkler og fysiske sikkerhetsnøkler er sterkest, fordi de sjekker adressen selv og ikke virker på falske sider. Velg det sterkeste tjenesten tilbyr, men ikke la det beste bli det godes fiende.
:::

---

<p class="cs-eyebrow">Slik gjør du</p>

## Slå det på for e-posten

<ol class="cs-steps">
<li><span><b>Logg inn på e-posten</b> og åpne kontoinnstillingene. Se etter «Sikkerhet».</span></li>
<li><span><b>Velg «Totrinnsbekreftelse»</b>, «2-trinns verifisering» eller «Tofaktor».</span></li>
<li><span><b>Velg metode</b>: kodeapp eller passnøkkel hvis det finnes, ellers SMS.</span></li>
<li><span><b>Lagre reservekodene</b> i passordbehandleren eller på papir.</span></li>
</ol>

:::notes
Menyene er litt forskjellige hos hver tjeneste, men ordene går igjen. Hos noen ligger det under «Konto», hos andre under «Personvern og sikkerhet». Finner du det ikke, søk etter tjenestens navn og «totrinnsbekreftelse» på nettet, men les svaret på tjenestens egne hjelpesider. Kodeappen kan være den som følger med passordbehandleren, eller en egen app som Microsoft Authenticator eller Google Authenticator.
:::

---

<p class="cs-eyebrow">Slik ser det ut</p>

## På, med ==reservekoder==

<figure><img src="/assets/img/lessons/grunnleggende/04-sla-pa.svg" alt="Sikkerhetsinnstillingene i en e-postkonto: totrinnsbekreftelse er slått på med kodeapp og reservekoder." width="800" height="450"></figure>

:::notes
Slik ser det ut når det er på. Reservekodene er viktige: de er engangskoder du kan bruke hvis du mister mobilen. Uten dem kan det ta lang tid å få tilgang til kontoen igjen. Gjør det samme for Apple- eller Google-kontoen, sosiale medier og passordbehandleren.
:::

---

<p class="cs-eyebrow">Sant eller usant?</p>

<div class="cs-tf" data-answer="false" data-why="Usant. Banken, Posten, politiet eller noen andre seriøse ringer eller skriver aldri for å be om en kode. Den som spør etter koden, er nesten alltid en svindler som prøver å logge inn som deg akkurat nå.">

<p class="cs-tf__claim">«Det er trygt å lese opp en engangskode til noen som ringer fra banken.»</p>

<div class="cs-tf__btns"><button class="cs-btn cs-btn--secondary" type="button" data-tf="true">Sant</button><button class="cs-btn cs-btn--secondary" type="button" data-tf="false">Usant</button></div>
</div>

:::notes
Svindlere vet at totrinnsbekreftelse stopper dem. Derfor prøver de å få deg til å gi dem koden. De ringer og sier at de må «bekrefte identiteten din» eller «stoppe en mistenkelig betaling». Mens de snakker med deg, sitter de og logger inn på kontoen din, og koden du får, er til deres innlogging. Koden er bare for deg, alltid.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Et varsel du ikke ba om

<p>Klokka er 23. Mobilen spør: «Er dette deg som logger inn nå?» Du har ikke prøvd å logge inn noe sted.</p>

<div class="cs-quiz" data-why="Riktig svar: C. Si nei, og bytt passord. Varselet betyr at noen har passordet ditt og står ved den siste døra. Totrinnsbekreftelsen gjorde jobben sin.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Trykker Ja, så forsvinner varselet</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>Ignorerer det og legger meg</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">C</span><span>Trykker Nei og bytter passordet på kontoen</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Noen svindlere sender varsel etter varsel midt på natta, i håp om at du trykker ja bare for å få fred. Det kalles «push-bombing». Trykk aldri ja på noe du ikke selv har startet. Får du slike varsler, betyr det at passordet ditt er kjent. Bytt det med en gang, og sjekk om du har brukt det samme passordet andre steder.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Totrinnsbekreftelse stopper innbruddet selv om passordet lekker.</li>
<li>Slå det på for e-posten først, og lagre reservekodene.</li>
<li>Koder og godkjenninger er bare for deg. Aldri for noen som ringer.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-shush.svg" alt=""><p class="cs-speech__bubble">Koden er en hemmelighet mellom deg og tjenesten. Ingen andre trenger den, uansett hva de sier.</p></div>

:::notes
Nå har du både sterke passord og en ekstra lås. Det stopper de aller fleste automatiske angrep. Det som gjenstår, er svindlerne som prøver å lure deg direkte. Neste leksjon handler om phishing: falske e-poster som vil ha passordet, koden eller kortnummeret ditt.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Slå på totrinnsbekreftelse for e-posten din<small>Velg kodeapp eller passnøkkel hvis du kan.</small>
- Lagre reservekodene<small>I passordbehandleren eller på papir hjemme.</small>
- Slå det på for Apple- eller Google-kontoen og passordbehandleren<small>Det er de som styrer mobilen og passordene dine.</small>
- Slå det på for sosiale medier du bruker<small>Se etter «Sikkerhet» eller «Kontosenter» i innstillingene.</small>

:::notes
Sjekklisten er det viktigste i leksjonen: kunnskap hjelper først når du bruker den. Hver konto tar bare noen minutter. Begynn med e-posten, så tar du resten når du har tid. Avkrysningene lagres bare på denne enheten, så du kan komme tilbake hit og fortsette der du slapp.
:::
