---
title: Les headerne
minutes: 20
status: review
goals:
- Følge Received-linjene og finne den egentlige avsenderen
---

<p class="cs-eyebrow">Analyser en ekte phishing-e-post · steg 2 av 5 · ca. 20 min</p>

## Les ==headerne==

E-posthodene ser kaotiske ut, men du trenger bare noen få av dem. Her lærer du hvilke, og hva de avslører.

![Piggen tenker](/assets/img/piggen/piggen-think.svg)

:::notes
Hodene står øverst i den rå e-posten, ett per linje, med et navn foran kolon. Noen er lange og fortsetter på neste linje med mellomrom foran. Hvert hode kan forfalskes av avsenderen, bortsett fra de som mottakerens servere legger til. Det er nøkkelen til å lese dem.
:::

---

<p class="cs-eyebrow">Tre avsendere</p>

## From, Return-Path og ==Reply-To==

<ul class="cs-compare">
<li class="bad"><span class="verdict">× From</span><code>From: "Fjordbanken" &lt;varsel@<b>fjordbanken-sikkerhet.example</b>&gt;</code><span class="why">Det du ser i innboksen. Avsenderen velger fritt. Her: et lignende domene.</span></li>
<li class="bad"><span class="verdict">× Return-Path</span><code>Return-Path: &lt;bounce@<b>sikkervarsel.example</b>&gt;</code><span class="why">Hvor feilmeldinger går. Avslører ofte den egentlige avsenderen.</span></li>
<li class="bad"><span class="verdict">× Reply-To</span><code>Reply-To: &lt;fjordbanken.kundeservice@<b>gratispost.example</b>&gt;</code><span class="why">Hvor svaret ditt havner. En gratis e-posttjeneste, ikke banken.</span></li>
</ul>

:::notes
Når From, Return-Path og Reply-To peker til tre forskjellige domener, er det et sterkt tegn på svindel. Ekte selskaper bruker ofte en egen tjeneste for å sende e-post, så Return-Path kan avvike også på ekte e-post. Men en Reply-To til en gratis e-posttjeneste er nesten aldri ekte.
:::

---

<p class="cs-eyebrow">Received</p>

## Reisen, ==nedenfra og opp==

<figure><img src="/assets/img/lessons/analyser-phishing-epost/02-received.svg" alt="Tre Received-hoder: nederst startpunktet smtp.sikkervarsel med IP-adressen 203.0.113.45, så mx2.epost.example som tar imot, så mail.epost.example, din leverandør." width="480" height="480"></figure>

:::notes
Hver server e-posten passerer, legger til et Received-hode øverst. Det nederste er derfor startpunktet. De øverste er lagt til av din egen leverandør og kan stoles på. De nederste kan avsenderen ha funnet på selv. Se etter det første hodet som er lagt til av din leverandør: det viser IP-adressen e-posten egentlig kom fra.
:::

---

<p class="cs-eyebrow">Verktøy</p>

## La et verktøy ==sortere==

<ol class="cs-steps">
<li><span><b>Kopier alle hodene</b> fra den rå e-posten.</span></li>
<li><span><b>Lim dem inn i et analyseverktøy,</b> for eksempel Googles Messageheader eller MXToolbox Header Analyzer.</span></li>
<li><span><b>Se på tidslinjen</b> og hvor lang tid hvert steg tok.</span></li>
<li><span><b>Noter:</b> avsender-IP, From-domenet, Return-Path, Reply-To og Message-ID.</span></li>
</ol>

:::notes
Analyseverktøyene viser Received-kjeden som en tabell, og fremhever SPF, DKIM og DMARC. De lagrer ikke innholdet, men husk at hodene kan inneholde din egen e-postadresse. For en e-post fra jobben, sjekk retningslinjene før du limer inn noe på en ekstern side.
:::

---

## Sjekkliste

Kryss av etter hvert som du gjør dem. Vi husker det på denne enheten.

- Jeg har funnet From, Return-Path og Reply-To<small>Og sammenlignet domenene.</small>
- Jeg har lest Received-kjeden nedenfra<small>Og funnet avsender-IP-en.</small>
- Jeg har notert funnene<small>Til rapporten.</small>

:::notes
Neste steg: SPF, DKIM og DMARC.
:::
