---
title: Hva er en CTF?
minutes: 10
status: review
goals:
- Forklare hva en CTF er og hvorfor den er lovlig
---

<p class="cs-eyebrow">Din første CTF · steg 1 av 5 · ca. 10 min</p>

## Hva er en ==CTF==?

CTF står for capture the flag. Du løser sikkerhetsoppgaver i lovlige øvingsmiljøer, og belønningen er et flagg: en hemmelig tekst som beviser at du klarte det.

![Piggen med hvit hatt](/assets/img/piggen/piggen-whitehat.svg)

:::notes
CTF-er er den vanligste måten å lære praktisk sikkerhet på, og mange som jobber med sikkerhet startet her. Det finnes konkurranser med lag og premier, og øvingssider som er åpne hele året. I denne workshopen bruker du to av de mest kjente: Bandit fra OverTheWire og picoCTF fra Carnegie Mellon University.
:::

---

<p class="cs-eyebrow">Slik virker det</p>

## Finn ==flagget==

<figure><img src="/assets/img/lessons/din-forste-ctf/01-flagg.svg" alt="En terminal viser flagget picoCTF{f0rst3_fl4gg}. Under: fire kategorier, web, krypto, forensics og generelt. Finn flagget, lever det inn." width="480" height="480"></figure>

:::notes
Et flagg er en tekst i et fast format, for eksempel picoCTF{...}. Du leverer det inn på nettsiden og får poeng. Oppgavene er delt i kategorier: web handler om nettsider, krypto om koder og chiffer, forensics om å finne spor i filer, og generelt om alt annet. De fleste øvingssider er «jeopardy»-stil: en tavle med oppgaver du velger fritt fra.
:::

---

<p class="cs-eyebrow">Reglene</p>

## Tre ==regler==

<div class="cs-callout cs-callout--warn"><span class="cs-callout__icon" aria-hidden="true">!</span><div><p class="cs-callout__title">Bare i øvingsmiljøet</p><p>Alt du lærer her, gjør du bare på systemer som er laget for det, eller som du eier selv. Å prøve det samme på andres nettsider eller nettverk uten lov er ulovlig, også «bare for å se».</p></div></div>

<ol class="cs-steps">
<li><span><b>Bandit og picoCTF</b> er laget for å bli angrepet. Der er det lov.</span></li>
<li><span><b>Ikke del flagg og passord</b> fra øvingssidene. Det ødelegger for andre.</span></li>
<li><span><b>Står du fast,</b> les hint, søk og prøv igjen. Det er sånn alle lærer.</span></li>
</ol>

:::notes
Datainnbrudd er straffbart etter straffeloven paragraf 204, også om du ikke gjør skade. Øvingsmiljøene gir deg eksplisitt lov. De fleste CTF-sider ber også om at du ikke publiserer løsninger på oppgaver som er i en pågående konkurranse. Writeups for gamle oppgaver er vanlige, og en fin måte å lære på.
:::

---

<p class="cs-eyebrow">Sant eller usant?</p>

<div class="cs-tf" data-answer="false" data-why="Usant. Uten lov fra eieren er det ulovlig, selv om du ikke gjør skade. Mange selskaper har egne programmer for å melde fra om hull.">

<p class="cs-tf__claim">«Hvis du finner et sikkerhetshull på en ekte nettside, er det greit å teste det litt for å se om det virker.»</p>

<div class="cs-tf__btns"><button class="cs-btn cs-btn--secondary" type="button" data-tf="true">Sant</button><button class="cs-btn cs-btn--secondary" type="button" data-tf="false">Usant</button></div>
</div>

:::notes
Mange selskaper har et «responsible disclosure»-program eller en security.txt-fil som forteller hvordan du melder fra om sikkerhetshull. Noen betaler til og med for funn, det kalles bug bounty. Men regelen er den samme: les reglene først, og hold deg innenfor dem.
:::

---

## Sjekkliste

Kryss av etter hvert som du gjør dem. Vi husker det på denne enheten.

- Jeg vet hva et flagg er<small>Og hvordan det leveres.</small>
- Jeg kjenner reglene<small>Bare i øvingsmiljøet.</small>
- Jeg har laget en gratis konto på picoCTF<small>picoctf.org.</small>

:::notes
Neste steg: terminalen, verktøyet du trenger mest.
:::
