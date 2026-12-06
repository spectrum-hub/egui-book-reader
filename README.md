# egui-book-reader

"English Grammar in Use" номын 145 сэдвийн дагуу шинээр бичсэн англи хэлний дүрмийн хичээлүүд.
Тайлбар нь монгол хэлээр, жишээ нь англиар, хичээл бүр хариу шалгадаг дасгалтай.

## Ажиллуулах
`index.html`-г браузерт нээхэд л болно (сервер хэрэггүй). GitHub Pages-д ч шууд байршуулж болно.

## Бүтэц
- `index.html`: хуудасны загвар
- `app.js`: сэдвийн жагсаалт, хичээл харуулах, дасгал шалгах
- `data/u1.js` … `data/u8.js`: үндсэн хичээл, `L(дугаар, гарчиг, монгол гарчиг, тайлбар, дасгал)` хэлбэрээр
- `data/x1.js` … `data/x8.js`: өргөтгөл, `X(дугаар, {g: зорилго, tb: хүснэгт, d: нэмэлт тайлбар, k: товчхон, x: түгээмэл алдаа, q: нэмэлт дасгал})`
- `data/b1.js` … `data/b8.js`: жишээ өгүүлбэр бүрийн задаргаа, `B([өгүүлбэр, "хэсэг = утга | ...", бүтэц, "Англи = Монгол | ...", тайлбар], ...)`. Өгүүлбэрийн эхний 60 үсгээр (хаалт, тэмдэгт хасаад) жишээтэй тааруулна. Жишээн дээрх "Задлах" товчоор нээгдэнэ.

### Тайлбарын тэмдэглэгээ
- `# Гарчиг` · `* загвар` · `> English | Монгол орчуулга` · `- жагсаалт` · `! Анхааруулга`
- `**тод**`, `==тодруулга==`

### Дасгалын тэмдэглэгээ
- Нөхөх: `"She ___ (work) now.|is working/'s working"` (`/`-ээр хэд хэдэн зөв хариу)
- Сонгох: `"?Question ___|буруу|*зөв|буруу"` (`*` зөв хариуг заана)
- Үг эрэмбэлэх: `"~word / word / word|зөв өгүүлбэр"`
- Алдаа засах: `"!Буруу өгүүлбэр|Зөв өгүүлбэр"`
- Тайлбар нэмэх: төгсгөлд нь ` ## тайлбар`

## Story chapters (data/s1..s8.js)

`S(n,{t,m,i,p:[[en,mn],...],a})` — one chapter of the serial story per unit `n`.
`t` English title, `m` Mongolian title, `i` short intro, `p` paragraphs (English with `==grammar==` highlights, Mongolian translation), `a` afterword note.

## Books (data/n-*.js)

`N(id,{t,m,a,c,lv,d,intro:[...],ch:[{t,m,i,p:[[en,mn]],bk:[B-rows],v:[[word,mn]],a}]})`.
Routes: `#b-<id>` table of contents, `#b-<id>-<k>` chapter k. `bk` rows use the same 5-field breakdown format as `B`.
The Old Man and the Sea is still under copyright: keep it an original retelling, never the book's text.

## Full text: Crime and Punishment (data/n-cpf.js + data/cpf/1..41.js)

Public-domain Constance Garnett translation (source: Standard Ebooks). `n-cpf.js` holds per-chapter metadata (`pt` part, Mongolian summary `i`, two breakdowns `bk`, vocabulary `v`, note `a`, `src`).
Chapter text files call `T("cpf",k,[paragraphs])` and are loaded on demand when the chapter opens.
