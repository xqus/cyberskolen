# Velkomst-e-post (nye medlemmer og nyhetsbrev)

Ghost sends this email to every new free member. It is written in Ghost's own editor, so this file holds the copy, the images and the setup steps. Ghost does not read this folder.

- `png/` – the images to upload in Ghost (2× size, shown 600 px wide; the Piggen sign-off 120 px)
- `svg/` – their sources, composed from the illustration kit by `build.py`
- Rebuild: `python3 build.py <illustration-kit-dir> <repo-root>` then `node render.mjs` (needs Playwright)

## Set it up in Ghost

1. Ghost Admin → **Settings → Membership → Welcome emails**. Turn on the email for **free members** and click **Edit**.
2. **Subject:** `Velkommen til Cyberskolen`
3. Build the email from top to bottom as in the copy below. Images: type `/image` (or click **+** → Image) and upload the PNG, then add the alt text from the image's caption menu. Button: `/button`, text and link from below. Tip box: `/callout`.
4. Replace `https://DITT-NETTSTED` with the site address, for example `https://cyberskolen.no`.
5. Click **Send test email** and check it on the phone and in Gmail/Outlook. Then **Save**.

If the editor does not offer the `{first_name, "du"}` personalisation, write just `Hei!`.

## Copy

**Subject:** Velkommen til Cyberskolen

---

![Piggen vinker ved siden av et åpent brev](png/velkommen.png)
*Alt: Piggen vinker ved siden av et åpent brev: velkommen til Cyberskolen*

# Velkommen til Cyberskolen!

Hei {first_name, "du"}!

Så fint at du er med. Cyberskolen er et gratis kurs i digital sikkerhet for helt vanlige folk. Du trenger ingen forkunnskaper, bare litt nysgjerrighet.

Svindlerne er flinke, men du kan bli flinkere. Vi starter med det alle bør kunne, i korte leksjoner du tar i ditt eget tempo.

## Start med første leksjon

![En robot sender samme svindelmelding til tusenvis av mennesker. Én av dem er deg.](png/forste-leksjon.png)
*Alt: En robot sender samme svindelmelding til tusenvis av mennesker. Én av dem er deg, og Piggen blir overrasket.*

**Hvorfor akkurat deg?** «Jeg har ingenting å hente.» Det tror mange, og det er nettopp derfor svindlere lykkes. På ti minutter får du vite hva de egentlig er ute etter, og de tre vanligste måtene kontoer blir overtatt på.

**Button:** `Start første leksjon →` → `https://DITT-NETTSTED/grunnleggende/hvorfor-akkurat-deg/`

## Dette lærer du i Grunnleggende

![Fire ting du lærer: passord, totrinnsbekreftelse, svindel-e-post og oppdateringer](png/dette-laerer-du.png)
*Alt: Fire ting du lærer: passord, totrinnsbekreftelse, svindel-e-post og oppdateringer*

- Lage passord som holder, og la en passordbehandler huske dem
- Slå på totrinnsbekreftelse der det betyr mest
- Kjenne igjen svindel på e-post, SMS og telefon
- Holde mobil og PC oppdatert, og ta sikkerhetskopi før det smeller

8 leksjoner · ca. 2,5 timer til sammen · gratis

**Callout:** Et tips allerede nå: Vi ber deg aldri om passord, engangskoder eller BankID på e-post. Får du en e-post fra «Cyberskolen» som gjør det, er det svindel. Slett den.

Vi ses i første leksjon!

![Piggen jubler](png/piggen-hilsen.png)
*Alt: Piggen jubler. Width: small (120 px).*

Hilsen Piggen og Cyberskolen

*P.S. Jeg er Piggen, pinnsvinet som følger deg gjennom kurset. Når noe virker farlig, ruller jeg meg sammen og tenker meg om. Det skal du også lære.*
