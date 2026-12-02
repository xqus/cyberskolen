---
title: "Phishing: kjenn igjen svindel-e-post"
minutes: 25
status: review
goals:
  - "Kjenne igjen fem tegn på en svindel-e-post"
  - "Sjekke hvor en lenke egentlig går før du klikker"
  - "Melde fra om phishing riktig"
---

<p class="cs-eyebrow">Grunnleggende · leksjon 5 · ca. 25 min</p>

## Ikke bit på ==kroken==

Phishing er e-poster som later som de kommer fra noen du stoler på. Målet er å få deg til å klikke, logge inn eller betale.

![Piggen holder en mistenkelig e-post](/assets/img/piggen/piggen-mail.svg)

:::notes
Phishing uttales «fisjing», og navnet kommer fra engelsk «fishing». Svindleren kaster ut agn og håper at noen biter. Det er den vanligste måten folk blir lurt på nett. Den gode nyheten er at nesten alle falske e-poster har de samme kjennetegnene. Når du har lært dem, ser du dem overalt.
:::

---

<p class="cs-eyebrow">Etter denne leksjonen</p>

## Dette kan du om tjuefem minutter

<ol class="cs-goals">
<li><span><b>Kjenne igjen fem faretegn</b> i en svindel-e-post.</span></li>
<li><span><b>Sjekke hvor en lenke går</b> før du klikker på den.</span></li>
<li><span><b>Melde fra riktig</b>, og vite hva du gjør hvis du allerede har klikket.</span></li>
</ol>

:::notes
Svindel-e-poster blir stadig bedre. Mange har ikke lenger skrivefeil, og noen er laget med kunstig intelligens. Derfor lærer du ikke å se etter dårlig norsk, men etter det svindleren vil at du skal gjøre. Det er vanskeligere for dem å skjule.
:::

---

<p class="cs-eyebrow">Begrep</p>

## Svindleren later som

<p>En phishing-e-post utgir seg for å være fra banken, Posten, en nettbutikk, jobben eller en venn. Den vil at du skal handle raskt, før du rekker å tenke.</p>

<figure><img src="/assets/img/lessons/grunnleggende/05-piggen-sjekker-innboksen.svg" alt="Piggen undersøker innboksen med forstørrelsesglass for å finne den falske e-posten." width="800" height="450"></figure>

:::notes
Avsenderen kan skrive hvilket navn som helst i «Fra»-feltet, akkurat som du kan skrive hva som helst som avsender på en konvolutt. Logoer og farger kan kopieres fra den ekte nettsiden på sekunder. Derfor kan du ikke stole på hvordan en e-post ser ut. Du må se på hva den vil at du skal gjøre, og hvor den vil sende deg.
:::

---

<p class="cs-eyebrow">Fem faretegn</p>

## Slik ser en ==falsk== e-post ut

<figure><img src="/assets/img/lessons/grunnleggende/05-fem-faretegn.svg" alt="En falsk e-post fra «Fjordbanken» med fem faretegn merket: feil avsender, generell hilsen, hastverk og trussel, en knapp til innlogging og et farlig vedlegg." width="800" height="450"></figure>

:::notes
Én: avsenderadressen hører ikke til banken. Se på det som står etter krøllalfa. To: «Kjære kunde» i stedet for navnet ditt. Tre: hastverk og trusler, som «innen 24 timer». Fire: en knapp som vil at du skal logge inn. Fem: et vedlegg som er et program forkledd som PDF, her med .exe til slutt. Ett tegn alene er ikke bevis, men to eller flere er en sterk advarsel.
:::

---

<blockquote class="cs-statement"><p>Hastverk er det <span class="cs-mark">største</span> faretegnet.</p><cite>Piggens regel nr. 5</cite></blockquote>

:::notes
Nesten all svindel prøver å stresse deg: kontoen stenges, pakken returneres, du får bot, du har vunnet noe, men bare i dag. Når du føler at du må gjøre noe med en gang, er det akkurat da du skal stoppe. Seriøse selskaper gir deg tid, og de truer ikke på e-post.
:::

