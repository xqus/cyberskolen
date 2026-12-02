---
title: Hva lakk egentlig?
minutes: 10
status: review
goals:
- Lese en lekkasjerapport og rangere funnene etter risiko
---

<p class="cs-eyebrow">Har du lekket? · steg 2 av 5 · ca. 10 min</p>

## Hva ==lakk== egentlig?

Ikke alle lekkasjer er like alvorlige. Et lekket passord haster. En lekket fødselsdato kan du ikke gjøre så mye med.

![Piggen tenker](/assets/img/piggen/piggen-think.svg)

:::notes
Under hver lekkasje på Have I Been Pwned står det hvilke typer data som lakk. Her lærer du å lese den listen og sortere hva som haster. Ta frem lekkasjeloggen fra forrige steg.
:::

---

<p class="cs-eyebrow">Sortér</p>

## Hva ==haster==?

<figure><img src="/assets/img/lessons/har-du-lekket/02-haster.svg" alt="To kolonner. Haster: passord, sikkerhetsspørsmål og kortnummer. Vær obs: telefon, adresse, fødselsdato, navn og IP-adresse." width="480" height="480"></figure>

:::notes
Passord og svar på sikkerhetsspørsmål kan brukes til å logge inn, så de må byttes med en gang. Kortnummer må sperres. Resten kan du ikke bytte, men det kan brukes til å lage troverdig svindel. En SMS som vet adressen din, virker mer ekte. Derfor står de under «Vær obs».
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## Sjekk deg selv

<p>En nettbutikk du handlet i for seks år siden lakk e-post, navn og passord. Du bruker ikke butikken lenger. Må du gjøre noe?</p>

<div class="cs-quiz" data-why="Riktig svar: B. Gamle passord fra lekkasjer prøves automatisk på e-post, bank og sosiale medier. Har du brukt det samme andre steder, må det byttes der.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Nei, det er så lenge siden</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">B</span><span>Ja, bytt passordet overalt der du har brukt det samme</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">C</span><span>Bare hvis du handler der igjen</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Dette kalles credential stuffing: svindlere tar lister med e-post og passord fra gamle lekkasjer og prøver dem på tusenvis av tjenester. Det spiller ingen rolle hvor gammel lekkasjen er, hvis passordet fortsatt er i bruk. Slett gjerne kontoen i butikken også.
:::

---

<p class="cs-eyebrow">Sant eller usant?</p>

<div class="cs-tf" data-answer="false" data-why="Usant. En hash er en slags kryptering av passordet, men svake og vanlige passord kan knekkes på kort tid. Bytt det likevel.">

<p class="cs-tf__claim">«Hvis Have I Been Pwned sier at passordet var «hashet», er det helt trygt.»</p>

<div class="cs-tf__btns"><button class="cs-btn cs-btn--secondary" type="button" data-tf="true">Sant</button><button class="cs-btn cs-btn--secondary" type="button" data-tf="false">Usant</button></div>
</div>

:::notes
Selskaper skal lagre passord som hasher, ikke som klartekst. Men gamle eller dårlige metoder kan knekkes raskt med vanlige datamaskiner, særlig for korte passord. Et langt, unikt passord i en god hash er vanskelig å knekke, men du vet sjelden hvilken metode selskapet brukte.
:::

---

## Sjekkliste

Kryss av etter hvert som du gjør dem. Vi husker det på denne enheten.

- Jeg har merket hva som haster i loggen<small>Passord, sikkerhetsspørsmål og kort.</small>
- Jeg vet hvorfor resten er verdt å huske<small>Det brukes til troverdig svindel.</small>

:::notes
Neste steg: sjekk passordene dine direkte.
:::
