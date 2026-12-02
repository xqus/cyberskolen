---
title: Sjekk passordene dine
minutes: 10
status: review
goals:
- Sjekke om passordene dine finnes i lekkasjer, uten å avsløre dem
---

<p class="cs-eyebrow">Har du lekket? · steg 3 av 5 · ca. 10 min</p>

## Sjekk ==passordene==

E-postsjekken viser hvor du har lekket. Passordsjekken viser hvilke av passordene dine som er kjent for svindlerne.

![Piggen med nøkkel](/assets/img/piggen/piggen-key.svg)

:::notes
Det finnes en database med over 900 millioner passord fra lekkasjer, kalt Pwned Passwords. Passordbehandlere sjekker passordene dine mot den, uten å sende passordene dine noe sted. Hvordan det er mulig, forklarer vi først.
:::

---

<p class="cs-eyebrow">Slik virker det</p>

## Passordet ==forlater aldri== PC-en

<figure><img src="/assets/img/lessons/har-du-lekket/03-k-anonymitet.svg" alt="Din PC sender bare starten av en kode, 5BAA6, til databasen. Databasen svarer med 500 lignende. PC-en sjekker selv og finner at passordet er lekket 9 millioner ganger." width="480" height="480"></figure>

:::notes
Passordet gjøres om til en kode, en hash. Bare de fem første tegnene sendes. Databasen svarer med alle lekkede passord som starter likt, ofte flere hundre. PC-en ser selv om ditt er blant dem. Databasen får aldri vite hvilket passord du sjekket. Metoden kalles k-anonymitet. Passordet «password» er lekket nesten ti millioner ganger.
:::

---

<p class="cs-eyebrow">Oppgave</p>

## Kjør ==passordsjekken==

<ol class="cs-steps">
<li><span><b>Apple:</b> åpne Passord-appen og se under Sikkerhet.</span></li>
<li><span><b>Google:</b> gå til passwords.google.com og velg Passordsjekk.</span></li>
<li><span><b>1Password:</b> åpne Watchtower.</span></li>
<li><span><b>Bitwarden:</b> åpne Rapporter og velg rapporten om utsatte passord.</span></li>
<li><span><b>Noter:</b> hvor mange er lekket, og hvor mange er gjenbrukt?</span></li>
</ol>

:::notes
Alle de store passordbehandlerne har en slik sjekk. Noen kaller passordene «kompromittert», andre «utsatt» eller «lekket». De viser ofte også gjenbrukte og svake passord. Bruker du ikke passordbehandler, er workshopen «Passordbehandler på én kveld» et godt sted å starte.
:::

---

## Sjekkliste

Kryss av etter hvert som du gjør dem. Vi husker det på denne enheten.

- Jeg har kjørt passordsjekken<small>I passordbehandleren, Apple eller Google.</small>
- Jeg har notert antall lekkede og gjenbrukte<small>Vi rydder i neste steg.</small>

:::notes
Neste steg: rydd opp, i riktig rekkefølge.
:::
