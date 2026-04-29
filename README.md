# Qilichbozlar uchun Robot Raqib — Ultra Pro Platforma

Node.js + Express backend va HTML/CSS/JS frontend asosidagi robot raqib simulyatori.

## Ishga tushirish

```bash
npm install
npm start
```

Brauzerda oching:

```txt
http://localhost:3000
```

## Yangi Ultra Pro++++ imkoniyatlar

- Sportchi va robot bir-biriga qaragan holda jang qiladi.
- Chap/o‘ng yurish: `A` va `D`.
- Oldinga bosish va chekinish: `↑` va `↓`.
- Parry, riposte, lunge va beat-blade harakatlari.
- Qilichlar tekkanda spark, flash va TOUCHÉ animatsiyasi.
- Masofa to‘g‘ri bo‘lmasa hujum hisoblanmaydi.
- Robot AI harakatlari: to‘g‘ri hujum, chap/o‘ng burchak hujum, fint, beat, counter, retreat.
- Natijalar JSON faylga saqlanadi.

## Backend

- `GET /api/results`
- `POST /api/results`
- `DELETE /api/results`
- `GET /api/stats`
