---
title: SPF, DKIM og DMARC
minutes: 20
status: review
goals:
- Tolke SPF-, DKIM- og DMARC-resultatene i en e-post
---

<p class="cs-eyebrow">Analyser en ekte phishing-e-post · steg 3 av 5 · ca. 20 min</p>

## SPF, DKIM og ==DMARC==

Tre forkortelser som avgjør om e-posten faktisk kommer fra domenet den sier. Og hvorfor «pass» ikke betyr trygt.

![Piggen med skjold](/assets/img/piggen/piggen-shield.svg)

:::notes
Mottakerserveren sjekker avsenderen med tre metoder, og skriver resultatet i hodet Authentication-Results. Det er lagt til av din egen leverandør, så det kan du stole på. Finn det i den rå e-posten.
:::

---

<p class="cs-eyebrow">De tre sjekkene</p>

## Hva sjekker ==de==?

<figure><img src="/assets/img/lessons/analyser-phishing-epost/03-spf-dkim-dmarc.svg" alt="SPF: får denne IP-en sende for domenet? DKIM: er e-posten signert og uendret? DMARC: stemmer det med From-domenet? Pass betyr at domenet stemmer, ikke at det er trygt." width="480" height="480"></figure>

:::notes
SPF er en liste i domenets DNS over servere som får sende e-post for det. DKIM er en digital signatur som viser at e-posten er sendt av domenet og ikke endret underveis. DMARC binder dem sammen med adressen i From, og forteller mottakeren hva de skal gjøre hvis sjekkene feiler: ingenting, søppelpost eller avvis.
:::

---

<p class="cs-eyebrow">Eksempelet</p>

## Alt er ==pass==. Er den ekte?

<pre><code>Authentication-Results: mx2.epost.example;
   spf=<b>pass</b> smtp.mailfrom=bounce@sikkervarsel.example;
   dkim=<b>pass</b> header.d=fjordbanken-sikkerhet.example;
   dmarc=<b>pass</b> (p=NONE) header.from=<b>fjordbanken-sikkerhet.example</b></code></pre>

<p>Nei. Alle tre sjekkene bekrefter bare at e-posten kommer fra <code>fjordbanken-sikkerhet.example</code>. Det er svindlerens eget domene, ikke bankens <code>fjordbanken.example</code>.</p>

:::notes
Dette er det vanligste i dag. Svindlere registrerer domener som ligner på det ekte, og setter opp SPF, DKIM og DMARC helt riktig. Da får de pass på alt. Sjekkene beskytter mot at noen bruker det ekte domenet, ikke mot lignende domener. Det er derfor du alltid må lese domenet i From selv. Står det fail på DMARC for et kjent domene, er det derimot et sterkt tegn på forfalskning.
:::

---

<p class="cs-eyebrow">Oppgave</p>

## Slå opp ==DNS-postene==

<ol class="cs-steps">
<li><span><b>SPF:</b> slå opp TXT-posten for domenet. Den starter med v=spf1.</span></li>
<li><span><b>DMARC:</b> slå opp TXT-posten for _dmarc.domenet. Se på p=: none, quarantine eller reject.</span></li>
<li><span><b>Bruk et verktøy:</b> MXToolbox, eller nslookup -type=TXT _dmarc.domene i terminalen.</span></li>
<li><span><b>Sammenlign:</b> slå opp det ekte domenet også. Har banken p=reject?</span></li>
</ol>

:::notes
p=reject betyr at domeneeieren ber mottakere avvise e-post som ikke består. Mange banker og store selskaper har det. Da er det vanskelig å forfalske deres ekte domene, og svindlerne må bruke lignende domener i stedet. Med eksempelfilen kan du ikke slå opp domenene, fordi .example ikke finnes. Prøv med domenet til din egen bank i stedet.
:::

---

## Sjekkliste

Kryss av etter hvert som du gjør dem. Vi husker det på denne enheten.

- Jeg har funnet Authentication-Results<small>Og lest SPF, DKIM og DMARC.</small>
- Jeg vet hvorfor pass ikke betyr trygt<small>Lignende domener består alle sjekkene.</small>
- Jeg har slått opp DMARC for et ekte domene<small>Og sett p=.</small>

:::notes
Neste steg: undersøk lenker og vedlegg uten å klikke.
:::
