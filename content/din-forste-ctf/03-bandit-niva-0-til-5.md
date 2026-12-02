---
title: Bandit nivå 0–5
minutes: 40
status: review
goals:
- Løse de første nivåene i OverTheWire Bandit
---

<p class="cs-eyebrow">Din første CTF · steg 3 av 5 · ca. 40 min</p>

## Bandit, nivå ==0 til 5==

Bandit er en øvingsserver som er laget for å lære terminalen. Hvert nivå skjuler passordet til neste. Du finner det, logger inn som neste bruker, og fortsetter.

![Piggen med forstørrelsesglass](/assets/img/piggen/piggen-detective.svg)

:::notes
Bandit drives av OverTheWire, og har vært brukt av nybegynnere i mange år. Hvert nivå har en beskrivelse på overthewire.org/wargames/bandit. Les den først. Hintene ligger i «Les mer» på hvert nivå, i trinn. Åpne bare så mange som du trenger. Svarene finner du selv.
:::

---

<p class="cs-eyebrow">Logg inn</p>

## Nivå 0: ==logg inn==

<figure><img src="/assets/img/lessons/din-forste-ctf/03-ssh.svg" alt="Terminalen: ssh bandit0@bandit.labs.overthewire.org -p 2220. Passordet er bandit0. Så er du inne." width="480" height="480"></figure>

:::notes
Kommandoen betyr: logg inn som brukeren bandit0 på maskinen bandit.labs.overthewire.org, via port 2220. Svar «yes» når den spør om du stoler på maskinen. Passordet for nivå 0 er bandit0. Du ser ingenting mens du skriver passordet, det er normalt. Skriv exit for å logge ut.
:::

---

<p class="cs-eyebrow">Nivå 0 → 1</p>

## Finn passordet ==i hjemmemappen==

<p>Passordet til nivå 1 ligger i en fil i hjemmemappen. Logg så inn med <code>ssh bandit1@…</code> og passordet du fant.</p>

:::notes
Hint 1: Hvilken kommando viser filene i mappen du står i?

Hint 2: Når du har funnet filen, hvilken kommando viser innholdet?

Hint 3: Kopier passordet nøyaktig. Logg ut med exit og logg inn igjen som bandit1.
:::

---

<p class="cs-eyebrow">Nivå 1 → 2</p>

## En fil med ==et rart navn==

<p>Filen heter bare <code>-</code>. Prøv å vise den, og se hva som skjer.</p>

:::notes
Hint 1: Mange kommandoer tolker - som «les fra tastaturet», ikke som et filnavn. Derfor henger kommandoen. Avbryt med Ctrl + C.

Hint 2: Kan du fortelle kommandoen hvor filen er, i stedet for bare navnet? Mappen du står i heter . (punktum).

Hint 3: Søk på «dashed filename» hvis du står fast.
:::

---

<p class="cs-eyebrow">Nivå 2 → 3</p>

## Mellomrom ==i filnavnet==

<p>Nå har filnavnet mellomrom. Terminalen tror at hvert ord er et eget filnavn.</p>

:::notes
Hint 1: Hvordan kan du si at flere ord hører sammen? Tenk på anførselstegn.

Hint 2: Tab-tasten fullfører navnet for deg, og legger til det som trengs.

Hint 3: Begynner navnet med bindestreker, trenger du kanskje trikset fra forrige nivå også.
:::

---

<p class="cs-eyebrow">Nivå 3 → 4</p>

## En ==skjult== fil

<p>Passordet ligger i en skjult fil i mappen <code>inhere</code>.</p>

:::notes
Hint 1: Gå inn i mappen med cd.

Hint 2: I Linux er filer som starter med punktum skjult. ls viser dem ikke uten et ekstra valg.

Hint 3: Se tilbake på listen over de ti kommandoene i forrige steg.
:::

---

<p class="cs-eyebrow">Nivå 4 → 5</p>

## Bare én fil ==kan leses==

<p>Mappen har mange filer, men bare én inneholder vanlig tekst.</p>

:::notes
Hint 1: Hvilken kommando forteller hva slags fil noe er?

Hint 2: Du kan sjekke mange filer på én gang med en stjerne, for eksempel ./*

Hint 3: Se etter «ASCII text» i svaret.
:::

---

<p class="cs-eyebrow">Nivå 5 → 6</p>

## Finn filen ==på egenskapene==

<p>Nivå-beskrivelsen sier hvor stor filen er, og at den kan leses og ikke kjøres. Bruk det.</p>

:::notes
Hint 1: find kan lete etter filer med en bestemt størrelse. Se man find og let etter -size.

Hint 2: Størrelser i bytes skrives med c etter tallet.

Hint 3: Du kan kombinere flere krav i samme find-kommando.
:::

---

## Sjekkliste

Kryss av nivåene du har klart.

- Nivå 0: logget inn<small>ssh bandit0@…</small>
- Nivå 1<small></small>
- Nivå 2<small></small>
- Nivå 3<small></small>
- Nivå 4<small></small>
- Nivå 5<small></small>

:::notes
Godt jobbet! Mange stopper på nivå 2 eller 3. Kommer du deg til nivå 5, har du lært de viktigste grepene i terminalen. Bandit har over 30 nivåer. Fortsett gjerne når du vil, men gå først videre til picoCTF i neste steg.
:::
