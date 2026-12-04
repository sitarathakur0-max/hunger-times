# Hunger Time (Next.js + Admin Panel)

## 1. Local par chalayein
```
npm install
npm run dev
```
Browser: http://localhost:3000  (is zip ka folder wahi hai jahan `package.json` hai, koi `cd` aur nahi chahiye)

Bina database ke bhi site chal jati hai (default menu `src/lib/menu.js` se).

## 2. Admin panel ko working banayein (Supabase, free)
1. supabase.com par free account banayein, **New project** banayein.
2. **SQL Editor** kholein, `supabase.sql` ka poora text paste karke **Run** karein.
3. **Project Settings > API** se ye 2 cheezein copy karein:
   - Project URL
   - `service_role` key (secret rakhein, kisi ko na dein)
4. `.env.example` ko copy karke `.env.local` banayein aur bharein:
   ```
   ADMIN_PASSWORD=aapka-password
   ADMIN_SECRET=koi-lamba-random-text
   SUPABASE_URL=...
   SUPABASE_SERVICE_KEY=...
   ```
5. `npm run dev` dobara chalayein, **http://localhost:3000/admin** kholein, login karein.
6. Pehli baar **Import default menu** dabayein. Ab sab items admin se badal sakte hain (price, photo, naya item, NEW badge, sold out, delete).

## 3. Git push aur live (Vercel)
```
git init
git add .
git commit -m "Hunger Time website"
git branch -M main
git remote add origin <aapka-repo-url>
git push -u origin main
```
Phir vercel.com par repo import karein. **Environment Variables** mein wahi 4 values (ADMIN_PASSWORD, ADMIN_SECRET, SUPABASE_URL, SUPABASE_SERVICE_KEY) daalein, Deploy dabayein.
`.env.local` git mein push nahi hoti (`.gitignore` mein hai).

## Kahan kya badalna hai
- Phone / address / timing / WhatsApp: `src/lib/config.js`
- Colors: `src/app/globals.css` (upar `:root`)
- Logo: `public/images/logo.png`, `logo-mark.png`