---

<p class="cs-eyebrow">Sjekk lenken</p>

## Hold over, ikke ==klikk==

<p>På PC: hold musepekeren over lenken og se nederst i vinduet. På mobil: trykk og hold på lenken til adressen vises.</p>

<figure><img src="/assets/img/lessons/grunnleggende/05-hold-over-lenken.svg" alt="Musepekeren holdes over en lenke i en e-post. Nederst i vinduet vises den ekte adressen, pakke-sporing.example." width="800" height="450"></figure>

:::notes
Teksten i en lenke kan være hva som helst. Den ekte adressen ser du først når du holder over eller trykker og holder. Les den bakfra: finn den første enkle skråstreken etter https://, og se på ordet rett foran, med endelsen. Det er nettstedet du havner på. Her er det pakke-sporing.example, ikke Posten eller noe annet du kjenner.
:::

---

<p class="cs-eyebrow">Øvelse</p>

## Finn de fire faretegnene

<p>Trykk på alt som virker mistenkelig i e-posten.</p>

<p class="spot-count" data-spot-count>0 av 4 funnet</p>

<ul class="spot-list" data-spot-list></ul>

<div class="mail slide-visual" data-spot>

<div class="mail-head"><span class="mail-row"><span class="k">Fra</span><button class="hot" type="button" data-flag="Avsenderen er strommeflix-konto.example. Den ekte tjenesten sender ikke fra en slik adresse.">StrømmeFlix &lt;noreply@strommeflix-konto.example&gt;</button></span><span class="mail-row"><span class="k">Emne</span><span>Betalingen din feilet</span></span></div>

<div class="mail-body"><p>Hei,</p>

<p>Vi klarte ikke å trekke månedsbeløpet. <button class="hot" type="button" data-flag="Trussel og frist: du skal handle før du rekker å tenke.">Oppdater kortet innen 48 timer, ellers stenges abonnementet.</button></p>

<p><button class="hot hot--btn" type="button" data-flag="Knappen sender deg til en side som vil ha kortnummeret ditt. Logg heller inn i appen selv.">Oppdater betalingskort</button></p>

<p><button class="hot" type="button" data-flag="Et vedlegg med .html åpner en falsk innloggingsside rett på maskinen din.">Vedlegg: faktura-november.html</button></p></div>
</div>

:::notes
Fant du alle fire? Avsenderadressen, trusselen med frist, knappen som vil ha kortnummeret og vedlegget. Legg merke til at e-posten er på godt norsk og ikke har skrivefeil. Det er ikke lenger noe tegn på at den er ekte. Er du usikker på om betalingen virkelig feilet, åpner du appen eller skriver adressen til tjenesten selv.
:::

---

<p class="cs-eyebrow">Hva ville du gjort?</p>

## En e-post fra «sjefen»

<p>Du får en e-post fra sjefens navn: «Er du ledig? Trenger at du kjøper fem gavekort til kunder. Haster, sitter i møte, kan ikke ringe.»</p>

<div class="cs-quiz" data-why="Riktig svar: C. Ta kontakt med sjefen på en annen måte enn e-posten, for eksempel på telefon eller i jobbchatten. Gavekort er en klassisk svindel fordi de er umulige å spore.">

<ul class="cs-choices">
<li><button class="cs-choice" type="button"><span class="cs-choice__key">A</span><span>Kjøper gavekortene. Sjefen har det travelt.</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button"><span class="cs-choice__key">B</span><span>Svarer på e-posten og spør om det stemmer</span><span class="cs-choice__result"></span></button></li>
<li><button class="cs-choice" type="button" data-correct><span class="cs-choice__key">C</span><span>Sjekker med sjefen på telefon eller i jobbchatten</span><span class="cs-choice__result"></span></button></li>
</ul></div>

:::notes
Denne typen svindel kalles direktørsvindel. Svindleren bruker sjefens navn og en adresse som ligner, og kombinerer autoritet med hastverk. Svarer du på e-posten, svarer svindleren selv. Den eneste trygge sjekken er en kanal du har fra før. Ingen seriøs sjef blir sur fordi du dobbeltsjekker en uvanlig forespørsel om penger.
:::

