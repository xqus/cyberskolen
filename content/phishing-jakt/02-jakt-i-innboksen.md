---
title: 'Runde 1: Innboksen'
minutes: 15
status: review
goals:
- Avsløre falske e-poster i en innboks
---

<p class="cs-eyebrow">Phishing-jakt · steg 2 av 5 · ca. 15 min</p>

## Runde 1: ==Innboksen==

Fire e-poster, og én du skal plukke fra hverandre. For hver e-post svarer du: ekte eller falsk?

![Piggen er mistenksom](/assets/img/piggen/piggen-suspicious.svg)

:::notes
Les hver e-post nøye før du svarer. Se på avsenderadressen, ikke bare navnet. Navnet kan hvem som helst skrive. Alle adresser slutter på .example, fordi det er en adresse som aldri kan brukes av noen ekte. I virkeligheten ville det stått .no, .com eller lignende.
:::

---

<p class="cs-eyebrow">Ekte eller falsk?</p>

## Pakken din venter

<figure><img src="/assets/img/lessons/phishing-jakt/02-mail-pakke.svg" alt="E-post fra Pakkeposten &lt;toll@pakkeposten-toll.example&gt; med emnet «Pakken din venter»." width="480" height="480"></figure>

:::notes
Les e-posten, og svar på neste lysbilde.
:::

---

<p class="cs-eyebrow">Sant eller usant?</p>

<div class="cs-tf" data-answer="false" data-why="Falsk. Avsenderen er pakkeposten-toll.example, ikke pakkeposten.example. Hastverk og et lite beløp er klassisk: målet er kortnummeret ditt.">

<p class="cs-tf__claim">«Denne e-posten er ekte.»</p>

<div class="cs-tf__btns"><button class="cs-btn cs-btn--secondary" type="button" data-tf="true">Sant</button><button class="cs-btn cs-btn--secondary" type="button" data-tf="false">Usant</button></div>
</div>

:::notes
Svindlere ber om små beløp fordi folk ikke tenker seg om for 29 kroner. Men det er ikke pengene de er ute etter, det er kortnummeret og koden fra banken. Ekte tollgebyr ser du i appen eller på nettsiden til fraktselskapet.
:::

---

<p class="cs-eyebrow">Ekte eller falsk?</p>

## Passordet utløper i dag

<figure><img src="/assets/img/lessons/phishing-jakt/02-mail-passord.svg" alt="E-post fra IT-støtte &lt;it@m1crosoft-365.example&gt; med emnet «Passordet utløper i dag»." width="480" height="480"></figure>

:::notes
Les e-posten, og svar på neste lysbilde.
:::

---

<p class="cs-eyebrow">Sant eller usant?</p>

<div class="cs-tf" data-answer="false" data-why="Falsk. Se på adressen: m1crosoft med tallet 1. Ingen ekte tjeneste ber deg «bekrefte» passordet via en lenke.">

<p class="cs-tf__claim">«Denne e-posten er ekte.»</p>

<div class="cs-tf__btns"><button class="cs-btn cs-btn--secondary" type="button" data-tf="true">Sant</button><button class="cs-btn cs-btn--secondary" type="button" data-tf="false">Usant</button></div>
</div>

:::notes
Bytte av bokstaver med tall, som 1 for i og 0 for o, er et vanlig triks. Også ekte passordutløp skjer på tjenestens egen side når du logger inn, ikke via en knapp i en e-post.
:::

---

<p class="cs-eyebrow">Ekte eller falsk?</p>

## Ny innlogging

<figure><img src="/assets/img/lessons/phishing-jakt/02-mail-stromme.svg" alt="E-post fra Strømmeflix &lt;info@strommeflix.example&gt; med emnet «Ny innlogging»." width="480" height="480"></figure>

:::notes
Les e-posten, og svar på neste lysbilde.
:::

---

<p class="cs-eyebrow">Sant eller usant?</p>

<div class="cs-tf" data-answer="true" data-why="Ekte. Adressen stemmer, det er ingen lenke å trykke på, og den ber deg gå til appen selv. Slik ser et godt varsel ut.">

