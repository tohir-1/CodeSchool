# CodeSchool (1-versiya)

## Ishga tushirish
ZIPni oching va `index.html` faylini brauzerda oching. O‘rnatish kerak emas.

## Ishlaydi
- uz / ru / en interfeys va darslar
- Dark / Light mode
- HTML, CSS, JavaScript: 2 tadan dars va 1 tadan test
- Darslar ketma-ket ochilishi, XP, daraja, progress (localStorage)
- HTML/CSS/JS muharriri: sandbox iframe, console, saqlash, yuklab olish

## Hali yo‘q
- Login/Register, server bazasi (Firebase yoki Supabase akkaunti kerak)
- Python/C++/Java/PHP bajarish (alohida xavfsiz server kerak) va qolgan 6 kurs
- Monaco, Practice, Projects, Daily Challenge, Leaderboard, Premium, Sertifikat

Progress faqat shu brauzerda saqlanadi va himoyalanmagan.

## Admin panel (lokal)
`admin.html` sahifasi (login: admin, parol: CodeSchool2026): kurs, dars, test qo‘shish va tahrirlash, statistika, import/export. Parol faqat brauzerda tekshiriladi, haqiqiy himoya emas. Hammaga chiqarish: data.js ni yuklab, js/data.js o‘rniga qo‘ying.


Parolni o‘zgartirish: brauzer Console’da quyidagini bajaring va natijani js/login.js dagi ADMIN_HASH ga qo‘ying:
`crypto.subtle.digest('SHA-256',new TextEncoder().encode('login:parol')).then(b=>console.log([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')))`
