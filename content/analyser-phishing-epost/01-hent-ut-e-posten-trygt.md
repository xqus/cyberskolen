---
title: Hent ut e-posten trygt
minutes: 15
status: review
goals:
- Lagre en e-post som fil uten å åpne lenker eller vedlegg
---

<p class="cs-eyebrow">Analyser en ekte phishing-e-post · steg 1 av 5 · ca. 15 min</p>

## Bli ==analytikeren==

Du har lært å kjenne igjen phishing. Nå undersøker du en svindel-e-post slik en sikkerhetsanalytiker gjør det, uten å klikke på noe i den.

![Piggen med forstørrelsesglass](/assets/img/piggen/piggen-detective.svg)

:::notes
Workshopen tar rundt halvannen time. Du henter ut den rå e-posten, leser e-posthodene, sjekker SPF, DKIM og DMARC, undersøker lenker uten å besøke dem, og skriver en kort rapport. Bruk en svindel-e-post fra din egen innboks, eller eksempelfilen vår. Alle stegene virker med begge.
:::

---

<p class="cs-eyebrow">Rå e-post</p>

## Under ==panseret==

Den rå e-posten viser alt e-postprogrammet skjuler: hvem som sendte, hvor den gikk, og hva serverne sjekket.

<figure><img src="/assets/img/lessons/analyser-phishing-epost/01-original.svg" alt="Den rå e-posten med feltene From, Subject, Return-Path, Received og Authentication-Results." width="480" height="480"></figure>

:::notes
Alle e-poster består av to deler: hodene, eller headerne, og selve innholdet. E-postprogrammet viser bare noen få av hodene, som Fra, Til og Emne. De andre forteller hvilke servere e-posten har gått gjennom, og hva mottakerserveren fant ut om avsenderen. Det er der sporene ligger.
:::

---

<p class="cs-eyebrow">Hent den ut</p>

## Vis ==originalen==

<ol class="cs-steps">
<li><span><b>Gmail:</b> åpne e-posten, trykk på de tre prikkene og velg «Vis original». Trykk «Last ned original».</span></li>
<li><span><b>Outlook på nett:</b> tre prikker, «Vis», «Vis meldingsdetaljer». Kopier teksten.</span></li>
<li><span><b>Outlook på PC:</b> Fil, Egenskaper, og se feltet «Internett-hoder».</span></li>
<li><span><b>Apple Mail:</b> Vis, Melding, Rå kilde. Arkiv, Arkiver som for å lagre.</span></li>
</ol>

:::notes
Lagre gjerne e-posten som en .eml-fil. Det er en vanlig tekstfil som du kan åpne i en teksteditor uten fare. Ikke åpne den med dobbeltklikk, for da kan e-postprogrammet vise den som en vanlig e-post med lenker og bilder.
:::

---

<p class="cs-eyebrow">Ingen svindel-e-post?</p>

## Bruk ==eksempelfilen==

<p>Har du ingen svindel-e-post å analysere, kan du laste ned vår. Den er laget etter ekte phishing mot norske bankkunder, men alle navn, adresser og domener er oppdiktet.</p>

<p><a class="cs-btn cs-btn--secondary" href="/assets/files/eksempel-phishing.eml" download>Last ned eksempel-phishing.eml</a></p>

<p>Åpne den i en teksteditor, som Notisblokk på Windows eller TextEdit på Mac.</p>

:::notes
Eksempelfilen inneholder ingen ekte lenker eller vedlegg. Domenene slutter på .example, som er reservert til eksempler og aldri kan brukes av noen ekte tjeneste. IP-adressene er også fra områder som er reservert til dokumentasjon. Den er altså helt trygg å åpne og leke med.
:::

---

## Sjekkliste

Kryss av etter hvert som du gjør dem. Vi husker det på denne enheten.

- Jeg har hentet ut den rå e-posten<small>Fra min innboks eller eksempelfilen.</small>
- Jeg har den åpen i en teksteditor<small>Ikke i e-postprogrammet.</small>

:::notes
Neste steg: les headerne.
:::
