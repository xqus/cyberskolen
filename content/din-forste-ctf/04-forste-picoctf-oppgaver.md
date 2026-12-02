---
title: Dine første picoCTF-oppgaver
minutes: 35
status: review
goals:
- Løse tre nybegynneroppgaver i picoCTF
---

<p class="cs-eyebrow">Din første CTF · steg 4 av 5 · ca. 35 min</p>

## Dine første ==picoCTF==-oppgaver

picoGym er picoCTF sin øvingssal med hundrevis av oppgaver. Du tar én fra web, én fra krypto og én fra forensics.

![Piggen har en idé](/assets/img/piggen/piggen-idea.svg)

:::notes
picoCTF er laget av Carnegie Mellon University for elever og nybegynnere. Oppgavene i picoGym er tidligere konkurranseoppgaver, sortert etter vanskelighetsgrad. Logg inn, gå til picoGym, og filtrer på kategori. Start med oppgavene som flest har løst.
:::

---

<p class="cs-eyebrow">Tre oppgaver</p>

## Én fra ==hver kategori==

<figure><img src="/assets/img/lessons/din-forste-ctf/04-picogym.svg" alt="Tre oppgaver i picoGym: Insp3ct0r, web, se på kildekoden. Mod 26, krypto, ROT13. Obedient Cat, generelt, les en fil." width="480" height="480"></figure>

:::notes
Søk på navnene i picoGym. Obedient Cat er den enkleste: last ned filen og se hva den inneholder. Mod 26 er et klassisk chiffer der hver bokstav er flyttet 13 plasser. Insp3ct0r handler om å se på kildekoden til en nettside, der flagget er delt i flere biter.
:::

---

<p class="cs-eyebrow">Tankemåten</p>

## Slik ==løser du== en oppgave

<ol class="cs-steps">
<li><span><b>Les oppgaven to ganger.</b> Navnet og teksten er ofte et hint.</span></li>
<li><span><b>Prøv det åpenbare først.</b> Åpne filen, se på siden, les kildekoden.</span></li>
<li><span><b>Søk på det du ikke forstår.</b> «ROT13», «view page source», «file signature».</span></li>
<li><span><b>Noter hva du prøvde.</b> Det hjelper deg når du står fast, og når du skal skrive writeup.</span></li>
</ol>

:::notes
De fleste nybegynneroppgaver handler om å kjenne et triks eller et verktøy. Du er ikke forventet å vite det på forhånd. Å søke er en del av oppgaven, og det er sånn eksperter jobber også. Hintene i picoGym er der for å brukes.
:::

---

<p class="cs-eyebrow">Hint</p>

## Når du ==står fast==

<ol class="cs-steps">
<li><span><b>Obedient Cat:</b> navnet er et hint. Hvilken av de ti kommandoene heter nesten det samme som et dyr?</span></li>
<li><span><b>Mod 26:</b> søk på ROT13. Det finnes nettsider som gjør det for deg, eller du kan bruke CyberChef.</span></li>
<li><span><b>Insp3ct0r:</b> høyreklikk på siden og velg «Vis sidekilde». Se også på filene siden laster inn, CSS og JavaScript.</span></li>
</ol>

:::notes
CyberChef (gchq.github.io/CyberChef) er et gratis verktøy som kan dekode og omforme tekst på hundrevis av måter. Det er laget av den britiske etterretningstjenesten GCHQ, og er populært i CTF-er. Dra inn «ROT13» fra listen til venstre og lim inn teksten.
:::

---

## Sjekkliste

Kryss av oppgavene du har løst.

- Generelt: Obedient Cat<small>Første flagg.</small>
- Krypto: Mod 26<small>ROT13.</small>
- Web: Insp3ct0r<small>Tre biter av flagget.</small>
- Jeg har notert hva jeg prøvde<small>På hver oppgave.</small>

:::notes
Tre flagg! Siste steg handler om hvordan du øver videre.
:::