<p class="cs-tf__claim">«Denne e-posten er ekte.»</p>

<div class="cs-tf__btns"><button class="cs-btn cs-btn--secondary" type="button" data-tf="true">Sant</button><button class="cs-btn cs-btn--secondary" type="button" data-tf="false">Usant</button></div>
</div>

:::notes
Ekte varsler ber deg ofte gå til appen eller nettsiden selv. Det er et godt tegn. Hvis du er usikker, gjør akkurat det: åpne appen og sjekk Konto. Er det ingenting der, var e-posten kanskje falsk likevel, men du har ikke tapt noe.
:::

---

<p class="cs-eyebrow">Ekte eller falsk?</p>

## Haster: faktura

<figure><img src="/assets/img/lessons/phishing-jakt/02-mail-faktura.svg" alt="E-post fra Kari Nilsen &lt;kari.nilsen.jobb@epost.example&gt; med emnet «Haster: faktura»." width="480" height="480"></figure>

:::notes
Les e-posten, og svar på neste lysbilde.
:::

---

<p class="cs-eyebrow">Sant eller usant?</p>

<div class="cs-tf" data-answer="false" data-why="Falsk. Kari bruker ikke jobbadressen sin, og hun haster med en betaling og er umulig å nå. Ring henne på nummeret du har.">

<p class="cs-tf__claim">«Denne e-posten er ekte.»</p>

<div class="cs-tf__btns"><button class="cs-btn cs-btn--secondary" type="button" data-tf="true">Sant</button><button class="cs-btn cs-btn--secondary" type="button" data-tf="false">Usant</button></div>
</div>

:::notes
Dette kalles direktørsvindel eller fakturasvindel. Svindleren later som en kollega eller sjef og ber om en rask betaling. Kjennetegnene er hastverk, en privat adresse, og at personen ikke kan nås. Ring alltid på et nummer du har fra før.
:::

---

<p class="cs-eyebrow">Plukk den fra hverandre</p>

## Finn de fire ==faretegnene==

<p>Trykk på alt som virker mistenkelig i e-posten.</p>

<p class="spot-count" data-spot-count>0 av 4 funnet</p>

<ul class="spot-list" data-spot-list></ul>

<div class="mail slide-visual" data-spot>

<div class="mail-head"><span class="mail-row"><span class="k">Fra</span><button class="hot" type="button" data-flag="Avsenderen er skatt-refusjon.example, ikke Skatteetatens egen adresse.">Skatteetaten &lt;refusjon@skatt-refusjon.example&gt;</button></span><span class="mail-row"><span class="k">Emne</span><span>Du har penger til gode</span></span></div>

<div class="mail-body"><p><button class="hot" type="button" data-flag="En etat som kjenner fødselsnummeret ditt, vet også hva du heter.">Hei skattyter,</button></p>

<p>Du har 4 812 kr til gode. <button class="hot" type="button" data-flag="Hastverk: ekte tilbakebetaling kommer automatisk og forsvinner ikke.">Kravet må bekreftes innen 48 timer.</button></p>

<p><button class="hot hot--btn" type="button" data-flag="Skatteetaten sender aldri lenker der du skal logge inn eller oppgi kortnummer for å få penger tilbake.">Hent pengene med kortet ditt</button></p></div>
</div>

:::notes
Penger til gode er en populær lokkemat, særlig på våren når skatteoppgjøret kommer. Ekte tilbakebetaling går automatisk til kontonummeret som er registrert hos Skatteetaten. Du skal aldri oppgi kortnummer for å få penger. Fant du ikke alle fire? Trykk på hver del av e-posten.
:::

---

## Sjekkliste

Kryss av etter hvert som du gjør dem. Vi husker det på denne enheten.

- Jeg har tatt alle fire e-postene<small>Og fått forklaringen på hver.</small>
- Jeg fant faretegnene i skatte-e-posten<small>Alle fire, eller lærte de jeg bommet på.</small>

:::notes
Hvor mange av de fire e-postene klarte du? Tre eller fire er veldig bra. Neste runde er mobilen: SMS, Vipps og BankID.
:::
