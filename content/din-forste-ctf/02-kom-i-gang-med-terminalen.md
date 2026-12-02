---
title: Kom i gang med terminalen
minutes: 20
status: review
goals:
- Bruke ls, cd, cat og ssh
---

<p class="cs-eyebrow">Din første CTF · steg 2 av 5 · ca. 20 min</p>

## Kom i gang med ==terminalen==

Terminalen er et vindu der du skriver kommandoer i stedet for å klikke. Den ser skummel ut, men du trenger bare ti kommandoer for å komme i gang.

![Piggen sitter ved PC-en](/assets/img/piggen/piggen-typing.svg)

:::notes
Alle CTF-er bruker terminalen. Den lar deg logge inn på andre maskiner, lese filer og kjøre verktøy. Du trenger bare den som følger med PC-en. Skriv kommandoene selv i stedet for å kopiere, da husker du dem bedre.
:::

---

<p class="cs-eyebrow">Åpne terminalen</p>

## Den har ==du allerede==

<ol class="cs-steps">
<li><span><b>Mac:</b> trykk Cmd + mellomrom, skriv «Terminal» og trykk Enter.</span></li>
<li><span><b>Windows:</b> åpne «Terminal» eller «PowerShell» fra Start-menyen. SSH er innebygd.</span></li>
<li><span><b>Linux:</b> trykk Ctrl + Alt + T i de fleste utgaver.</span></li>
<li><span><b>Chromebook eller ingen tilgang?</b> picoCTF har en terminal i nettleseren, kalt webshell.</span></li>
</ol>

:::notes
På Windows kan du også installere WSL, Windows Subsystem for Linux, som gir deg en ekte Linux-terminal. Det er nyttig senere, men ikke nødvendig nå. PowerShell har ssh innebygd, og det er det du trenger for Bandit.
:::

---

<p class="cs-eyebrow">De ti kommandoene</p>

## Ti kommandoer ==holder==

<figure><img src="/assets/img/lessons/din-forste-ctf/02-kommandoer.svg" alt="Ti kommandoer: ls lister filer, cd bytter mappe, pwd viser hvor du er, cat viser en fil, file sier hva en fil er, find leter etter filer, grep leter i tekst, ssh logger inn, man viser hjelp, exit avslutter." width="480" height="480"></figure>

:::notes
ls viser filene i mappen, ls -a viser også skjulte filer. cd mappe går inn i en mappe, cd .. går opp. pwd viser hvor du er. cat fil viser innholdet. file fil forteller hva slags fil det er. find leter etter filer etter navn, størrelse og mer. grep leter etter tekst i filer. ssh logger inn på en annen maskin. man kommando viser bruksanvisningen. exit logger ut.
:::

---

<p class="cs-eyebrow">Øvelse</p>

## Prøv på ==din egen PC==

<ol class="cs-steps">
<li><span><b>Skriv pwd</b> og trykk Enter. Det er hjemmemappen din.</span></li>
<li><span><b>Skriv ls</b> og se filene. Prøv ls -a.</span></li>
<li><span><b>Skriv cd Documents</b> eller cd Dokumenter, så pwd igjen.</span></li>
<li><span><b>Skriv cd ..</b> for å gå tilbake. Trykk Tab for å fullføre navn automatisk.</span></li>
</ol>

:::notes
Tab-tasten er terminalens beste venn. Skriv de første bokstavene i et fil- eller mappenavn og trykk Tab, så fullfører terminalen resten. Pil opp henter forrige kommando. Ctrl + C avbryter en kommando som henger. Disse tre triksene sparer deg for masse skriving.
:::

---

## Sjekkliste

Kryss av etter hvert som du gjør dem. Vi husker det på denne enheten.

- Jeg har åpnet terminalen<small>På Mac, Windows eller Linux.</small>
- Jeg har prøvd pwd, ls og cd<small>På min egen PC.</small>
- Jeg kjenner Tab, pil opp og Ctrl + C<small></small>

:::notes
Neste steg: logg inn på Bandit og løs de første nivåene.
:::
