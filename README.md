# Vedøy Growth

> **Hovedversjon av Growth:** [vedoystudio.no/studio](https://www.vedoystudio.no/studio) eies av [leandervedoy/Vedoy-Studio](https://github.com/leandervedoy/Vedoy-Studio). Dette er et separat Growth-prosjekt som ikke oppdaterer hovedsiden automatisk. Nye endringer i Studio-dashboardet skal legges i Vedoy-Studio-repoet.

Vedøy Growth er en fullstack Next.js-arbeidsflate for små og mellomstore virksomheter. Innlogging, virksomhetsprofil, team, roller, dashboard-oppsett, notater, booking, kalender, timeregistrering og Vedøy Blogg lagres i Supabase.

## Lokal oppstart

1. Kopier `.env.example` til `.env.local` og fyll inn Supabase-verdiene.
2. Kjør hele `supabase/schema.sql` i Supabase SQL Editor på et nytt prosjekt. På eksisterende produksjon er migrasjonene allerede kjørt.
3. Installer og start:

```powershell
npm.cmd install
npm.cmd run dev
```

Åpne [http://localhost:3000](http://localhost:3000).

## Produksjon på Vercel

Legg variablene fra `.env.example` inn under Vercel → Project Settings → Environment Variables. Bare `NEXT_PUBLIC_*` kan være synlige i nettleseren. `SUPABASE_SERVICE_ROLE_KEY`, Shopify-token og Instagram-token skal alltid være server-only.

Etter at miljøvariabler endres må appen redeployes.

## Hva som virker uten leverandørnøkler

- Supabase registrering og innlogging
- virksomhetsprofil og onboarding
- lagring av dashboard-moduler og private notater
- teamoversikt og roller
- booking, kalender og timeregistrering
- Vedøy Blogg med utkast og publisering

Ansattinvitasjoner krever `SUPABASE_SERVICE_ROLE_KEY`. Shopify og Instagram viser en ærlig frakoblet tilstand frem til de respektive servernøklene er satt.

## Google Analytics og Search Console

Growth bruker én server-side Google service account. Sett `GOOGLE_SERVICE_ACCOUNT_EMAIL` og `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` i Vercel, aktiver Google Analytics Data API og Search Console API i samme Google Cloud-prosjekt, og gi service account-adressen Viewer-tilgang i kundens GA4-egenskap og tilgang i Search Console.

Kunden legger bare inn:

- numerisk GA4 Property ID fra Analytics → Admin → Property details
- Search Console-egenskapen nøyaktig som Google viser den, for eksempel `sc-domain:example.no` eller `https://example.no/`

Measurement ID som starter med `G-` brukes til installasjon av Google-taggen, men er ikke Property ID-et Data API-et trenger.

## Nettsidestatus og varsler

Kjør nyeste `supabase/schema.sql` for tabellen `website_status_checks`. Dashboardet lagrer oppetid, responstid og score ved hver kontroll. E-postvarsler krever `RESEND_API_KEY`, en verifisert avsender i `ALERT_FROM_EMAIL`, varsele-post og terskel i nettsidetilkoblingen.

## Vedøy-biblioteker

Åpne Vedøy-biblioteker vises på `/libraries`. Første pakke ligger i `packages/vedoy-calender` og inneholder booking-adapter, konfliktkontroll, ledige tider og ICS-eksport.

```powershell
npm.cmd --prefix packages/vedoy-calender test
```

## Sikkerhet

Growth-tabellene har Row Level Security og minimale database-grants. Brukere får bare tilgang til egen virksomhet. Bloggartikler kan administreres av Growth-eiere, mens bare publiserte artikler er offentlig lesbare.

Ikke legg hemmelige nøkler i Git, chat, klientkode eller `localStorage`.
# Shopify-integrasjon

Vedøy Growth bruker Shopifys offisielle Node API-bibliotek og OAuth for å koble til én eller flere kundebutikker. Prisma-startmalen brukes ikke som en ekstra applikasjon eller database; Growth beholder Supabase som felles datalag.

Opprett en app i Shopify Dev Dashboard og legg inn callback-adressen `https://growth.vedoy.store/api/shopify/callback`.

Legg disse hemmelige servervariablene i `.env.local` og i Vercel:

```env
SHOPIFY_API_KEY=
SHOPIFY_API_SECRET=
SHOPIFY_TOKEN_ENCRYPTION_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

`SHOPIFY_TOKEN_ENCRYPTION_KEY` bør være en tilfeldig verdi på minst 32 tegn. Ingen av variablene skal prefikses med `NEXT_PUBLIC_`.

I Growth åpner du **Tilkoblinger → Shopify**, legger inn `.myshopify.com`-domenet og velger **Koble sikkert med Shopify**. Kunden godkjenner lesetilgang til ordre og analyse. Dashboardet kan vise valgt butikk eller samlet statistikk for alle tilkoblede butikker.

### Hva Shopify-tallene betyr

- **Netto betalt** er `netPaymentSet.shopMoney`: mottatte betalinger minus refusjoner, før gebyrer, for ordre **opprettet siste 30 døgn**, inklusive betalt frakt og avgifter. Dette er ikke regnskapsomsetning, netto bankoppgjør eller en transaksjonsrapport for betalinger datert i perioden. Testordre og kansellerte ordre er utelatt, også når en kansellert ordre har en betaling som ennå ikke er refundert. Ubetalte ordre kan inngå i antallet med null netto betaling.
- Hele den faste datoperioden pagineres. Ved feil, tidsavbrudd, ugyldig beløp eller sidegrense returneres ingen totalsum for den butikken. Grensene er 25 sekunder og 100 sider à 250 ordre; større volumer krever bakgrunnssynk. En måling kan endres etter refusjoner og er ikke et historisk regnskapssnapshot.
- Butikker med forskjellige valutaer vises separat. Ingen valutakurs antas. Dersom en butikk feiler, er samlede beløp og ordreantall ukjente; de tilgjengelige butikkene merkes som delvis datagrunnlag.
- Forlatte utsjekkinger og konvertering er **ikke målt**. API-et returnerer `null` for forlatte utsjekkinger. Daglig historikk vises først når en ekte tidsserie er koblet til.

Kilder: [Shopify Order (2026-01)](https://shopify.dev/docs/api/admin-graphql/2026-01/objects/Order#field-Order.fields.netPaymentSet) og [GraphQL-paginering](https://shopify.dev/docs/api/usage/pagination-graphql).

Kjør regresjonstestene med Node.js 22.18 eller nyere (Node 24 anbefales):

```sh
npm run test:shopify
```

Testene bruker deterministiske API-svar og krever ingen Shopify- eller Supabase-nøkler. Kjør `npm ci` først for SDK-testene. De dekker mer enn én side med ordre, refusjoner, ekskluderinger, feil/tidsgrenser, ukjente målinger og forskjellige valutaer.

### Gjennomgang 29. oktober 2026

- 29 automatiserte tester bestått på Node 24.22.1, inkludert den installerte Shopify-SDK-en med simulert HTTP 401/403/429/500 og GraphQL-feil. Dette er ikke live-integrasjonstester.
- `npm ci --ignore-scripts --no-audit --no-fund` og full `npm run build` bestått. npm-låsefilen er synkronisert; en Map-iterator i den nye modulen er rettet for prosjektets ES5 TypeScript-target.
- Mislykket oppdatering skjuler tidligere Shopify-tall med et tydelig varsel. Databasefeil returneres som 503, og ugyldig butikkfilter som 400, i stedet for å vise misvisende tilkoblingsstatus eller måle alle butikker.
- En autorisert, skrivebeskyttet Shopify-kobling kjørte målespørringen over tre sider med én ordre per side. Resultatet ble kontrollert mot en samlet forespørsel og kjørt gjennom beregningsmodulen lokalt. Ingen ordre eller kundedata ble endret; ingen butikkdata eller tokens er inkludert i repositoryet.
- Denne live-kontrollen brukte en separat Shopify-kobling. Growths OAuth, token-dekryptering, Supabase-tilkobling, produksjonsrettigheter og hele `/api/shopify`-flyten er fortsatt ikke verifisert med autentisert Growth-bruker. API-versjonen til koblingen kunne ikke velges; SDK-testen kontrollerer eksplisitt `2026-01`.
- Live-utvalget inneholdt ingen testordre, kanselleringer eller refusjonstilfeller. Disse, flervaluta og API-feil er kun verifisert med simulerte svar. Pagineringen er heller ikke en transaksjonell snapshot-lesing: refusjoner kan endre eldre sider mens innhentingen pågår.
- Installasjonen varslet om sikkerhetsproblemer i eksisterende Next.js 14.2.15 og tar-avhengigheter. Avhengighetsoppgradering og autentisert ende-til-ende-test gjenstår før produksjonsgodkjenning. Ingen merge eller produksjonsutrulling ble gjort som del av gjennomgangen.

