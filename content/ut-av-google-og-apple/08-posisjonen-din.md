---
title: "Posisjonen din: slik vet mobilen hvor du er"
minutes: 20
status: review
goals:
  - "Forklare de fire måtene mobilen finner posisjonen på"
  - "Se og slette posisjonsloggen hos Google og Apple"
  - "Gi apper bare den posisjonen de trenger"
---

<p class="cs-eyebrow">Ut av Google og Apple · leksjon 8 · ca. 20 min</p>

## Mobilen ==husker== hvor du har vært

Hjem, jobb, legen, treningssenteret. Mobilen vet hvor du er, og den kan huske det i årevis.

<figure><img src="/assets/img/lessons/ut-av-google-og-apple/08-sporet-ditt.svg" alt="Et kart med en stiplet linje og nåler klokka 07.12, 08.03 og 15.30. Piggen holder mobilen, som husker hvor han har vært." width="480" height="480"></figure>

:::notes
Posisjon er noe av det mest avslørende du har. Ut fra hvor du sover, jobber og er på kveldene, kan man finne ut hvem du er, hvem du er sammen med, om du er syk og hva du tror på. Kart, vær og «Finn min enhet» er nyttige, så målet er ikke å slå av alt. Målet er at du bestemmer hvem som får vite hvor du er, og hvor lenge det lagres.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tjue minutter

<ol class="cs-goals">
<li><span><b>Forklare de fire måtene</b> mobilen finner posisjonen på.</span></li>
<li><span><b>Se og slette posisjonsloggen</b> hos Google og Apple.</span></li>
<li><span><b>Gi apper bare den posisjonen</b> de trenger.</span></li>
</ol>

:::notes
Ha mobilen klar. Underveis går du inn i innstillingene og ser hva som faktisk er lagret om deg.
:::

---

<p class="cs-eyebrow">Fire kilder</p>

## Fire måter å ==finne deg== på

<figure><img src="/assets/img/lessons/ut-av-google-og-apple/08-fire-kilder.svg" alt="Fire måter mobilen finner deg på: GPS ned til noen meter, wifi til huset, mobilmasten til nabolaget og IP-adressen til byen." width="480" height="480"></figure>

:::notes
GPS bruker satellitter og er nøyaktig ned til noen meter, men virker dårlig innendørs. Derfor bruker mobilen også wifi: Google og Apple har kart over hvor millioner av trådløse nett står, og ser du et av dem, vet de hvor du er. Mobilmasten du er koblet til, viser nabolaget, og den vet teleselskapet alltid, fordi det er slik samtalene finner fram til deg. IP-adressen gir som regel bare byen, men den ser alle nettsider du besøker. Å slå av posisjon i innstillingene stopper GPS og wifi-søket for appene, men ikke masten og IP-adressen.
:::

---

<p class="cs-eyebrow">Loggen</p>

## Hva er ==lagret==?

<ol class="cs-steps">
<li><span><b>Google:</b> åpne Google Maps, trykk på profilbildet og velg «Tidslinjen din». Her ser du dager, steder og reiser.</span></li>
<li><span><b>iPhone:</b> Innstillinger, Personvern og sikkerhet, Posisjonstjenester, Systemtjenester, «Viktige steder».</span></li>
<li><span><b>Slett det du ikke vil ha,</b> og velg automatisk sletting eller slå loggen av.</span></li>
</ol>

:::notes
Google har flyttet tidslinjen fra skyen til selve mobilen, men den kan fortsatt være slått på og sikkerhetskopiert. Mange blir overrasket når de ser hvor detaljert den er, med klokkeslett og hvordan du reiste. På iPhone lagrer «Viktige steder» stedene du er ofte, for å gi deg forslag. Apple sier at dette er kryptert og bare ligger på enhetene dine, men du kan likevel tømme og slå det av. Sjekk også «Min aktivitet» hos Google, der posisjon kan være lagret sammen med søk.
:::

---

<p class="cs-eyebrow">Appene</p>

## Bare når appen er ==i bruk==

<figure><img src="/assets/img/lessons/ut-av-google-og-apple/08-appens-tilgang.svg" alt="Posisjonsinnstillingen for en værapp: tilgang bare når appen er i bruk, og nøyaktig posisjon er slått av." width="480" height="480"></figure>

:::notes
Hver app spør om posisjon for seg. «Alltid» betyr at appen kan følge deg døgnet rundt, også når du ikke bruker den. Det trenger svært få apper. Velg heller «Når appen er i bruk» eller «Spør neste gang». Mange apper klarer seg også uten nøyaktig posisjon. En værapp trenger bare å vite byen, ikke hvilket hus du bor i. Mange gratisapper selger posisjonsdata videre til datameglere, så færre apper med tilgang betyr mindre som lekker ut.
:::

