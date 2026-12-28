# Nexus AI 🌿

Монголын нүүдлийн соёл, байгаль, орон нутгийн аяллыг хариуцлагатайгаар танин мэдэх туршилтын платформ.

## Одоогийн архитектур
Next.js App Router + React + TypeScript, Supabase Auth/ PostgreSQL RLS, Vercel. Ногоон дизайн, 21 аймгийн 63 хоёр хэл дээрх жишээ аялал, интерактив газрын зураг, Gemini/дүрмийн төлөвлөгч, өв соёлын жишээ мэдээлэл, PWA хэвээр. Хувийн аялал болон профайлд нэвтрэлт шаардлагатай. Каталог болон соёлын өв нь зочдод нээлттэй. Хувийн мэдээлэл офлайнаар кэшлэгдэхгүй.

Энэ нь **incremental migration**: React-ийн feature компонентууд, Next.js route handler, нийцтэй байдлын browser controller хамт ажиллана. Шинэ функцүүдийг React/TypeScript модуль болгон бичнэ. [Архитектур, дараагийн үе шат, өгөгдлийн хамгаалалтын төлөвлөгөө](docs/architecture.md).

## Локал
Node.js 22 буюу түүнээс шинэ.
```bash
npm ci
npm test
npm run typecheck
npm run dev
# production build and start
npm run build
npm start
```
http://localhost:3000

`npm run prepare:assets` нь Supabase SDK болон ижил React компонентуудаас PWA offline shell үүсгэнэ. Generated output Git-д орохгүй.

## Vercel Preview + Supabase
Framework preset: **Next.js** (static output directory тохируулахгүй). Root = repo root. Install `npm ci`, build `npm run build`.
1. Supabase project сонгон `supabase/migrations/001_nexus_accounts.sql` migration-ийг нэг удаа ажиллуул. RLS нь profile/trips өгөгдлийг эзэмшигчид нь хязгаарлана.
2. Authentication → Providers хэсэгт email/password болон email confirmation идэвхжүүл; 8-аас багагүй тэмдэгт, production-д SMTP тохируул.
3. Google Cloud OAuth Web client үүсгэж Supabase-ээс өгсөн callback URL-г Google redirect URI-д нэм. Google client ID/secret-ийг Supabase provider дотор тохируул.
4. Supabase Authentication → URL Configuration: яг Preview origin болон `http://localhost:3000/` redirect URL нэм. Production merge зөвшөөрөх үед production origin нэмнэ. Имэйл confirmation-ийг login эхлүүлсэн browser-д нээнэ.
5. Vercel environment variables (Preview эхэлж):
   - `SUPABASE_URL` — public HTTPS project origin.
   - `SUPABASE_PUBLISHABLE_KEY` — зөвхөн sb_publishable_… key, service_role/secret биш.
   - `GEMINI_API_KEY` — optional, server only.
   - `GEMINI_MODEL` — optional.
6. Preview-г redeploy хийж user A/B separation, sign-up/confirmation, Google login, save/delete, PWA offline, map, хоёр хэл, mobile-ийг шалга.

Тохиргоогүй үед public guest browse хэвээр; нэвтрэх боломж идэвхгүй. Нууц түлхүүр Git-д оруулахгүй. Host/story ноорог нь төхөөрөмжид локал хадгалагдана; өмнөх local favorites/plans автоматаар upload болохгүй. Одоогийн 63 аялал нь жишээ бөгөөд бодит захиалга авахгүй, соёлын мэдээлэлд өв тээгч/судлаачийн хяналт шаардлагатай.

Энэ branch дээр бодит хэрэглэгчийн бүртгэл үүсгэж, production-д нийтлэхээс өмнө [release gates](docs/architecture.md#heritage-and-personal-data-governance--release-gates)-ийг хяна.