---

<p class="cs-eyebrow">Slik gjør du</p>

## Meld fra riktig

<ol class="cs-steps">
<li><span><b>Ikke klikk og ikke svar.</b> Svarer du, vet svindleren at adressen din er i bruk.</span></li>
<li><span><b>Meld e-posten som phishing eller søppelpost</b> i e-postappen. Da lærer filteret.</span></li>
<li><span><b>Fortell den som blir etterlignet.</b> Mange banker og selskaper har en egen adresse for å melde svindel på nettsiden sin.</span></li>
<li><span><b>Slett e-posten.</b> Har du tapt penger, gå videre til neste lysbilde.</span></li>
</ol>

:::notes
De fleste e-postapper har en knapp for å melde phishing eller søppelpost, ofte under de tre prikkene. Bruk den i stedet for bare å slette. Gjelder det jobben, si fra til IT eller sjefen. Det er ikke flaut, og det kan stoppe at kolleger blir lurt av samme e-post.
:::

---

<p class="cs-eyebrow">Hvis det har skjedd</p>

## Har du klikket eller logget inn?

<ol class="cs-steps">
<li><span><b>Har du gitt bort kortnummer eller BankID?</b> Ring banken med en gang på nummeret bak på kortet eller i appen. De har åpent hele døgnet.</span></li>
<li><span><b>Har du skrevet inn et passord?</b> Bytt det med en gang, og alle andre steder du har brukt det.</span></li>
<li><span><b>Har du åpnet et vedlegg?</b> Koble maskinen fra nettet og få hjelp.</span></li>
<li><span><b>Har du tapt penger?</b> Anmeld det til politiet på politiet.no.</span></li>
</ol>

:::notes
Det skjer med svært mange, også med folk som jobber med sikkerhet. Det viktigste er å handle fort og ikke la skam stoppe deg. Jo raskere banken får vite det, jo større er sjansen for å stoppe en betaling. Leksjonen «Hjelp, jeg er hacket!» i Cyberhygiene-kurset går grundigere gjennom hva du gjør.
:::

---

<p class="cs-eyebrow">Husk dette</p>

## Tre ting å ta med deg

<ul class="cs-takeaways">
<li>Hastverk, trusler og «logg inn her» er de sterkeste faretegnene.</li>
<li>Hold over lenken og les adressen bakfra. Eller enda bedre: gå til tjenesten selv.</li>
<li>Har du bitt på? Handle fort, og ring banken hvis det gjelder penger.</li>
</ul>

<div class="cs-speech"><img class="cs-speech__piggen" src="/assets/img/piggen/piggen-detective.svg" alt=""><p class="cs-speech__bubble">Ikke spør om e-posten ser ekte ut. Spør hva den vil at du skal gjøre.</p></div>

:::notes
Svindlere bruker ikke bare e-post. Neste leksjon handler om de samme triksene på SMS og telefon, der de ofte er enda mer pågående. Det du har lært her, gjelder der også: hastverk er et faretegn, og du sjekker alltid på egen hånd.
:::

---

## Sjekkliste

Gjør disse i dag. Vi husker hva du har krysset av på denne enheten.

- Finn knappen for å melde phishing i e-postappen din<small>Ofte under de tre prikkene ved en e-post.</small>
- Øv på å holde over en lenke i en ekte e-post<small>På mobil: trykk og hold. Ikke slipp for tidlig.</small>
- Legg nummeret til bankens sperretjeneste inn i kontaktene<small>Det står bak på kortet eller i nettbanken.</small>
- Lag bokmerker for banken og tjenestene du bruker mest<small>Bruk dem i stedet for lenker i e-poster.</small>

:::notes
Sjekklisten er det viktigste i leksjonen: kunnskap hjelper først når du bruker den. Bankens nummer i kontaktene er gull verdt den dagen noe skjer, fordi du da slipper å lete. Avkrysningene lagres bare på denne enheten, så du kan komme tilbake hit og fortsette der du slapp.
:::
