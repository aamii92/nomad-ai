# Nexus AI 🌿

Нийгмийн инновацийн уралдаан 2026-д зориулсан бие даасан соёлын аялал жуулчлалын туршилтын бүтээгдэхүүн. Polaris AI-ийн өмнөх Nomad MVP-ээс тусгаарласан; үндсэн гангийн төсөлд өөрчлөлт оруулахгүй.

## Үндсэн боломж

- 21 аймгийн 63 Монгол–Англи хэл дээрх жишээ аялал, хоёр хэлээр хайлт, шүүлт, сонирхсон аяллаа хадгалах.
- Офлайн ажиллах интерактив газрын зураг: аймгийн ойролцоо байршлаар шүүх, төлөвлөгч рүү шилжих. Аймгийн хил, зам, бодит өрхийн координатыг харуулахгүй.
- Малчин өрхийн аяллын санал болон уламжлалт мэдлэгийн зөвшөөрөлтэй ноорог.
- 1–3 хоногийн аяллын зөвлөмж: сонгосон нөхцөл, сонирхол, Gemini каталогийн эрэмбэлэлт, дүрмийн fallback.
- PWA offline (суулгасны дараа статик каталог, төлөвлөгч, ноорог).
- Гар утас, таблет, desktop-д зохицсон нүүдлийн соёлоос сэдэвлэсэн шинэ дизайн. Hero зураг нь зохиомол, бодит өрхийн зураг биш.

## Локал ажиллуулах

Node.js 22 буюу түүнээс шинэ хувилбар.

```bash
npm ci
npm test
npm run build
npm run dev
```

[http://localhost:3000](http://localhost:3000) хаягаар нээнэ.

Gemini түлхүүртэй турших: `GEMINI_API_KEY=...`-ийг зөвхөн серверийн орчинд тохируулна. Хэзээ ч GitHub-д commit хийхгүй. Түлхүүргүй үед дүрэмд суурилсан зөвлөмж гарна.

## Vercel

Шинэ репозиторийг **Add New → Project → Import Git Repository**-гоор импортлоно. Repo root-ийг хэвээр үлдээнэ; `vercel.json` нь `public` статик гаргалт болон `api/nomad-plan.js` serverless функцийг тохируулна. Project Settings → Environment Variables-д Gemini түлхүүрийг сервер талд тохируулж redeploy хийнэ.

- `GEMINI_API_KEY` — optional
- `GEMINI_MODEL` — optional, default: `gemini-flash-latest`

## Хязгаарлалт

Энэ нь prototype/MVP: жишээ аяллууд бодит өрх, захиалгын үйлчилгээг төлөөлөхгүй. Хадгалсан өгөгдөл зөвхөн төхөөрөмжид байна; серверийн бүртгэл, төлбөр, синк, нээлттэй нийтлэх боломж байхгүй. Уламжлалт мэдлэгийг өв тээгчээр баталгаажуулах хэрэгтэй. Цаг агаар, гангийн шинэ өгөгдлийг одоогоор автоматаар ашиглахгүй. Төлөвлөгөө нь аюулгүй байдал, бодит боломжийг баталгаажуулахгүй.


## Өгөгдлийн эх сурвалж

- Аймгийн ойролцоо координат: [Open Admin Data — Mongolia administrative divisions](https://github.com/open-admin-data/mongolia-administrative-divisions/blob/master/data/all-flat.csv), CC BY 4.0. 21 аймгийг сонгож, Улаанбаатар хотыг аймгийн жагсаалтаас хассан. Координатыг газрын зурагт проекцлон ашигласан.
- Улсын хялбарчилсан дүрс: [johan/world.geo.json — MNG.geo.json](https://github.com/johan/world.geo.json/blob/master/countries/MNG.geo.json), Unlicense. Зөвхөн тойм зураг, навигаци биш.
- Аяллын сэдвийн лавлагаа: [Mongolia Tourism](https://www.mongolia.travel/first-time-traveler), [Mongolia's 21 provinces](https://betravel.mn/about-mongolia/). Үйл ажиллагааны хоёр хэлний тайлбарыг шинээр боловсруулсан; бодит аяллын нийлүүлэгч, үнэ, цагийн хуваарь, баталгаатай боломж биш. Өв тээгч, орон нутгийн хөтөчтэй урьдчилан нягтална.


## Nexus AI accounts (Supabase)
The public catalog, heritage, map and planner remain guest-accessible and work offline. Saving favorites or itineraries, viewing My Trips, and editing profiles require an authenticated online session. Private records live in Supabase, not the PWA cache. Existing local-only favorite/plan records are not uploaded automatically. Host and heritage story drafts remain local as before.

### Configure Preview first
1. Create/select a Supabase project and run `supabase/migrations/001_nexus_accounts.sql` once in its SQL Editor. It creates two tables with owner-only Row Level Security. Test with two separate accounts.
2. Enable Email/password and email confirmation in Authentication → Providers. Set password minimum to at least 8. Configure SMTP and confirmation email delivery for real users.
3. In Google Cloud Console create a Web OAuth client. Add the exact callback URL displayed by Supabase's Google provider (typically `https://<project-ref>.supabase.co/auth/v1/callback`) to Authorized redirect URIs. Enable Google in Supabase and configure the client ID and secret **there**, not in Vercel or Git.
4. In Supabase Authentication → URL Configuration, set the intended public Site URL and add the exact branch Preview origin with trailing slash, plus `http://localhost:3000/` for local tests. Add the production origin only when approving release. Email confirmation and Google PKCE use the origin that initiated sign-in; open confirmation links in the same browser.
5. In Vercel Settings → Environment Variables (Preview scope first), set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` (new sb_publishable_… key, **not** service_role/secret). Redeploy the feature branch. The auth-config endpoint exposes only these public values when valid.
6. Run `npm ci && npm test && npm run build`. Local development: export the two public environment variables and run `npm run dev`. No auth config means guest mode remains available and sign-in is disabled.
7. Verify sign-up/confirmation, Google login, sign-out, account A/B separation, profile editing, save/delete favorites/plans, bilingual views and offline public browsing. Keep Preview protection enabled separately if desired, without putting public production behind Vercel Authentication.

Node.js 22 or newer is required by the Supabase SDK. The SDK is pinned and copied into public/vendor during build. Authentication and personal data remain outside the service worker's runtime cache.
