---
title: Undersøk lenker og vedlegg uten å klikke
minutes: 20
status: review
goals:
- Undersøke lenker og vedlegg med urlscan og VirusTotal
---

<p class="cs-eyebrow">Analyser en ekte phishing-e-post · steg 4 av 5 · ca. 20 min</p>

## Lenker og vedlegg, ==uten å klikke==

Nå undersøker du det farlige i e-posten: lenkene og vedleggene. Regelen er enkel: du åpner dem aldri selv.

![Piggen sier stopp](/assets/img/piggen/piggen-stop.svg)

:::notes
Analytikere bruker tjenester som besøker lenken for dem, eller som sjekker filen mot kjente virus. Da ser du hva som skjer, uten å utsette din egen PC. Men vær klar over hva du deler: noen av tjenestene gjør resultatene offentlige.
:::

---

<p class="cs-eyebrow">Først: defang</p>

## Gjør lenken ==ufarlig==

<ul class="cs-compare">
<li class="bad"><span class="verdict">× Farlig</span><code>https://fjordbanken-sikkerhet.example/bekreft?id=8812</code><span class="why">Kan klikkes ved et uhell, i notater, chat og rapporter.</span></li>
<li class="ok"><span class="verdict">✓ Defanget</span><code>hxxps://fjordbanken-sikkerhet<b>[.]</b>example/bekreft</code><span class="why">Kan ikke klikkes. Skriv lenker slik i rapporter.</span></li>
<li class="ok"><span class="verdict">✓ Uten sporing</span><code>…/bekreft<b>?id=8812</b></code><span class="why">Fjern id-er før du deler. De kan knyttes til deg.</span></li>
</ul>

:::notes
Å defange betyr å endre lenken slik at den ikke kan klikkes: http blir hxxp, og punktum blir [.]. Det er standard i sikkerhetsrapporter. Id-en på slutten av lenken er ofte unik for deg. Den kan fortelle svindleren at akkurat din e-post ble undersøkt, så fjern den før du sender lenken til en skannetjeneste.
:::

---

<p class="cs-eyebrow">Skann</p>

## La en tjeneste ==besøke den==

<figure><img src="/assets/img/lessons/analyser-phishing-epost/04-skann.svg" alt="En skannerapport for fjordbanken-sikkerhet.example: registrert for 3 dager siden, siden er en falsk BankID-side, vurdert som phishing, synlighet privat." width="480" height="480"></figure>

:::notes
urlscan.io besøker lenken for deg og viser et skjermbilde, hvilke domener siden kontakter, og om den er kjent som phishing. Velg synlighet «Private» eller «Unlisted». Ellers blir skanningen offentlig. Slå også opp domenet i en whois-tjeneste og se når det ble registrert. Et domene som er noen få dager gammelt og later som det er en bank, er nesten alltid svindel.
:::

---

<p class="cs-eyebrow">Vedlegg</p>

## Sjekk filen ==med en hash==

<ol class="cs-steps">
<li><span><b>Lagre vedlegget</b> uten å åpne det. Mange e-postprogram lar deg høyreklikke og lagre.</span></li>
<li><span><b>Lag en SHA-256-hash:</b> shasum -a 256 fil på Mac, Get-FileHash fil i PowerShell.</span></li>
<li><span><b>Søk på hashen</b> i VirusTotal. Er filen kjent, ser du resultatet uten å laste den opp.</span></li>
<li><span><b>Ikke last opp private filer.</b> Alt som lastes opp, deles med sikkerhetsmiljøet.</span></li>
</ol>

:::notes
En hash er et fingeravtrykk av filen. Samme fil gir alltid samme hash. Er filen sett før, har VirusTotal allerede analysert den. Ukjente vedlegg fra svindlere kan du laste opp, men aldri dokumenter som kan inneholde dine egne eller jobbens opplysninger. Slett filen når du er ferdig.
:::

---

## Sjekkliste

Kryss av etter hvert som du gjør dem. Vi husker det på denne enheten.

- Lenkene er defanget<small>hxxps og [.].</small>
- Jeg har skannet lenken privat<small>urlscan.io med synlighet Private.</small>
- Jeg har sjekket domenets alder<small>Med whois.</small>
- Vedlegg er sjekket med hash<small>Eller jeg vet hvordan.</small>

:::notes
Siste steg: skriv rapporten og meld fra.
:::
