---
title: Skriv rapporten og meld fra
minutes: 15
status: review
goals:
- Oppsummere funnene og melde fra til riktig sted
---

<p class="cs-eyebrow">Analyser en ekte phishing-e-post · steg 5 av 5 · ca. 15 min</p>

## Skriv ==rapporten==

En analyse er bare nyttig hvis den blir delt. Nå samler du funnene i en kort rapport, og melder fra til dem som kan stoppe svindelen.

![Piggen skriver](/assets/img/piggen/piggen-typing.svg)

:::notes
En god rapport er kort. Den forteller hva som skjedde, hvem som står bak, hvordan svindelen virker, og listen over spor, kalt indikatorer. Andre kan bruke indikatorene til å blokkere den samme svindelen.
:::

---

<p class="cs-eyebrow">Malen</p>

## En rapport på ==ti linjer==

<pre><code>Hva:     Phishing som etterligner Fjordbanken
Når:     1. desember 2026, 07:42
Mål:     Få mottakeren til å logge inn med BankID

From:    varsel@fjordbanken-sikkerhet[.]example
Reply:   fjordbanken.kundeservice@gratispost[.]example
IP:      203.0.113.45
Lenke:   hxxps://fjordbanken-sikkerhet[.]example/bekreft
Domene:  registrert for 3 dager siden
Auth:    SPF/DKIM/DMARC pass, men lignende domene</code></pre>

:::notes
Bruk gjerne malen for din egen analyse. Indikatorene er de fem linjene i midten: avsenderadresser, IP-adressen, lenken og domenet. De kalles ofte IOC-er, indicators of compromise. Skriv lenker og adresser defanget, så ingen klikker på dem ved et uhell.
:::

---

<p class="cs-eyebrow">Meld fra</p>

## Send det ==til riktig sted==

<ol class="cs-steps">
<li><span><b>E-postleverandøren:</b> bruk «Rapporter phishing» i Gmail, Outlook eller Apple Mail.</span></li>
<li><span><b>Selskapet som etterlignes:</b> mange banker og selskaper har en egen adresse for phishing på nettsiden sin.</span></li>
<li><span><b>Nettleserne:</b> meld siden til Google Safe Browsing og Microsoft, så den blir blokkert.</span></li>
<li><span><b>På jobb:</b> send til IT- eller sikkerhetsavdelingen, slik retningslinjene sier.</span></li>
</ol>

:::notes
Når du melder lenken til Google Safe Browsing, kan siden bli blokkert i Chrome, Firefox og Safari for millioner av brukere, ofte i løpet av timer. Det er sannsynligvis det mest nyttige du kan gjøre. Har noen tapt penger, skal det også anmeldes til politiet.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Dette tar du med deg

<ul class="cs-takeaways">
<li>Den rå e-posten viser det e-postprogrammet skjuler.</li>
<li>SPF, DKIM og DMARC pass betyr at domenet stemmer, ikke at det er trygt.</li>
<li>Undersøk lenker og vedlegg uten å åpne dem, og del funnene.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-whitehat.svg" alt=""><p class="cs-speech__bubble">Nå jobber du som en sikkerhetsanalytiker. Hver rapport gjør nettet litt tryggere for andre.</p></div>

:::notes
Gratulerer med fullført workshop. Vil du øve mer på denne typen oppgaver, finnes det CTF-oppgaver i kategorien forensics som handler om akkurat dette. Workshopen «Din første CTF» viser deg hvor du starter.
:::

---

## Sjekkliste

Kryss av etter hvert som du gjør dem. Vi husker det på denne enheten.

- Rapporten er skrevet<small>Med indikatorer, defanget.</small>
- Jeg har meldt fra i e-postprogrammet<small>Rapporter phishing.</small>
- Lenken er meldt til nettleserne<small>Google Safe Browsing eller Microsoft.</small>
- Selskapet som etterlignes, har fått beskjed<small>Hvis de har en adresse for det.</small>

:::notes
Siste sjekkliste i Analyser en ekte phishing-e-post.
:::