---

<p class="cs-eyebrow">Bildene</p>

## Posisjonen ==gjemmer seg== i bildet

<figure><img src="/assets/img/lessons/ut-av-google-og-apple/08-posisjon-i-bildet.svg" alt="Et bilde med skjulte koordinater og klokkeslett. Deles det som bilde i de fleste apper, fjernes de. Sendes det som fil, blir de med." width="480" height="480"></figure>

:::notes
Når du tar et bilde, lagrer mobilen ofte hvor og når det ble tatt, inne i selve bildefilen. Det kalles metadata eller EXIF. Sosiale medier og de fleste meldingsapper fjerner dette når du deler. Men sender du bildet som fil på e-post, laster det opp til en nettside eller deler det i full kvalitet, kan posisjonen bli med. På iPhone kan du trykke «Valg» når du deler og slå av «Posisjon». På Android kan du slå av posisjon i kamera-appens innstillinger.
:::

---

<blockquote class="cs-statement"><p>En app som ikke trenger å vite hvor du er, skal <span class="cs-mark">ikke få</span> vite det.</p><cite>Piggens regel nr. 29</cite></blockquote>

:::notes
Spør deg selv for hver app: hva gjør den med posisjonen min? Kartet trenger den. Lommelykta, spillet og nettbutikken trenger den ikke.
:::

---

<p class="cs-eyebrow">Deling med andre</p>

## Hvem ==følger== deg?

<ul class="cs-compare">
<li class="ok"><span class="verdict">✓ Avtalt</span><code>Familien deler posisjon i «Hvor er?» eller Google Maps</code><span class="why">Greit når alle vet om det og kan slå det av.</span></li>
<li class="bad"><span class="verdict">! Glemt</span><code>En eks som fortsatt ser hvor du er</code><span class="why">Sjekk lista over hvem du deler med jevnlig.</span></li>
<li class="bad"><span class="verdict">! Ukjent</span><code>«Ukjent AirTag beveger seg med deg»</code><span class="why">Ta varselet på alvor. Det kan være en gjemt sporingsbrikke.</span></li>
</ul>

:::notes
Posisjonsdeling er nyttig i familier, men det er lett å glemme hvem som har tilgang. På iPhone ser du det i appen «Hvor er?», under Personer. I Google Maps ser du det under Posisjonsdeling. iPhone og Android varsler også hvis en ukjent sporingsbrikke, som en AirTag, ser ut til å følge deg. Får du et slikt varsel, kan du la mobilen spille av lyd for å finne den. Tror du noen sporer deg mot din vilje, ta kontakt med politiet.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## En ny ==spillapp==

<p>Du installerer et nytt spill. Det spør om å få bruke posisjonen din «Alltid».</p>

<div class="cs-quiz" data-why="Riktig svar: C. Et spill trenger ikke posisjonen din. Sier du nei, kan du alltid gi tilgang senere hvis en funksjon faktisk trenger det.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Tillater, ellers virker det kanskje ikke</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>Tillater «Når appen er i bruk»</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">C</span><span>Velger «Ikke tillat»</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
B er bedre enn A, men fortsatt mer enn spillet trenger. Gratisspill tjener ofte penger på reklame, og posisjon gjør reklamen mer verdt. Det er derfor de spør.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>GPS, wifi, mobilmast og IP-adresse viser alle hvor du er, med ulik nøyaktighet.</li>
<li>Sjekk og slett posisjonsloggen hos Google og Apple.</li>
<li>Gi apper posisjon bare når de er i bruk, og bare hvis de trenger den.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-wink.svg" alt=""><p class="cs-speech__bubble">Kartet får vite hvor jeg er. Lommelykta får ikke.</p></div>

:::notes
Neste og siste leksjon setter alt sammen. Du lager en flytteplan med det som gir mest for minst innsats.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Se gjennom tidslinjen eller «Viktige steder»<small>Slett det du ikke vil ha, og velg automatisk sletting.</small>
- Gå gjennom appene med tilgang til posisjon<small>Ingen apper på «Alltid» uten god grunn.</small>
- Sjekk hvem du deler posisjon med<small>«Hvor er?» på iPhone, Posisjonsdeling i Google Maps.</small>

:::notes
Sjekklisten er det viktigste i leksjonen: kunnskap hjelper først når du bruker den. Avkrysningene lagres bare på denne enheten, så du kan fortsette senere.
:::
