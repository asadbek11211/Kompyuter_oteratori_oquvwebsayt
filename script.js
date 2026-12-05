const MODULE_SLIDES_MANIFEST = {
  "m1": {
    "pptx": "presentations/1-modul-kirish-va-xavfsizlik.pptx",
    "slides": [
      "slides/m1/slide_01.jpg",
      "slides/m1/slide_02.jpg",
      "slides/m1/slide_03.jpg",
      "slides/m1/slide_04.jpg",
      "slides/m1/slide_05.jpg",
      "slides/m1/slide_06.jpg",
      "slides/m1/slide_07.jpg",
      "slides/m1/slide_08.jpg",
      "slides/m1/slide_09.jpg"
    ]
  },
  "m2": {
    "pptx": "presentations/2-modul-kompyuter-arxitekturasi.pptx",
    "slides": [
      "slides/m2/slide_01.jpg",
      "slides/m2/slide_02.jpg",
      "slides/m2/slide_03.jpg",
      "slides/m2/slide_04.jpg",
      "slides/m2/slide_05.jpg",
      "slides/m2/slide_06.jpg",
      "slides/m2/slide_07.jpg"
    ]
  },
  "m3": {
    "pptx": "presentations/3-modul-qurilmalar-va-drayverlar.pptx",
    "slides": [
      "slides/m3/slide_01.jpg",
      "slides/m3/slide_02.jpg",
      "slides/m3/slide_03.jpg",
      "slides/m3/slide_04.jpg",
      "slides/m3/slide_05.jpg",
      "slides/m3/slide_06.jpg",
      "slides/m3/slide_07.jpg"
    ]
  },
  "m4": {
    "pptx": "presentations/4-modul-operatsion-tizimlar.pptx",
    "slides": [
      "slides/m4/slide_01.jpg",
      "slides/m4/slide_02.jpg",
      "slides/m4/slide_03.jpg",
      "slides/m4/slide_04.jpg",
      "slides/m4/slide_05.jpg",
      "slides/m4/slide_06.jpg",
      "slides/m4/slide_07.jpg"
    ]
  },
  "m5": {
    "pptx": "presentations/5-modul-dasturiy-taminot-xavfsizlik.pptx",
    "slides": [
      "slides/m5/slide_01.jpg",
      "slides/m5/slide_02.jpg",
      "slides/m5/slide_03.jpg",
      "slides/m5/slide_04.jpg",
      "slides/m5/slide_05.jpg",
      "slides/m5/slide_06.jpg",
      "slides/m5/slide_07.jpg"
    ]
  },
  "m6": {
    "pptx": "presentations/6-modul-microsoft-office.pptx",
    "slides": [
      "slides/m6/slide_01.jpg",
      "slides/m6/slide_02.jpg",
      "slides/m6/slide_03.jpg",
      "slides/m6/slide_04.jpg",
      "slides/m6/slide_05.jpg",
      "slides/m6/slide_06.jpg",
      "slides/m6/slide_07.jpg"
    ]
  },
  "m7": {
    "pptx": "presentations/7-modul-kompyuter-tarmoqlari.pptx",
    "slides": [
      "slides/m7/slide_01.jpg",
      "slides/m7/slide_02.jpg",
      "slides/m7/slide_03.jpg",
      "slides/m7/slide_04.jpg",
      "slides/m7/slide_05.jpg",
      "slides/m7/slide_06.jpg",
      "slides/m7/slide_07.jpg"
    ]
  },
  "m8": {
    "pptx": "presentations/8-modul-onlayn-hamkorlik.pptx",
    "slides": [
      "slides/m8/slide_01.jpg",
      "slides/m8/slide_02.jpg",
      "slides/m8/slide_03.jpg",
      "slides/m8/slide_04.jpg",
      "slides/m8/slide_05.jpg",
      "slides/m8/slide_06.jpg",
      "slides/m8/slide_07.jpg"
    ]
  },
  "m9": {
    "pptx": "presentations/9-modul-malumotlar-bazasi.pptx",
    "slides": [
      "slides/m9/slide_01.jpg",
      "slides/m9/slide_02.jpg",
      "slides/m9/slide_03.jpg",
      "slides/m9/slide_04.jpg",
      "slides/m9/slide_05.jpg",
      "slides/m9/slide_06.jpg",
      "slides/m9/slide_07.jpg"
    ]
  },
  "m10": {
    "pptx": "presentations/10-modul-frilanserlik-va-sertifikat.pptx",
    "slides": [
      "slides/m10/slide_01.jpg",
      "slides/m10/slide_02.jpg",
      "slides/m10/slide_03.jpg",
      "slides/m10/slide_04.jpg",
      "slides/m10/slide_05.jpg",
      "slides/m10/slide_06.jpg",
      "slides/m10/slide_07.jpg"
    ]
  }
};

/* ==========================================================================
   Kompyuter Operatori — 204 soatlik Nazariy Qo'llanma
   1–5-modullar (To'liq 5 bosqichli akademik matnlar)
   ========================================================================== */

const MODULES_PART_1 = [
  {
    id: 'm1',
    number: 1,
    hours: 12,
    grade: '10-sinf',
    title: 'Kirish, texnika xavfsizligi va xona talablari',
    subtitle: 'Kompyuter operatori kasbi, elektr va yong‘in xavfsizligi, o‘quv xonasi me’yorlari hamda ergonomika',
    stage1: {
      intro: 'Kompyuter operatori — bu zamonaviy axborot-kommunikatsiya texnologiyalari yordamida ma’lumotlarni kiritish, qayta ishlash, tizimlashtirish, saqlash va uzatish vazifalarini bajaruvchi kasbiy mutaxassisdir. Ushbu kasb nafaqat texnik ko‘nikmalarni, balki yuqori darajadagi mehnat madaniyati, axborot maxfiyligini saqlash va ish joyida qat’iy xavfsizlik intizomini talab etadi.',
      terms: [
        { term: 'Kompyuter operatori', def: 'Elektron hisoblash mashinalari va ofis dasturlari vositasida hujjatlar, ma’lumotlar bazasi hamda raqamli resurslar bilan ishlovchi, ularni texnik soz holatda saqlovchi mutaxassis.' },
        { term: 'Texnika xavfsizligi', def: 'Ish jarayonida elektr toki, mexanik shikastlanish va elektromagnit nurlanish kabi xavfli omillarning insonga ta’sirini oldini oluvchi tashkiliy va texnik chora-tadbirlar tizimi.' },
        { term: 'Ergonomika', def: 'Insonning anatomik va fiziologik xususiyatlarini hisobga olgan holda ish o‘rnini (stul, stol, monitor, klaviatura) sog‘liqqa zararsiz va qulay tashkil etish fani.' },
        { term: 'Sanitariya-gigiyena me’yorlari', def: 'Kompyuter xonasida havo harorati, namlik, yoritish, shovqin va ish vaqti rejimini tartibga soluvchi davlat standartlari (SanQvaM).' }
      ]
    },
    stage2: [
      {
        heading: 'Kompyuter operatori kasbining maqsadi, mehnat madaniyati va javobgarligi',
        paragraphs: [
          'Kasbiy ta’lim doirasida kompyuter operatorining bosh maqsadi — davlat tashkilotlari, ta’lim muassasalari, tadbirkorlik subyektlari va xalqaro onlayn bozorda raqamli hujjat aylanishini aniq, tezkor va xatosiz yurita oladigan malakali kadr bo‘lib yetishishdir.',
          'Mehnat madaniyati ish stolini ortiqcha buyumlardan (suyuqliklar, oziq-ovqat, magnit buyumlar) xoli saqlash, fayl va papkalarni tizimli nomlash, ish yakunida kompyuterni to‘g‘ri tartibda (Shut Down) o‘chirish hamda xizmat ma’lumotlarini begona shaxslarga oshkor etmaslikni o‘z ichiga oladi.'
        ]
      },
      {
        heading: 'Texnika va yong‘in xavfsizligi: elektr toki xavfi va favqulodda harakatlar',
        paragraphs: [
          'Shaxsiy kompyuterlar 220V kuchlanishli o‘zgaruvchan elektr tarmog‘ida ishlaydi. Tizimli blokning orqa qismidagi quvvat manbai (PSU) va monitorning yuqori kuchlanishli qismlari inson hayoti uchun jiddiy xavf tug‘diradi. Shu bois, kompyuter tarmoqqa ulangan holatda uning korpusini ochish, kabellarni ulash-uzish yoki ho‘l qo‘l bilan tegish qat’iyan taqiqlanadi.',
          'Favqulodda holatlarda (tutun chiqishi, kuygan hid sezilishi, uchqunlanish) harakatlanish algoritmi: 1) darhol o‘qituvchi yoki mas’ul shaxsga xabar berish; 2) umumiy elektr shchitidan yoki uzluksiz quvvat manbaidan (UPS) tokni uzish; 3) elektr jihozlariga hech qachon suv sepmaslik — yong‘inni faqat karbonat angidridli (OU) yoki kukunli (OP) o‘t o‘chirgich yordamida o‘chirish; 4) xonadan tartibli ravishda evakuatsiya chiqish yo‘li orqali tark etish.'
        ]
      },
      {
        heading: 'O‘quv xonasi me’yorlari va sanitariya-gigiyena qoidalari',
        paragraphs: [
          'Kompyuter operatori sinf xonasi maxsus gigiyenik talablarga javob berishi shart. Xonaning rang yechimi ko‘z toliqishini kamaytirishga qaratiladi: shift (potolok) och moviy rangda, devorlar esa yorug‘likni yumshoq tarqatuvchi och (pastel: och yashil, och sariq yoki och kulrang) ranglarda bo‘yalishi tavsiya etiladi. Yaltiroq va ko‘zni qamashtiruvchi qoplamalardan foydalanilmaydi.',
          'Yoritish tizimi tabiiy (derazalar chap tomonda joylashgan, yorug‘likni boshqaruvchi jalyuzilar bilan) va sun’iy (bir tekis tarqaluvchi, miltillamaydigan LED yoki lyuminessent lampalar) kombinatsiyasidan iborat bo‘lishi kerak. Har bir dars soatidan keyingi tanaffusda xona kamida 10–15 daqiqa davomida yelvizak usulida shamollatiladi.'
        ]
      },
      {
        heading: 'Ergonomika: to‘g‘ri o‘tirish va ko‘z mashqlari',
        paragraphs: [
          'Kompyuter qarshisida o‘tirganda bel suyanchiqqa tekis tayanishi, yelka bo‘shashtirilgan bo‘lishi, tirsaklar 90° burchak ostida stol sathida turishi, oyoqlar esa polga (yoki maxsus taglikka) to‘liq qo‘yilishi lozim. Monitorning yuqori qirrasi ko‘z darajasida yoki undan 5–10 sm pastroqda joylashishi bo‘yin umurtqalariga tushadigan yuklamani kamaytiradi.',
          'Ko‘z mashqlari (har 20–30 daqiqada): ko‘zlarni 10 soniya qattiq yumib-ochish; nigohni monitordan 6 metr uzoqlikdagi nuqtaga (masalan, derazadan tashqariga) 20 soniya qaratish (20-20-20 qoidasi); ko‘z qorachig‘ini soat strelkasi bo‘ylab va teskari yo‘nalishda aylantirish.'
        ]
      }
    ],
    stage3: [
      { label: 'O‘quv xonasi minimal maydoni', value: 'Kamida 63 m² (12–15 ta ish o‘rni uchun, har bir o‘ringa kamida 4,5–6 m²)' },
      { label: 'Xona havo harorati', value: '17–20°C (optimal ish muhiti, nisbiy namlik 40–60%)' },
      { label: 'Ko‘z va monitor orasidagi masofa', value: 'Kamida 40–50 sm (optimal 50–70 sm)' },
      { label: 'Xona bo‘yoq ranglari', value: 'Shift — och moviy rangda; devorlar — och (yorug‘) mat ranglarda' },
      { label: 'Uzluksiz ishlash va tanaffus', value: '10–11-sinflar uchun 30–45 daqiqadan so‘ng 10–15 daqiqa tanaffus va shamollatish' },
      { label: 'Yong‘in o‘chirish vositasi', value: 'Karbonat angidridli (OU) yoki kukunli (OP) o‘t o‘chirgich (suv taqiqlanadi)' }
    ],
    stage4: 'Real ish joyida (bank, kadastr, maktab, xususiy ofis) kompyuter operatori kuniga 6–8 soat ekran qarshisida ishlaydi. Ergonomika va 40–50 sm masofa qoidasiga rioya qilish umurtqa pog‘onasi kasalliklari (skolioz, osteoxondroz) va ko‘rish qobiliyatining pasayishini oldini oladi. Elektr xavfsizligi va UPS qurilmasidan to‘g‘ri foydalanish esa kutilmagan tok uzilishlarida muhim korxona hujjatlarining yo‘qolib ketmasligini hamda qimmatbaho texnikaning kuyib qolmasligini kafolatlaydi.',
    stage5: {
      theory: [
        { q: 'Kompyuter operatori o‘quv xonasi uchun belgilangan minimal maydon, harorat va bo‘yoq ranglari me’yorlari qanday?', a: 'Xona maydoni kamida 63 m², harorat 17–20°C, shift och moviy rangda, devorlar esa yorug‘likni yumshoq tarqatuvchi och ranglarda bo‘lishi shart.' },
        { q: 'Ko‘z va monitor ekrani orasidagi minimal masofa qancha bo‘lishi kerak va ko‘z toliqishini kamaytirish uchun qanday mashqlar bajariladi?', a: 'Masofa kamida 40–50 sm (optimal 50–70 sm). Har 20–30 daqiqada uzoqdagi obyektga qarash (20-20-20 qoidasi), ko‘zni yumib-ochish va aylana harakatlar bajariladi.' },
        { q: 'Elektr tarmog‘iga ulangan kompyuterda tutun yoki yong‘in chiqsa, qanday ketma-ketlikda harakat qilinadi?', a: 'Mas’ul shaxsga xabar beriladi, tarmoq/UPS dan elektr uziladi, suv ishlatilmasdan faqat OU yoki OP o‘t o‘chirgich qo‘llaniladi va xona evakuatsiya qilinadi.' }
      ],
      cases: [
        { q: 'Vaziyat 1: Ish o‘rningizdagi tizimli blokdan kuchli kuygan plastik hidi chiqa boshladi va monitor o‘chib qoldi. Operator sifatida ilk 3 ta harakatingiz qanday bo‘ladi?', a: '1) Darhol quvvat manbai (rozetka/UPS) tugmasini o‘chirib tokdan uzish (korpusni ochmaslik); 2) O‘qituvchi yoki texnik xodimga xabar berish; 3) Xavf kuchaysa OU o‘t o‘chirgichni tayyorlash va xonadagilarni xavfsiz masofaga chiqarish.' },
        { q: 'Vaziyat 2: Yangi ofisda kompyuter stolini derazaga qarama-qarshi (ekran derazaga qarab) qo‘yishdi va devorlar to‘q qora rangga bo‘yalgan. Bu xodim sog‘lig‘iga qanday ta’sir qiladi va uni qanday tuzatasiz?', a: 'Derazadan tushgan yorug‘lik ekranda kuchli blik (aks) hosil qiladi, to‘q devorlar esa ekran bilan keskin kontrast yaratib ko‘zni tez toliqtiradi. Stolni deraza chap tomonga tushadigan qilib joylashtirish, jalyuzi o‘rnatish va devorlarni och rangga bo‘yash kerak.' }
      ]
    }
  },
  {
    id: 'm2',
    number: 2,
    hours: 20,
    grade: '10-sinf',
    title: 'Kompyuter arxitekturasi va tizimli blok',
    subtitle: 'Ona plata, protsessor, sovutish, RAM va doimiy xotira, GPU/ovoz kartalari hamda BIOS va POST jarayoni',
    stage1: {
      intro: 'Zamonaviy shaxsiy kompyuterlar Jon fon Neyman arxitekturasi asosida qurilgan bo‘lib, bunda ma’lumotlar va ularni qayta ishlovchi dasturlar bir xil xotirada saqlanadi hamda markaziy protsessor tomonidan ketma-ket bajariladi. Tizimli blok (System Unit) kompyuterning barcha asosiy hisoblash va boshqaruv tugunlarini o‘zida jamlagan markaziy qismidir.',
      terms: [
        { term: 'Ona plata (Motherboard)', def: 'Tizimli blokdagi barcha komponentlarni (CPU, RAM, GPU, SSD, portlar) elektr va ma’lumot shinalari orqali o‘zaro bog‘lovchi asosiy bosma plata.' },
        { term: 'Protsessor (CPU — Central Processing Unit)', def: 'Kompyuterning «miyasi» bo‘lib, arifmetik-mantiqiy amallarni bajaruvchi va barcha qurilmalar ishini muvofiqlashtiruvchi integral mikrosxema.' },
        { term: 'RAM (Random Access Memory)', def: 'Tezkor, energiyaga bog‘liq (uchuvchan) xotira; joriy ishlayotgan dasturlar va operatsion tizim ma’lumotlarini vaqtincha saqlaydi.' },
        { term: 'BIOS / UEFI', def: 'Basic Input/Output System — ona platadagi doimiy xotira (ROM/Flash) chipiga yozilgan, kompyuterni ishga tushirish va apparatlarni sozlash dasturi.' },
        { term: 'POST (Power-On Self-Test)', def: 'Kompyuter yoqilganda BIOS tomonidan protsessor, tezkor xotira va video kartaning sozligini avtomatik tekshirish jarayoni.' }
      ]
    },
    stage2: [
      {
        heading: 'Ona plata, protsessor (CPU) va kuller (sovutish tizimi)',
        paragraphs: [
          'Ona platada protsessor soketi (Intel LGA yoki AMD AM4/AM5), chipset (ma’lumotlar oqimini boshqaruvchi mikrosxema), tezkor xotira slotlari (DIMM), video karta uchun PCI-Express x16 sloti, SATA va M.2 NVMe ulagichlari, CMOS batareyasi (CR2032 — sana/vaqt va BIOS sozlamalarini saqlaydi) joylashgan.',
          'Protsessor samaradorligi uning yadrolar soni (Cores), oqimlar (Threads), takt chastotasi (GHz) va ichki kesh xotirasi (L1, L2, L3) bilan o‘lchanadi. Ishlash jarayonida CPU katta issiqlik ajratadi; uni sovutish uchun protsessor qopqog‘iga yupqa qatlam termopasta surtilib, ustiga radiator va ventilyatordan iborat kuller (yoki suyuqlikli sovutish tizimi) o‘rnatiladi.'
        ]
      },
      {
        heading: 'Tezkor xotira (RAM) va Doimiy xotira (ROM, HDD, SSD, Flash)',
        paragraphs: [
          'RAM (DDR4, DDR5) — uchuvchan (volatile) xotira hisoblanadi: uning mikroskopik kondensatorlari faqat elektr toki mavjud bo‘lgandagina ma’lumotni ushlab turadi. Elektr uzilishi bilan RAM dagi barcha saqlanmagan ma’lumotlar o‘chib ketadi. RAM hajmi (8 GB, 16 GB, 32 GB) qancha katta bo‘lsa, bir vaqtda shuncha ko‘p dastur qotmasdan ishlaydi.',
          'Doimiy xotira (Non-volatile) elektr quvvati o‘chirilganda ham axborotni saqlab qoladi: ROM — zavodda yozilgan o‘qish xotirasi; HDD (Hard Disk Drive) — aylanuvchi magnit disklarga ma’lumotni magnitlash orqali yozadi (katta hajmli, arzonroq, lekin mexanik zarbaga sezgir); SSD va Flash xotira — harakatlanuvchi qismlarsiz NAND yarimo‘tkazgichli chiplarda elektron zaryadlarni «suzuvchi zatvorli» tranzistorlarda ushlab qolish mexanizmi bilan ishlaydi (HDD dan 5–15 barobar tez).'
        ]
      },
      {
        heading: 'Video karta (GPU) va ovoz kartasi vazifasi',
        paragraphs: [
          'Video karta (Graphics Processing Unit) raqamli ma’lumotlarni monitor ekranida aks etuvchi grafik tasvirga aylantiradi. U integratsiyalashgan (protsessor ichiga o‘rnatilgan — ofis va ta’lim uchun yetarli) hamda diskret (alohida PCIe slotga o‘rnatiladigan, o‘z VRAM xotirasiga ega — 3D grafika, video montaj uchun) turlarga bo‘linadi.',
          'Ovoz kartasi (Sound Card) raqamli audio signallarni analog tovushga (DAC — raqamli-analog o‘zgartirgich orqali karnay va quloqchinga) hamda mikrofondan kelgan analog tovushni raqamli kodga (ADC orqali) aylantiradi.'
        ]
      },
      {
        heading: 'Kompyuterni yoqish jarayoni: Quvvat manbai, BIOS va POST bosqichlari',
        paragraphs: [
          '1-bosqich (Quvvat berish): Power tugmasi bosilganda quvvat manbai (PSU) 220V o‘zgaruvchan tokni +3.3V, +5V va +12V o‘zgarmas kuchlanishga aylantiradi va kuchlanish barqarorlashgach ona plataga «Power Good» signalini yuboradi.',
          '2-bosqich (BIOS/UEFI va POST): Protsessor BIOS dasturini ishga tushiradi. POST jarayoni ketma-ket CPU, RAM, video karta, klaviatura va disklarni tekshiradi. Agar barcha qurilmalar soz bo‘lsa, 1 ta qisqa tovushli signal (Beep) eshitiladi. Nosozlik bo‘lsa, maxsus kodli signallar beriladi (masalan, uzluksiz yoki 3 ta qisqa signal — RAM nosozligi; 1 uzun va 2 qisqa — video karta xatoligi).',
          '3-bosqich (Yuklanish): POST muvaffaqiyatli tugagach, BIOS Boot Order (yuklanish tartibi) bo‘yicha SSD/HDD dagi yuklovchini (Bootloader) topib, Operatsion tizimni RAM ga yuklaydi.'
        ]
      }
    ],
    stage3: [
      { label: 'CPU normal ish harorati', value: 'Tinch holatda 35–45°C, yuklama ostida 65–80°C (95°C dan oshsa tizim himoya uchun o‘chadi)' },
      { label: 'Quvvat manbai (PSU) kuchlanishlari', value: '+3.3V, +5V, +12V (ofis kompyuterlari uchun 400–500 Vt, 80 Plus sertifikati tavsiya etiladi)' },
      { label: 'Antistatika xavfsizligi', value: 'Tizimli blok ichida ishlashdan oldin elektr kabelini uzish va statik zaryadni yerga tushirish shart' },
      { label: 'BIOS menyusiga kirish tugmalari', value: 'Ona plata ishlab chiqaruvchisiga qarab: Del, F2, F10 yoki Esc' }
    ],
    stage4: 'Kompyuter operatori tizim sekinlashganda muammo RAM yetishmovchiligidami, HDD eskirganidami yoki kuller chang bosib protsessor qizib ketayotganidami — buni aniq ajrata olishi kerak. Shuningdek, yangi Windows o‘rnatishda BIOS/UEFI orqali USB-fleshkadan yuklanishni (Boot Priority) sozlash hamda POST signallari bo‘yicha nosoz komponentni (masalan, joyidan qimirlab qolgan RAM plakasini) tezkor aniqlash kundalik amaliyotda katta ustunlik beradi.',
    stage5: {
      theory: [
        { q: 'Tezkor xotira (RAM) va doimiy xotira (SSD/HDD) o‘rtasidagi tub farq nimada?', a: 'RAM energiyaga bog‘liq (uchuvchan) bo‘lib, faqat joriy ishlayotgan dasturlarni tezkor saqlaydi va tok o‘chganda tozalanadi. SSD/HDD esa doimiy xotira bo‘lib, ma’lumotlarni elektr quvvatisiz ham uzoq muddat saqlaydi.' },
        { q: 'Kompyuter yoqilganda POST (Power-On Self-Test) jarayoni qanday vazifani bajaradi?', a: 'POST — BIOS tomonidan protsessor, tezkor xotira, video karta va asosiy qurilmalarning apparat sozligini tekshirish bosqichidir; xatolik topilsa ekranga xabar yoki tovushli (Beep) signallar chiqaradi.' },
        { q: 'Termopasta va kuller protsessor ishlashida nima uchun muhim?', a: 'Termopasta protsessor va radiator orasidagi mikroskopik havo bo‘shliqlarini to‘ldirib issiqlik o‘tkazuvchanlikni oshiradi, kuller esa bu issiqlikni korpusdan tashqariga haydaydi.' }
      ],
      cases: [
        { q: 'Vaziyat 1: Kompyuter yoqilganda ventilyatorlar aylanadi, ammo monitor qora qoladi va tizimli blokdan 3 marta qisqa tovushli signal eshitiladi. Muammo nimada bo‘lishi mumkin?', a: 'Bu POST signaliga ko‘ra tezkor xotira (RAM) bilan aloqa yo‘qligini yoki RAM modulining nosozligini bildiradi. Tarmoqdan uzib, RAM plakasini chiqarib kontaktlarini tozalash va uyasiga zich qayta o‘rnatish lozim.' },
        { q: 'Vaziyat 2: Maktab kompyuteri 2 daqiqada zo‘rg‘a yonadi va Word ochilishi 15 soniya vaqt oladi (CPU normal, RAM 8 GB, disk 500 GB eski HDD). Eng samarali va kam xarajatli yechim nima?', a: 'Operatsion tizim va dasturlar uchun 256 GB SSD (SATA yoki M.2) o‘rnatib, tizimni SSD ga ko‘chirish. Bu yuklanish tezligini 5–10 barobarga oshiradi.' }
      ]
    }
  },
  {
    id: 'm3',
    number: 3,
    hours: 18,
    grade: '10-sinf',
    title: 'Asosiy va qo‘shimcha qurilmalar, drayverlar',
    subtitle: 'Monitor piksellari (HD–4K), klaviatura, sichqoncha, periferik qurilmalar, drayverlar va printerga xizmat ko‘rsatish',
    stage1: {
      intro: 'Tizimli blokning o‘zi foydalanuvchi bilan bevosita muloqot qila olmaydi. Axborotni kiritish, ekranda ko‘rish, qog‘ozga chiqarish va ovoz/video bilan ishlash uchun asosiy hamda qo‘shimcha (periferik) qurilmalar ulanadi. Ushbu qurilmalarning operatsion tizim bilan uyg‘un ishlashini esa drayverlar ta’minlaydi.',
      terms: [
        { term: 'Piksel va o‘lcham (Resolution)', def: 'Tasvirning eng kichik nuqtasi (Picture Element); ekranning eni va bo‘yi bo‘yicha piksellar soni (masalan, 1920×1080) tasvir aniqligini belgilaydi.' },
        { term: 'Periferik qurilmalar', def: 'Kompyuterning funksional imkoniyatlarini kengaytiruvchi tashqi kiritish/chiqarish qurilmalari (printer, skaner, veb-kamera, mikrofon, proyektor).' },
        { term: 'Drayver (Device Driver)', def: 'Operatsion tizim buyruqlarini muayyan apparat qurilmasi tushunadigan elektr signallar va protokollarga tarjima qiluvchi maxsus tizim dasturi.' },
        { term: 'Kartrij (Cartridge)', def: 'Lazerli printerlarda kukunli toner va fotobarabanni, purkovchi printerlarda esa suyuq siyohni saqlovchi almashtiriladigan blok.' }
      ]
    },
    stage2: [
      {
        heading: 'Asosiy qurilmalar: Monitor (HD, FHD, QHD, 4K), klaviatura va sichqoncha',
        paragraphs: [
          'Monitorlar matritsa turiga ko‘ra TN (tez, ammo ko‘rish burchagi tor), IPS (aniq ranglar va 178° ko‘rish burchagi — ofis va dizayn uchun ideal), VA (yuqori kontrast) va OLED turlariga bo‘linadi. Piksellar formati: HD (1280×720), Full HD / FHD (1920×1080 — zamonaviy ofis standarti), QHD / 2K (2560×1440) va 4K / UHD (3840×2160).',
          'Klaviaturalar mexanizmi bo‘yicha membranali (tinch va arzon), qaychi-mexanizmli (noutbuklarda) va mexanik turlarga bo‘linadi. Ergonomik klaviaturalar bilak zo‘riqishini kamaytirish uchun qiyalik burchagi va qo‘l tayanchiga ega. Sichqonchalar optik va lazerli sensorli bo‘lib, sezgirligi DPI (Dots Per Inch — dyuymdagi nuqtalar) bilan o‘lchanadi.'
        ]
      },
      {
        heading: 'Qo‘shimcha (periferik) qurilmalar: Printer, skaner, veb-kamera, audio',
        paragraphs: [
          'Printerlar uch asosiy turda bo‘ladi: lazerli printerlar (elektrostatik zaryad va qizdirilgan pech yordamida toner kukunini qog‘ozga yopishtiradi — katta hajmli matnli hujjatlar uchun tejamkor va tezkor); purkovchi (inkjet) printerlar (mikroskopik purkagichlar orqali C/M/Y/K suyuq siyohni qog‘ozga sepadi — rangli fotosuratlar uchun qulay); MFU (Ko‘p funksiyali qurilma — printer + skaner + nusxa ko‘chirish).',
          'Skanerlar qog‘ozdagi hujjatni optik sensor (CIS yoki CCD) yordamida raqamli tasvirga (PDF, JPG) o‘tkazadi; OCR dasturlari esa skanerlangan rasmni tahrirlanuvchi matnga aylantiradi. Veb-kameralar (720p/1080p) va shovqinni pasaytiruvchi mikrofonlar onlayn dars va videokonferensiyalarda qo‘llaniladi.'
        ]
      },
      {
        heading: 'Drayverlar: ishlash prinsipi, qidirish, o‘rnatish va yangilash',
        paragraphs: [
          'Operatsion tizim dunyodagi minglab printer va video kartalarning ichki tuzilishini oldindan bilmaydi. Drayver OT yadrosi va qurilma o‘rtasida «tarjimon» ko‘prigi vazifasini o‘taydi. Zamonaviy Windows 10/11 da Plug-and-Play texnologiyasi ko‘plab asosiy drayverlarni Windows Update orqali avtomatik o‘rnatadi, ammo printerlar, skanerlar va video kartalarning to‘liq funksiyalari uchun rasmiy drayver talab etiladi.',
          'Drayver o‘rnatish algoritmi: 1) qurilmaning aniq modelini (masalan, HP LaserJet Pro M1132) yoki Device Manager (Win + X) → Properties → Details → Hardware IDs kodini aniqlash; 2) faqat ishlab chiqaruvchining rasmiy saytidan (hp.com, canon.com, epson.com, nvidia.com) o‘z OT versiyasi va razryadiga (64-bit) mos drayverni yuklab olish; 3) o‘rnatish va kompyuterni qayta yuklash.'
        ]
      },
      {
        heading: 'Printerlarga xizmat ko‘rsatish: Kartrij almashtirish va rang quyish',
        paragraphs: [
          'Lazerli kartrijni almashtirishda printer o‘chiriladi (yoki qopqoq ochilib pech sovishi kutiladi), eski kartrij dastasidan ushlab chiqariladi. Yangi kartrijni o‘rnatishdan oldin toner bir tekis taqsimlanishi uchun gorizontal holda 4–5 marta ohista chayqaladi, himoya lentasi tortib olinadi. Yashil/ko‘k rangli fotobarabanga (OPC Drum) qo‘l tekkizish va uni kuchli yorug‘likda qoldirish qat’iyan man etiladi!',
          'Purkovchi (SNPC / EcoTank) printerlarga rang quyishda CMYK belgilari qat’iy moslanadi: Cyan (moviy), Magenta (qirmizi), Yellow (sariq), Black (qora). Idish maksimal chiziqdan oshirib to‘ldirilmaydi; rang quyilgach printer sozlamalaridan «Print Head Cleaning» (boshchani tozalash) va «Nozzle Check» (test chop etish) bajariladi.'
        ]
      }
    ],
    stage3: [
      { label: 'Monitor formatlari', value: 'HD: 1280×720 | FHD: 1920×1080 | QHD: 2560×1440 | 4K UHD: 3840×2160 piksel' },
      { label: 'Bosma sifati standarti', value: 'Matn hujjatlari uchun 300–600 DPI; fotosuratlar uchun 1200–4800 DPI' },
      { label: 'Toner to‘ldirish xavfsizligi', value: 'Toner kukuni mayda dispersli modda — nafas yo‘llaridan himoyalanish uchun niqob, qo‘lqop va shamollatiladigan joyda bajariladi' },
      { label: 'Drayver xavfsizligi', value: 'Noma’lum saytlardagi «Driver Pack» lardan emas, faqat ishlab chiqaruvchining rasmiy saytidan yuklab olish' }
    ],
    stage4: 'Har bir idora va maktabda printer qotib qolishi, kartrij tugashi yoki yangi skaner ulanmasligi eng ko‘p uchraydigan texnik muammolardir. Drayverni Device Manager orqali to‘g‘ri o‘rnata oladigan, kartrijni fotobarabanga zarar yetkazmasdan almashtira oladigan va siyoh ranglarini adashtirmasdan quya oladigan operator tashkilot ishining to‘xtab qolishini oldini oladi.',
    stage5: {
      theory: [
        { q: 'HD, Full HD (FHD), QHD va 4K monitor formatlarining piksel o‘lchamlari qanday?', a: 'HD — 1280×720, FHD — 1920×1080, QHD — 2560×1440, 4K (UHD) — 3840×2160 piksel.' },
        { q: 'Drayver nima va u nima uchun faqat ishlab chiqaruvchining rasmiy saytidan yuklab olinishi kerak?', a: 'Drayver — OT va qurilma o‘rtasidagi bog‘lovchi dastur. Norasmiy saytlardagi fayllarda viruslar yoki mos kelmaydigan kodlar bo‘lib, tizimda «ko‘k ekran» (BSOD) keltirib chiqarishi mumkin.' },
        { q: 'Lazerli printer kartrijini almashtirishda fotobarabanga nima uchun qo‘l tekkizish mumkin emas?', a: 'Fotobaraban yorug‘likka o‘ta sezgir qatlam bilan qoplangan; barmoq izi yoki tirnalish har bir chop etilgan qog‘ozda takrorlanuvchi qora dog‘ va chiziqlar qoldiradi.' }
      ],
      cases: [
        { q: 'Vaziyat 1: Kompyuterga yangi Canon MFU uladingiz, u chop etyapti, lekin skaner funksiyasi ishlamayapti. Device Manager da noma’lum qurilma ustida sariq belgi turibdi. Qanday hal qilasiz?', a: 'Windows faqat umumiy chop etish drayverini o‘rnatgan. Canon rasmiy saytidan ushbu modelning to‘liq drayverlar paketi (Scanner Driver + MF Scan Utility) yuklab olinib o‘rnatiladi.' },
        { q: 'Vaziyat 2: Purkovchi printerda qog‘oz chiqarganda matnning yarim qatorlari ko‘rinmay, uzuq-yuluq bo‘lib qolyapti, siyoh idishlari esa to‘la. Sababi nima va nima qilish kerak?', a: 'Printer uzoq ishlamagani sababli siyoh purkagich teshikchalari (dyuzalar) qotib qolgan. Printer xususiyatlaridan «Head Cleaning» (Boshchani tozalash) va «Nozzle Check» ni ishga tushirish zarur.' }
      ]
    }
  },
  {
    id: 'm4',
    number: 4,
    hours: 22,
    grade: '10-sinf',
    title: 'Operatsion tizimlar bilan ishlash va tizimli sozlash',
    subtitle: 'Windows 7–11 interfeysi, Pusk va Taskbar, xavfsizlik siyosati, foydalanuvchi hisoblari, disk kvotalari va xizmatlar',
    stage1: {
      intro: 'Operatsion tizim (OT) — bu kompyuterning barcha apparat resurslarini (protsessor vaqti, tezkor xotira, disklar, tarmoq) boshqaruvchi hamda foydalanuvchi va amaliy dasturlar uchun qulay muhit yaratuvchi asosiy tizim dasturiy ta’minotidir. OT siz kompyuter shunchaki elektron detallar yig‘indisi bo‘lib qoladi.',
      terms: [
        { term: 'Operatsion tizim (OT)', def: 'Kompyuter apparati va foydalanuvchi o‘rtasida vositachi bo‘lib, fayl tizimi, jarayonlar, xotira va xavfsizlikni boshqaruvchi dasturlar majmuasi (Windows, macOS, Linux).' },
        { term: 'Masalalar paneli (Taskbar)', def: 'Ekranning quyi qismida joylashgan, «Pusk» tugmasi, ochiq dasturlar, qidiruv satri hamda tizim treyini (vaqt, til, ovoz, tarmoq) o‘z ichiga olgan boshqaruv paneli.' },
        { term: 'Disk kvotasi (Disk Quota)', def: 'NTFS fayl tizimida har bir foydalanuvchi diskda egallashi mumkin bo‘lgan maksimal joy hajmini cheklash va nazorat qilish mexanizmi.' },
        { term: 'Tizim xizmatlari (Windows Services)', def: 'Foydalanuvchi interfeysisiz fon rejimida ishlab, chop etish (Print Spooler), tarmoq, xavfsizlik va yangilanish kabi muhim vazifalarni bajaruvchi dasturlar.' }
      ]
    },
    stage2: [
      {
        heading: 'Windows 7, 8, 10 va 11 interfeysi, «Pusk» menyusi va Taskbar sozlamalari',
        paragraphs: [
          'Windows 7 klassik Aero shaffof oynalari va ikki ustunli «Pusk» (Start) menyusi bilan mashhur bo‘lgan (rasmiy qo‘llab-quvvatlash tugagan). Windows 8 da sensorli ekranlar uchun plitkali (Metro) bosh ekran joriy etilgan. Windows 10 klassik «Pusk» menyusi va plitkalarni birlashtirdi, virtual ish stollari va mustahkam himoya qo‘shdi. Windows 11 esa markazlashtirilgan «Pusk» menyusi, Fluent Design yumaloq oynalari, Snap Layouts (oynalarni ekranga qulay joylashtirish) va TPM 2.0 apparat xavfsizligi bilan ajralib turadi.',
          'Masalalar paneli (Taskbar) sozlamalari orqali ko‘p ishlatiladigan dasturlarni mahkamlash (Pin to Taskbar), panelni avtomatik yashirish, klaviatura tillarini (UZ/RU/EN) boshqarish va tizim bildirishnomalarini sozlash mumkin.'
        ]
      },
      {
        heading: 'Tizim xavfsizlik siyosati: Foydalanuvchi hisoblari va parollar',
        paragraphs: [
          'Windows tizimida ikki asosiy hisob turi mavjud: Administrator — dasturlar o‘rnatish, tizim sozlamalarini o‘zgartirish va boshqa foydalanuvchilarni boshqarish bo‘yicha to‘liq huquqqa ega; Oddiy foydalanuvchi (Standard User) — faqat o‘z hujjatlari bilan ishlaydi va tizim fayllarini o‘zgartira olmaydi. Kundalik ish uchun Standard hisobdan foydalanish viruslarning tizimga chuqur kirishini oldini oladi.',
          'Mahalliy xavfsizlik siyosati (Win + R → secpol.msc → Account Policies → Password Policy) orqali parolning minimal uzunligi (kamida 8–12 belgi), murakkablik talabi (katta-kichik harf, raqam, belgi), amal qilish muddati va noto‘g‘ri urinishlardan so‘ng hisobni vaqtincha bloklash qoidalari o‘rnatiladi.'
        ]
      },
      {
        heading: 'Disk kvotalari (Disk Quotas) o‘rnatish va boshqarish',
        paragraphs: [
          'Bir kompyuterdan bir nechta o‘quvchi yoki xodim foydalanganda bir kishi butun diskni keraksiz fayllar bilan to‘ldirib qo‘ymasligi uchun disk kvotasi joriy etiladi. Disk kvotasi faqat NTFS fayl tizimida ishlaydi.',
          'Sozlash algoritmi: 1) File Explorer da disk ustida o‘ng tugma → Properties → Quota yorlig‘i; 2) «Enable quota management» bandini yoqish; 3) «Deny disk space to users exceeding quota limit» (chegaradan oshganda yozishni taqiqlash) ni belgilash; 4) «Limit disk space to» ga maksimal hajm (masalan, 5 GB) va «Set warning level to» ga ogohlantirish chegarasi (masalan, 4 GB) kiritish.'
        ]
      },
      {
        heading: 'Tizim xizmatlari (Services) bilan ishlash',
        paragraphs: [
          'Tizim xizmatlarini boshqarish uchun Win + R oynasiga services.msc yoziladi. Har bir xizmatning holati (Running / Stopped) va ishga tushish turi (Startup Type) mavjud:',
          '• Automatic (Avtomatik) — kompyuter yonishi bilan darhol ishga tushadi (masalan, Print Spooler, DHCP Client, Windows Defender);\n• Manual (Qo‘lda) — faqat biror dastur murojaat qilgandagina faollashadi;\n• Disabled (O‘chirilgan) — xizmat butunlay to‘xtatilgan. Xizmatni qayta ishga tushirish (Restart) ko‘plab muammolarni, masalan printer navbati qotib qolishini (Print Spooler → Restart) kompyuterni o‘chirmasdan hal qiladi.'
        ]
      }
    ],
    stage3: [
      { label: 'Kuchli parol standarti', value: 'Kamida 8–12 belgi: katta harf, kichik harf, raqam va maxsus belgi (!@#$%)' },
      { label: 'Windows 11 tizim talablari', value: '64-bitli CPU, kamida 4 GB RAM, 64 GB disk, UEFI Secure Boot va TPM 2.0' },
      { label: 'Disk kvotasi sharti', value: 'Disk NTFS fayl tizimida formatlangan bo‘lishi va Administrator huquqi talab etiladi' },
      { label: 'Tezkor tizim buyruqlari', value: 'services.msc (Xizmatlar), secpol.msc (Xavfsizlik siyosati), taskmgr (Vazifalar menejeri)' }
    ],
    stage4: 'Maktab informatika xonasida yoki ko‘p foydalanuvchili ofis kompyuterida operator o‘quvchilar uchun alohida Standard hisoblar ochib, har biriga 2–5 GB disk kvotasi o‘rnatadi. Natijada o‘quvchilar tizim sozlamalarini buza olmaydi va disk to‘lib qolmaydi. Printer hujjatlarni chiqarmay navbatda qotib qolganda esa operator services.msc orqali Print Spooler xizmatini qayta ishga tushirib muammoni 10 soniyada bartaraf etadi.',
    stage5: {
      theory: [
        { q: 'Administrator va Oddiy foydalanuvchi (Standard User) hisoblari o‘rtasidagi farq nimada?', a: 'Administrator tizim sozlamalarini o‘zgartirish, dastur o‘rnatish va kvota qo‘yish huquqiga ega; Standard User esa faqat o‘z fayllari bilan ishlaydi va tizim xavfsizligini oshiradi.' },
        { q: 'Disk kvotasi (Disk Quota) qaysi fayl tizimida ishlaydi va u qanday vazifani bajaradi?', a: 'Faqat NTFS fayl tizimida ishlaydi; har bir foydalanuvchi diskda egallashi mumkin bo‘lgan maksimal hajmni cheklash va ogohlantirish chegarasini belgilash uchun xizmat qiladi.' },
        { q: 'Windows Services (services.msc) da xizmatlarning qanday 3 ta yuklanish turi mavjud?', a: 'Automatic (tizim bilan avtomatik yonadi), Manual (zarurat tug‘ilganda yonadi) va Disabled (butunlay o‘chirilgan).' }
      ],
      cases: [
        { q: 'Vaziyat 1: Ofisda printerga 5 ta hujjat yuborildi, ammo birinchi hujjat xatolik bilan qotib qoldi va «Cancel» qilib ham o‘chmayapti. Kompyuterni o‘chirmasdan muammoni qanday hal qilasiz?', a: 'Win + R → services.msc ochiladi, «Print Spooler» xizmati topilib «Restart» (yoki Stop → navbatni tozalash → Start) qilinadi.' },
        { q: 'Vaziyat 2: Maktab kompyuterida 10-sinf va 11-sinf o‘quvchilari bitta D: diskka fayl saqlaydi va disk tezda to‘lib qolmoqda. Operator sifatida qanday tizimli yechim qo‘llaysiz?', a: 'Har bir guruh/o‘quvchi uchun alohida Standard hisob ochilib, D: diskining Properties → Quota bo‘limida har bir foydalanuvchiga 2 GB limit va 1.5 GB ogohlantirish chegarasi o‘rnatiladi.' }
      ]
    }
  },
  {
    id: 'm5',
    number: 5,
    hours: 20,
    grade: '10-sinf',
    title: 'Dasturiy ta’minot va axborot xavfsizligi',
    subtitle: 'Kiberxavfsizlik tahdidlari, Kaspersky va ESET NOD32 (ThreatSense), OT antiviruslari, fayl menejerlari va brauzerlar',
    stage1: {
      intro: 'Axborot xavfsizligi — kompyuter tizimidagi ma’lumotlarning maxfiyligi (begona kishi ko‘rmasligi), yaxlitligi (ruxsatsiz o‘zgartirilmasligi) va ochiqligini (kerakli vaqtda foydalanish imkoniyati) ta’minlashdir. Samarali operator zamonaviy tahdidlarni taniy olishi, antiviruslar, fayl menejerlari va xavfsiz brauzerlardan professional darajada foydalana olishi shart.',
      terms: [
        { term: 'Virus va Zararli dastur (Malware)', def: 'Foydalanuvchi ruxsatisiz kompyuterga kirib, fayllarni buzuvchi, o‘g‘irlovchi yoki tizim ishini izdan chiqaruvchi kodlar umumiy nomi.' },
        { term: 'ThreatSense texnologiyasi', def: 'ESET NOD32 antivirusining evristik tahlil mexanizmi bo‘lib, hali virus bazasiga kiritilmagan yangi va noma’lum tahdidlarni ularning xatti-harakatiga qarab aniqlaydi.' },
        { term: 'Karantin (Quarantine)', def: 'Antivirus tomonidan shubhali yoki zararlangan fayllarni tizimga zarar yetkaza olmaydigan qilib shifrlangan va ajratilgan holda saqlash ombori.' },
        { term: 'Fayl menejeri', def: 'Kompyuterdagi fayl va papkalarni yaratish, nusxalash, ko‘chirish, arxivlash va qidirishni tezlashtiruvchi dastur.' }
      ]
    },
    stage2: [
      {
        heading: 'Kiberxavfsizlik tahdidlari turlari',
        paragraphs: [
          '• Viruslar — boshqa bajariluvchi fayllarga birikib, o‘z-o‘zidan ko‘payuvchi dasturlar;\n• Shpion dasturlar (Spyware) — foydalanuvchi sezmagan holda klaviatura bosishlari (keylogger), parollar va bank ma’lumotlarini yashirincha yig‘ib yuboruvchi dasturlar;\n• Rootkitlar — operatsion tizim yadrosiga chuqur kirib, o‘zini hamda boshqa viruslarni antiviruslardan yashiruvchi xavfli vositalar;\n• Adware — brauzer va ish stolida tinimsiz bezovta qiluvchi reklamalar chiqaruvchi dasturlar;\n• Fishing (Phishing) — bank, davlat portali yoki ijtimoiy tarmoq sahifasining soxta nusxasini yaratib, aldash yo‘li bilan foydalanuvchining login-parolini qo‘lga kiritish hujumi.'
        ]
      },
      {
        heading: 'Antiviruslar: Kaspersky, ESET NOD32 va OT bo‘yicha yechimlar',
        paragraphs: [
          'Kaspersky va ESET NOD32 zamonaviy ko‘p qatlamli himoya tizimlaridir. ESET NOD32 yengil ishlashi va ThreatSense evristik tahlili bilan mashhur bo‘lsa, Kaspersky kuchli tarmoq ekrani (Firewall), xavfsiz to‘lovlar va ransomware (tovlamachi virus) himoyasiga ega. Har bir antivirusda 3 asosiy amal muntazam bajariladi: 1) virus bazalarini har kuni yangilash; 2) tekshirish turlari — Tezkor (Quick), To‘liq (Full) va Tanlangan/Fleshka tekshiruvi (Custom); 3) karantindagi fayllarni tahlil qilish (zararli bo‘lsa o‘chirish, xato tushgan bo‘lsa tiklash).',
          'Operatsion tizimlar kesimida tavsiya etiladigan antiviruslar:\n• Windows uchun: Kaspersky, ESET NOD32, Malwarebytes, Norton, Windows Defender;\n• macOS (Mac) uchun: Avira, Norton, Bitdefender;\n• Linux uchun: ClamAV (ochiq kodli server va ish stoli skaneri), Sophos.'
        ]
      },
      {
        heading: 'Fayl menejerlari: Windows, Mac va Linux muhitida',
        paragraphs: [
          'Fayllar bilan tezkor ishlash kompyuter operatori unumdorligini 2–3 barobar oshiradi. Windows tizimida standart File Explorer bilan bir qatorda ikki panelli professional menejerlar — Total Commander (qaynoq tugmalari: F3 ko‘rish, F4 tahrirlash, F5 nusxalash, F6 ko‘chirish, F7 papka yaratish, F8 o‘chirish, ichki FTP va arxivator) hamda keng sozlanuvchi Directory Opus qo‘llaniladi.',
          'Boshqa operatsion tizimlarda: macOS uchun standart Finder (Quick Look va teglar tizimi bilan), Linux uchun esa GNOME muhitida Nautilus (Files) va KDE muhitida kuchli ikki panelli Dolphin fayl menejerlari ishlatiladi.'
        ]
      },
      {
        heading: 'Brauzerlar turlari: Ommaviy va xavfsiz (maxfiy) brauzerlar',
        paragraphs: [
          'Ommaviy brauzerlar: Google Chrome (eng keng kengaytmalar ekotizimi), Microsoft Edge (Windows bilan chuqur integratsiya va tejamkor xotira), Mozilla Firefox (ochiq kodli, kuchli maxfiylik sozlamalari).',
          'Xavfsiz va maxfiy brauzerlar: Brave (reklama va trekerlarni standart holda bloklaydi), Tor Browser (trafikni bir nechta shifrlangan tugunlar orqali yo‘naltirib IP-manzilni yashiradi), Firefox Focus (mobil qurilmada har seansdan so‘ng tarixni bir bosishda o‘chiradi) hamda DuckDuckGo Privacy Browser (kuzatuv skriptlarini to‘sadi va sayt maxfiylik reytingini ko‘rsatadi).'
        ]
      }
    ],
    stage3: [
      { label: 'Antivirus bazasini yangilash', value: 'Har kuni (avtomatik rejimda); yangilanmagan baza yangi viruslarni aniqlay olmaydi' },
      { label: 'Total Commander asosiy tugmalari', value: 'F3 (Ko‘rish), F4 (Tahrir), F5 (Nusxalash), F6 (Ko‘chirish), F7 (Yangi papka), F8 (O‘chirish)' },
      { label: 'Xavfsiz veb-aloqa belgisi', value: 'Manzil satrida HTTPS:// protokoli va yopiq qulf belgisi mavjudligini tekshirish' },
      { label: 'Tashqi fleshkalar qoidasi', value: 'USB xotirani ochishdan oldin antivirus orqali majburiy tekshirish (Scan)' }
    ],
    stage4: 'Kundalik ishda operatorga elektron pochta yoki Telegram orqali ko‘plab hujjatlar keladi. Fishing havolalarni ajrata olish va ESET/Kaspersky orqali fleshkalarni tekshirish tashkilot ma’lumotlarini shifrlovchi viruslardan (Ransomware) asraydi. Total Commander ning F5–F8 tugmalari esa yuzlab hujjatlarni daqiqalar ichida saralash va arxivlash imkonini beradi.',
    stage5: {
      theory: [
        { q: 'Spyware, Rootkit, Adware va Fishing tahdidlari bir-biridan qanday farq qiladi?', a: 'Spyware ma’lumotlarni yashirincha kuzatib o‘g‘irlaydi; Rootkit tizim yadrosida viruslarni yashiradi; Adware majburiy reklamalar chiqaradi; Fishing esa soxta saytlar orqali foydalanuvchini aldab parolini oladi.' },
        { q: 'ESET NOD32 ning ThreatSense texnologiyasi nima uchun muhim va Windows, Mac, Linux uchun qaysi antiviruslar tavsiya etiladi?', a: 'ThreatSense hali bazaga kirmagan yangi viruslarni xatti-harakati bo‘yicha aniqlaydi. Windows: Kaspersky, Malwarebytes, Norton; Mac: Avira, Norton; Linux: ClamAV, Sophos.' },
        { q: 'Ommaviy va maxfiy brauzerlarga misollar keltiring hamda Total Commander ning asosiy afzalligini ayting.', a: 'Ommaviy: Chrome, Edge, Firefox; Maxfiy: Brave, Tor Browser, Firefox Focus, DuckDuckGo Privacy Browser. Total Commander ikki panelli tuzilishi va F3–F8 qaynoq tugmalari bilan fayl boshqaruvini keskin tezlashtiradi.' }
      ],
      cases: [
        { q: 'Vaziyat 1: Elektron pochtangizga «Bank kartangiz bloklandi, 1 soat ichida havolaga kirib parol va SMS-kodni tasdiqlang» degan xat keldi. Manzil bank-uz-verify.xyz ko‘rinishida. Bu qanday hujum va nima qilasiz?', a: 'Bu klassik Fishing hujumi. Havolaga kirmaslik, hech qanday kod kiritmaslik, xatni «Spam/Phishing» deb belgilab o‘chirish va shubha bo‘lsa bankning rasmiy telefon raqamiga qo‘ng‘iroq qilish kerak.' },
        { q: 'Vaziyat 2: Antivirus siz o‘zingiz yozgan xavfsiz o‘quv dasturini adashib «Karantin»ga olib qo‘ydi. Uni qanday qaytarasiz?', a: 'Antivirusning «Karantin» (Quarantine) bo‘limiga kiriladi, fayl ro‘yxatdan tanlanib «Tiklash va istisnolarga qo‘shish» (Restore and Add to Exclusions) buyrug‘i bajariladi.' }
      ]
    }
  }
];


/* ==========================================================================
   Kompyuter Operatori — 204 soatlik Nazariy Qo'llanma
   6–10-modullar (To'liq 5 bosqichli akademik matnlar)
   ========================================================================== */

const MODULES_PART_2 = [
  {
    id: 'm6',
    number: 6,
    hours: 36,
    grade: '11-sinf',
    title: 'Microsoft Office dasturlar paketi',
    subtitle: 'MS Word (hujjat, formulalar, PDF, makroslar), MS Excel (formulalar, filtrlar, diagrammalar, sparklaynlar) va MS PowerPoint',
    stage1: {
      intro: 'Microsoft Office dasturlar paketi zamonaviy ofis boshqaruvi, hujjat aylanishi, moliyaviy-statistik tahlil va biznes taqdimotlarining xalqaro standartidir. Kompyuter operatori ish vaqtining 70% dan ortig‘i aynan MS Word, MS Excel va MS PowerPoint dasturlarida samarali ishlash bilan bog‘liq.',
      terms: [
        { term: 'Makros (Macro)', def: 'MS Word yoki Excel da tez-tez takrorlanadigan buyruqlar ketma-ketligini yozib olib, bitta tugma yoki klaviatura birikmasi bilan avtomatik bajaruvchi ssenariy (VBA asosida).' },
        { term: 'PDF (Portable Document Format)', def: 'Hujjatning shriftlari, jadvallari va maketini istalgan qurilmada o‘zgarmas ko‘rinishda saqlovchi xalqaro rasmiy almashuv formati.' },
        { term: 'Katakcha va absolyut murojaat ($A$1)', def: 'Excel da ustun va satr kesishmasi; $ belgisi formulani boshqa katakchalarga ko‘chirganda manzilning o‘zgarmasligini ta’minlaydi.' },
        { term: 'Sparklayn (Sparkline)', def: 'MS Excel da bitta katakcha ichiga joylashtiriladigan va qator/ustundagi raqamlar trendini ko‘rsatuvchi ixcham mini-diagramma.' }
      ]
    },
    stage2: [
      {
        heading: 'MS Word: Professional hujjatlar, formulalar, retsenziyalash, PDF va Makroslar',
        paragraphs: [
          'Hujjat tayyorlashda sahifa parametrlari (Layout → Margins, A4 format, kitobiy/albom yo‘nalish) va rasmiy shrift standartlari (Times New Roman 14 pt yoki Calibri/Arial 11–12 pt, 1.15–1.5 satrlararo interval) qat’iy saqlanadi. Katta hujjatlarda sarlavha uslublari (Heading 1–3) qo‘llanilib, References → Table of Contents orqali avtomatik mundarija yaratiladi.',
          'Murakkab obyektlar: jadvallar (kataklarni birlashtirish, bo‘lish, avtomatik sarlavha takrorlash), matematik va kimyoviy formulalar (Insert → Equation / Alt + =), ichki va tashqi giperhavolalar (Ctrl + K) hamda snoskalar (Footnotes). Jamoaviy tahrirlashda Review (Retsenziyalash) yorlig‘idagi «Track Changes» (O‘zgarishlarni kuzatish) va «New Comment» (Sharh qoldirish) vositalari ishlatiladi.',
          'PDF eksport va Makroslar: tayyor rasmiy hujjat File → Save As / Export → PDF orqali o‘zgarmas shaklga o‘tkaziladi. Takroriy amallarni (masalan, har kuni bir xil jadval uslubi yoki imzo blokini kiritish) avtomatlashtirish uchun View → Macros → Record Macro orqali makros yozib olinadi va .docm formatida saqlanadi.'
        ]
      },
      {
        heading: 'MS Excel: Tuzilishi, ma’lumot turlari, formulalar, filtrlar, diagrammalar va sparklaynlar',
        paragraphs: [
          'Excel fayli Ishchi kitob (Workbook, .xlsx) deb ataladi; u Ishchi varaqlar (Worksheets), ustunlar (A, B, C…), satrlar (1, 2, 3…) va ularning kesishmasi — katakchalardan (Cells, masalan B4) tashkil topadi. Ma’lumot turlari to‘g‘ri tanlanishi shart: Umumiy, Son, Pul birligi (Currency), Sana, Foiz va Matn.',
          'Asosiy formulalar (= belgisi bilan boshlanadi):\n• =SUM(B2:B20) — diapazon yig‘indisini hisoblash;\n• =AVERAGE(B2:B20) — o‘rtacha arifmetik qiymat;\n• =IF(C2>=70; "O‘tdi"; "O‘tmadi") — mantiqiy shart tekshirish;\n• =VLOOKUP(A2; Jadvallar!$A$2:$D$50; 3; FALSE) — katta jadvaldan kalit qiymat bo‘yicha aniq ma’lumotni topib keltirish.',
          'Tahlil va vizualizatsiya: Data → Sort & Filter (Ctrl + Shift + L) yordamida minglab qatorlardan kerakli qiymatlar saralanadi va filtrlanadi. Insert → Charts orqali ustunli, chiziqli va doiraviy diagrammalar, Insert → Sparklines (Line, Column, Win/Loss) orqali esa har bir qator yonida ixcham trend grafiklari yaratiladi.'
        ]
      },
      {
        heading: 'MS PowerPoint: Taqdimot dizayni, formatlash, animatsiya va o‘tishlar',
        paragraphs: [
          'Samarali taqdimot qoidasi — «bitta slayd = bitta asosiy fikr». Slaydlarni matn bilan to‘ldirib yubormaslik (6×6 qoidasi: ko‘pi bilan 6 qator, har qatorda 6–8 so‘z), yuqori kontrastli shriftlar (sarlavha kamida 28–36 pt, matn 18–24 pt) va yagona dizayn uslubi uchun Slide Master (Slayd ustasi) dan foydalanish zarur.',
          'Rasmlar va SmartArt sxemalarini aniq tekislash (Align) va proporsiyasini buzmasdan kichraytirish muhim. Slaydlararo o‘tishlar (Transitions — masalan, Fade yoki Morph) hamda obyekt animatsiyalari (Animations — kirish, urg‘u, chiqish) tinglovchini chalg‘itmaydigan darajada me’yorida va izchil qo‘llanilishi lozim.'
        ]
      }
    ],
    stage3: [
      { label: 'Rasmiy MS Word hujjat me’yori', value: 'A4 format; chetki hoshiyalar: chap 3 sm, o‘ng 1.5 sm, yuqori/pastki 2 sm; Times New Roman 14 pt' },
      { label: 'Excel formula sintaksisi', value: 'Har doim «=» bilan boshlanadi; xatolik kodlari: #DIV/0! (nolga bo‘lish), #N/A (VLOOKUP topmadi), #VALUE!' },
      { label: 'PowerPoint o‘qilishi standarti', value: 'Matn shrifti kamida 18–20 pt; fon va matn rangi o‘rtasida kuchli kontrast' },
      { label: 'Makros xavfsizligi', value: 'Noma’lum manbadan kelgan .docm/.xlsm fayllarda makroslarni tekshirmasdan yoqmaslik' }
    ],
    stage4: 'Kompyuter operatori har kuni MS Word da buyruq, dalolatnoma va shartnomalar tayyorlab PDF ga eksport qiladi; MS Excel da oylik ish haqi, ombor hisoboti va davomat jadvallarini SUM, IF, VLOOKUP hamda Sparklines yordamida avtomatlashtiradi; MS PowerPoint da esa rahbariyat yig‘ilishlari va o‘quv seminarlari uchun tushunarli vizual hisobot taqdimotlarini yaratadi.',
    stage5: {
      theory: [
        { q: 'MS Word da Makros (Macro) nima va Review (Retsenziyalash) yorlig‘i qanday vaziyatlarda qo‘llaniladi?', a: 'Makros takrorlanuvchi tahrirlash amallarini bitta tugma bilan avtomatlashtiradi. Retsenziyalash (Track Changes va Comments) esa bir hujjat ustida bir nechta xodim tahrir va izoh qoldirishi uchun ishlatiladi.' },
        { q: 'MS Excel dagi SUM, AVERAGE, IF va VLOOKUP funksiyalarining har biri qanday vazifani bajaradi?', a: 'SUM — yig‘indi; AVERAGE — o‘rtacha qiymat; IF — shartga qarab ikki xil natija chiqarish; VLOOKUP — jadvalning birinchi ustunidan qiymat izlab, o‘sha qatorning boshqa ustunidagi ma’lumotni olib kelish.' },
        { q: 'MS Excel da Sparklayn (Sparkline) oddiy diagrammadan nimasi bilan farq qiladi?', a: 'Oddiy diagramma alohida katta obyekt sifatida chiziladi; Sparklayn esa bitta katakcha ichiga joylashib, aynan o‘sha qator ma’lumotlarining o‘sish/pasayish dinamikasini ixcham ko‘rsatadi.' }
      ],
      cases: [
        { q: 'Vaziyat 1: Excel jadvalida 200 nafar o‘quvchining ballari C2:C201 ustunida turibdi. D ustunida 70 va undan yuqori ball olganlarga «Sertifikat», past olganlarga «Qayta topshirish» yozuvini avtomatik chiqaruvchi formula yozing.', a: 'D2 katakchasiga =IF(C2>=70; "Sertifikat"; "Qayta topshirish") formulasi yozilib, pastga D201 gacha avtoto‘ldirish (Autofill) bilan tortiladi.' },
        { q: 'Vaziyat 2: Siz tayyorlagan 15 betlik Word shartnomasini mijozga yuborganingizda, uning kompyuterida shriftlar va jadvallar siljib ketdi. Buning oldini olish uchun hujjatni qanday formatda yuborish kerak edi?', a: 'Tahrirlash talab qilinmaydigan tayyor hujjatni File → Export → Create PDF/XPS orqali PDF formatiga o‘tkazib yuborish lozim edi.' }
      ]
    }
  },
  {
    id: 'm7',
    number: 7,
    hours: 22,
    grade: '11-sinf',
    title: 'Kompyuter tarmoqlari va periferik tarmoq qurilmalari',
    subtitle: 'LAN, Ethernet va Wi-Fi, Router/Switch/Modem, IPv4, Server turlari (Domain Controller) va tarmoq resurslarini ulashish',
    stage1: {
      intro: 'Kompyuter tarmog‘i — bu ma’lumotlar almashish, internetga ulanish hamda printer, skaner va fayl omborlari kabi umumiy resurslardan birgalikda foydalanish uchun aloqa kanallari orqali o‘zaro bog‘langan kompyuterlar va qurilmalar tizimidir.',
      terms: [
        { term: 'LAN (Local Area Network)', def: 'Bir bino, maktab yoki ofis hududidagi kompyuterlarni yuqori tezlikda birlashtiruvchi lokal (mahalliy) tarmoq.' },
        { term: 'IP-manzil (IPv4)', def: 'Tarmoqdagi har bir qurilmaga beriladigan 32 bitli noyob mantiqiy manzil (nuqta bilan ajratilgan 0–255 oralig‘idagi 4 ta son, masalan: 192.168.1.10).' },
        { term: 'Switch va Router', def: 'Switch (kommutator) bir lokal tarmoq ichidagi qurilmalarni bog‘laydi; Router (marshrutizator) esa lokal tarmoqni boshqa tarmoqlar va Internet bilan ulaydi.' },
        { term: 'Domain Controller (Domen kontrolleri)', def: 'Korporativ tarmoqda foydalanuvchilar, kompyuterlar, parollar va kirish huquqlarini markazlashgan holda boshqaruvchi (Active Directory) asosiy server.' }
      ]
    },
    stage2: [
      {
        heading: 'Lokal tarmoq (LAN): Simli (Ethernet) va simsiz (Wi-Fi) texnologiyalar',
        paragraphs: [
          'Lokal tarmoqning asosiy afzalliklari: fayllarni fleshkasiz soniyalar ichida almashish, bitta qimmat tarmoq printeridan butun bo‘lim foydalanishi, umumiy ma’lumotlar bazasi bilan bir vaqtda ishlash va markazlashgan zaxira nusxa (Backup) olish.',
          'Simli tarmoq (Ethernet) o‘ralgan juftlik kabeli (UTP Cat5e/Cat6) va RJ-45 konnektorlari orqali 100 Mbit/s dan 1–10 Gbit/s gacha barqaror, tashqi shovqinlardan himoyalangan aloqa beradi. Simsiz tarmoq (Wi-Fi — IEEE 802.11ac/ax) esa 2.4 GHz (uzoqroq masofa) va 5 GHz (yuqori tezlik) chastotalarida noutbuk va mobil qurilmalarni kabelsiz ulaydi; xavfsizlik uchun WPA2/WPA3 shifrlash qo‘llaniladi.'
        ]
      },
      {
        heading: 'Tarmoq qurilmalari va IPv4 asoslari',
        paragraphs: [
          'Asosiy tarmoq qurilmalari: Tarmoq kartasi (NIC — har birida zavodda yozilgan noyob MAC-manzil mavjud); Modem (provayderning optik tolali yoki telefon liniyasidagi signalni raqamli tarmoqqa o‘zgartiradi); Switch (kommutator — 8, 16, 24 portli, LAN ichida paketlarni aniq manzilga uzatadi); Router (marshrutizator — DHCP orqali IP tarqatadi, NAT va Wi-Fi vazifasini bajaradi).',
          'IPv4 tarmoq parametrlari: IP-manzil (qurilma adresi, masalan 192.168.1.25), Subnet Mask / Tarmoq niqobi (255.255.255.0 — tarmoq va tugun qismini ajratadi), Default Gateway / Shlyuz (router manzili, masalan 192.168.1.1) va DNS Server (sayt nomlarini IP-manzilga o‘giruvchi xizmat, masalan 8.8.8.8).'
        ]
      },
      {
        heading: 'Serverlar va ularning asosiy turlari',
        paragraphs: [
          '• Mustaqil server (Standalone Server) — domenga ulanmagan holda alohida tashkilot yoki bo‘lim uchun fayl saqlash, zaxira nusxa kabi vazifalarni bajaruvchi server;\n• Application Server (Ilova serveri) — 1C Buxgalteriya, CRM, ERP kabi korporativ dasturlarning mantiqiy qismini ishlatib, mijoz kompyuterlariga xizmat ko‘rsatuvchi server;\n• Internet / Web Server — veb-saytlar va onlayn portallarni saqlab, brauzerlarga HTTP/HTTPS protokoli orqali uzatuvchi server (Apache, Nginx, IIS);\n• Domain Controller (Domen kontrolleri) — ikki vazifada ishlaydi: Boshlang‘ich (Primary / Asosiy) domen kontrolleri butun tarmoq foydalanuvchilari bazasini boshqaradi, Himoyalash / Zaxira (Backup / Additional) domen kontrolleri esa asosiy server ishdan chiqqanda tarmoq autentifikatsiyasi uzilib qolmasligi uchun uning nusxasini sinxron saqlab turadi.'
        ]
      },
      {
        heading: 'Tarmoqda umumiy resurslarni ulashish: Tarmoq printeri va fayl papkalari',
        paragraphs: [
          'Umumiy fayl papkasini ochish: papka ustida o‘ng tugma → Properties → Sharing → Advanced Sharing → «Share this folder» ni yoqish va Permissions (Read — faqat o‘qish, Change — tahrirlash) huquqlarini belgilash. Boshqa kompyuterdan unga \\\\IP-manzil\\PapkaNomi orqali kiriladi.',
          'Tarmoq printerini sozlash: 1) printerga ulangan kompyuterda Printer Properties → Sharing → «Share this printer» ni faollashtirish; 2) yoki Wi-Fi/Ethernet portli tarmoq printeriga statik IP-manzil berib, boshqa kompyuterlarda Control Panel → Devices and Printers → Add a printer → TCP/IP address orqali ulash.'
        ]
      }
    ],
    stage3: [
      { label: 'Lokal (xususiy) IPv4 diapazonlari', value: '192.168.0.0–192.168.255.255 | 10.0.0.0–10.255.255.255 | 172.16.0.0–172.31.255.255' },
      { label: 'Ethernet UTP kabel maksimal uzunligi', value: 'Signallar susaymasdan barqaror ishlashi uchun ko‘pi bilan 100 metr' },
      { label: 'Wi-Fi shifrlash standarti', value: 'WPA2-AES yoki WPA3 (eski WEP protokoli xavfsiz emas)' },
      { label: 'Diagnostika buyruqlari (CMD)', value: 'ipconfig /all (IP ko‘rish), ping 192.168.1.1 (aloqa tekshirish), tracert (yo‘nalish)' }
    ],
    stage4: 'Ofisdagi 15 ta kompyuter bitta tarmoq printeriga ulangan bo‘lsa, operator yangi kelgan xodim kompyuteriga statik IP bo‘yicha tarmoq printerini ulab beradi va umumiy «Hujjatlar» papkasiga kirish huquqini sozlaydi. Internet uzilib qolganda esa CMD da ipconfig va ping buyruqlari orqali muammo kompyuterdami, routerdami yoki provayderdami ekanini aniq diagnostika qiladi.',
    stage5: {
      theory: [
        { q: 'Router va Switch qurilmalari bir-biridan qanday vazifalari bilan farqlanadi?', a: 'Switch (kommutator) bitta lokal tarmoq (LAN) ichidagi kompyuterlarni o‘zaro bog‘laydi; Router (marshrutizator) esa lokal tarmoqni boshqa tarmoqlar va Internet bilan bog‘lab, IP-manzillarni marshrutlaydi.' },
        { q: 'Application Server, Web Server va Domain Controller (Boshlang‘ich va Himoyalash) nima vazifa bajaradi?', a: 'Application Server korporativ dasturlarni ishlatadi; Web Server saytlarni HTTPS orqali uzatadi; Domain Controller foydalanuvchilar va xavfsizlikni markazlashgan boshqaradi (Himoyalash DC esa asosiy server buzilganda zaxira sifatida ishni davom ettiradi).' },
        { q: '192.168.1.350 manzili nima uchun noto‘g‘ri IPv4 manzil hisoblanadi?', a: 'IPv4 manzilning har bir okteti 8 bitli bo‘lib, faqat 0 dan 255 gacha bo‘lgan sonlarni qabul qiladi; 350 soni chegaradan tashqarida.' }
      ],
      cases: [
        { q: 'Vaziyat 1: Ofisdagi 10 ta kompyuter bitta tarmoqda, ammo sizning kompyuteringizda Internet ishlamayapti. ping 192.168.1.1 muvaffaqiyatli o‘tyapti, lekin ping google.com xato beryapti. Muammo qayerda?', a: 'Router bilan lokal aloqa bor, ammo tashqi Internet (provayder liniyasi) uzilgan yoki DNS server sozlamasi noto‘g‘ri. Router modem holatini va DNS (masalan 8.8.8.8) ni tekshirish kerak.' },
        { q: 'Vaziyat 2: Direktor barcha xodimlar ko‘ra oladigan, ammo hech kim o‘chira olmaydigan umumiy «Buyruqlar» tarmoq papkasini yaratishni so‘radi. Qanday ruxsat o‘rnatasiz?', a: 'Papka Sharing bo‘limida ulashiladi va Permissions qismida «Everyone» (yoki xodimlar guruhi) uchun faqat «Read» (O‘qish) huquqi beriladi, «Change/Full Control» esa faqat Administratorda qoldiriladi.' }
      ]
    }
  },
  {
    id: 'm8',
    number: 8,
    hours: 16,
    grade: '11-sinf',
    title: 'Onlayn ta’lim va masofaviy hamkorlik platformalari',
    subtitle: 'Google Classroom, Microsoft Teams va Zoom orqali masofaviy ta’lim, jamoaviy hujjatlar va videokonferensiyalar',
    stage1: {
      intro: 'Bulutli hisoblashlar (Cloud Computing) rivojlanishi bilan ish va ta’lim jarayonlari bitta xona bilan cheklanmay qoldi. Zamonaviy kompyuter operatori masofaviy hamkorlik platformalarida darslar, yig‘ilishlar va jamoaviy hujjat aylanishini xavfsiz hamda samarali tashkil eta olishi talab etiladi.',
      terms: [
        { term: 'LMS (Learning Management System)', def: 'Ta’lim jarayonini onlayn boshqarish, topshiriqlar berish, baholash va tahlil qilish tizimi (masalan, Google Classroom).' },
        { term: 'Bulutli hamkorlik (Real-time Collaboration)', def: 'Bir nechta foydalanuvchining bitta hujjat (Google Docs/Sheets yoki Office 365) ustida internet orqali bir vaqtda ishlash texnologiyasi.' },
        { term: 'Waiting Room (Kutish xonasi)', def: 'Zoom konferensiyasida tashkilotchi ruxsat bermaguncha ishtirokchilarni virtual kutish zonasida ushlab turuvchi xavfsizlik mexanizmi.' },
        { term: 'Screen Sharing (Ekranni namoyish qilish)', def: 'Videokonferensiya paytida o‘z kompyuteri ekrani yoki alohida dastur oynasini barcha qatnashchilarga jonli ko‘rsatish funksiyasi.' }
      ]
    },
    stage2: [
      {
        heading: 'Google Classroom: Profillar, topshiriqlar, fayl biriktirish va baholash',
        paragraphs: [
          'Google Classroom ikki asosiy rolda ishlaydi: O‘qituvchi (kurs yaratadi, sinf kodi yoki havola orqali o‘quvchilarni taklif qiladi, mavzular va muddatli topshiriqlar joylaydi) hamda O‘quvchi (kursga qo‘shiladi, materiallarni o‘qiydi, Google Drive/kompyuterdan fayl biriktirib «Topshirish / Turn in» tugmasini bosadi).',
          'Platforma Google Docs, Sheets, Slides va Google Forms bilan to‘liq integratsiyalashgan: o‘qituvchi «Har bir o‘quvchi uchun nusxa yaratish» funksiyasi orqali individual ish varag‘i tarqatishi, Google Forms yordamida avtomatik tekshiriladigan testlar o‘tkazishi va «Grades» (Baholar) jurnalida umumiy natijalarni eksport qilishi mumkin.'
        ]
      },
      {
        heading: 'Microsoft Teams: Guruhlar, kanallar, jamoaviy fayllar va hisobotlar',
        paragraphs: [
          'Microsoft Teams — korporativ va ta’lim jamoalari uchun yagona ish maydonidir. Unda tashkilot bo‘limlari yoki sinflar «Guruhlar» (Teams), ularning ichidagi yo‘nalishlar esa «Kanallar» (Channels — masalan, Umumiy, Loyihalar, Hisobotlar) shaklida tuziladi.',
          'Har bir kanalda umumiy chat, OneDrive/SharePoint asosidagi «Files» bo‘limi (Word, Excel va PowerPoint hujjatlarini to‘g‘ridan-to‘g‘ri Teams ichida birgalikda tahrirlash), «Assignments» (vazifalarni taqsimlash va muddat nazorati) hamda integratsiyalashgan video uchrashuvlar mavjud.'
        ]
      },
      {
        heading: 'Zoom: Videokonferensiyalar rejalashtirish, ekran namoyishi va xavfsizlik',
        paragraphs: [
          'Zoom da uchrashuvni oldindan rejalashtirish (Schedule) orqali sana, davomiylik, uchrashuv ID si va avtomatik parol belgilanadi. Konferensiya davomida «Share Screen» orqali butun ekran, bitta dastur oynasi (masalan, faqat PowerPoint) yoki interaktiv oq doska (Whiteboard) namoyish etiladi; «Breakout Rooms» orqali qatnashchilarni kichik ishchi guruhlarga bo‘lish mumkin.',
          'Xavfsizlik sozlamalari (Zoombombing — begonalar buzib kirishini oldini olish): 1) har doim Waiting Room va Passcode (parol) ni yoqish; 2) «Lock Meeting» bilan barcha kirgach eshikni qulflash; 3) ishtirokchilarning ruxsatsiz ekran ulashishini va ekranga chizishini (Annotation) cheklash.'
        ]
      }
    ],
    stage3: [
      { label: 'Google Drive ruxsat darajalari', value: 'Viewer (Faqat ko‘rish), Commenter (Sharhlash), Editor (Tahrirlash)' },
      { label: 'Zoom xavfsizlik qoidasi', value: 'Waiting Room + Parol faol bo‘lishi; shaxsiy PMI kodini ochiq ijtimoiy tarmoqlarda tarqatmaslik' },
      { label: 'Onlayn uchrashuv etikasi', value: 'So‘zlamayotganda mikrofonni o‘chirish (Mute), rasmiy ism-familiya bilan kirish, barqaror internet (kamida 5 Mbit/s)' }
    ],
    stage4: 'Zamonaviy korxonalar va ta’lim muassasalarida masofaviy yig‘ilishlarni tashkil qilish, rahbar taqdimotini Zoom da ekran orqali ulashib yozib olish, Microsoft Teams da bo‘lim hujjatlarini tartibga solish hamda Google Classroom/Drive orqali hisobotlarni yig‘ish bevosita kompyuter operatorining muhim xizmat vazifasiga aylangan.',
    stage5: {
      theory: [
        { q: 'Google Classroom da o‘qituvchi va o‘quvchi profillarining asosiy funksiyalari nimalardan iborat?', a: 'O‘qituvchi kurs yaratadi, topshiriq va Google Forms testlari joylaydi hamda baholaydi; o‘quvchi kursga kod orqali qo‘shiladi, fayllarni biriktirib topshiradi va baho/izohlarni ko‘radi.' },
        { q: 'Microsoft Teams dagi «Guruh» (Team) va «Kanal» (Channel) tushunchalari qanday bog‘langan?', a: 'Guruh — butun jamoa yoki sinf birlashmasi; Kanal esa o‘sha guruh ichidagi alohida mavzu, fan yoki loyiha bo‘yicha tartiblangan chat va fayllar bo‘limidir.' },
        { q: 'Zoom videokonferensiyasini begona shaxslar aralashuvidan himoyalash uchun qaysi 3 ta sozlama yoqilishi kerak?', a: '1) Waiting Room (Kutish xonasi); 2) Passcode (Parol); 3) Ishtirokchilar uchun Screen Share va Annotation ruxsatini cheklash (yoki Lock Meeting).' }
      ],
      cases: [
        { q: 'Vaziyat 1: Zoom da taqdimot qilayotganingizda shaxsiy Telegram xabarlaringiz barcha ishtirokchilarga ko‘rinib qoldi. Keyingi safar bunday noqulay holat bo‘lmasligi uchun Screen Sharing ni qanday tanlashingiz kerak?', a: '«Entire Screen» (Butun ekran) o‘rniga faqat kerakli dastur oynasini (masalan, faqat MS PowerPoint oynasini) tanlab ulashish va bildirishnomalarni «Do Not Disturb» rejimiga o‘tkazish lozim.' },
        { q: 'Vaziyat 2: 5 kishilik jamoa bitta yillik hisobot jadvalini har kim o‘z kompyuterida alohida tahrirlab, oxirida fayllar aralashib ketdi. Bu muammoni qanday hal qilasiz?', a: 'Hujjatni Microsoft Teams (OneDrive) yoki Google Sheets ga yuklab, barcha 5 kishiga «Editor» huquqi beriladi — hamma bitta yagona faylda real vaqtda, versiyalar tarixi saqlangan holda ishlaydi.' }
      ]
    }
  },
  {
    id: 'm9',
    number: 9,
    hours: 22,
    grade: '11-sinf',
    title: 'Ma’lumotlar bazasi asoslari (MS Access va relyatsion modellar)',
    subtitle: 'Relyatsion model, jadvallar, maydonlar va ma’lumot turlari, Primary Key, indekslar, import/eksport, formalar va hisobotlar',
    stage1: {
      intro: 'Ma’lumotlar bazasi (MB) — bu ma’lum bir predmet sohasi (maktab o‘quvchilari, kutubxona, omborxona, bemorlar) haqidagi katta hajmli axborotlarni tartibli saqlash, tezkor qidirish va tahlil qilish uchun mo‘ljallangan tuzilmaviy tizimdir. Uni boshqaruvchi dasturlar MBBT (DBMS — masalan, Microsoft Access) deb ataladi.',
      terms: [
        { term: 'Relyatsion ma’lumotlar bazasi', def: 'Ma’lumotlar o‘zaro kalit maydonlar orqali bog‘langan ikki o‘lchovli jadvallar (munosabatlar) ko‘rinishida saqlanadigan model.' },
        { term: 'Maydon (Field) va Yozuv (Record)', def: 'Jadvalning ustuni — Maydon (obyekt xususiyati, masalan «Ism»); jadvalning satri — Yozuv (bitta aniq obyekt haqidagi to‘liq ma’lumot).' },
        { term: 'Birlamchi kalit (Primary Key)', def: 'Jadvaldagi har bir yozuvni yagona va takrorlanmas tarzda identifikatsiya qiluvchi maydon (bo‘sh/NULL bo‘lishi mumkin emas).' },
        { term: 'Indeks (Index)', def: 'Katta jadvallarda ma’lumotlarni qidirish va saralash tezligini keskin oshiruvchi ichki ko‘rsatkich (kitob mundarijasi kabi).' }
      ]
    },
    stage2: [
      {
        heading: 'Jadvallar tuzish: Maydonlar, yozuvlar va ma’lumotlar turlari',
        paragraphs: [
          'MS Access da bazani loyihalash «Table Design» (Jadval konstruktori) dan boshlanadi. Har bir maydon uchun aniq ma’lumot turi (Data Type) tanlanadi — bu xotirani tejaydi va noto‘g‘ri ma’lumot kiritilishini oldini oladi:\n• Short Text / Long Text — ism, manzil, izohlar (255 belgigacha yoki katta matn);\n• Number — yosh, miqdor, ball (hisob-kitob qilinadigan sonlar);\n• Date/Time — tug‘ilgan sana, hujjat vaqti;\n• Currency — narx, ish haqi, moliyaviy summalar (yaxlitlash xatolarisiz);\n• AutoNumber — har bir yangi yozuvga avtomatik 1, 2, 3… tartib raqami beruvchi hisoblagich;\n• Yes/No — mantiqiy (Ha/Yo‘q) holat.'
        ]
      },
      {
        heading: 'Birlamchi kalit (Primary Key), indekslar, kodlar va bog‘lanishlar',
        paragraphs: [
          'Birlamchi kalit (masalan, Oquvchi_ID, Pasport_Raqami yoki Mahsulot_Kodi) ikki xil yozuvning adashib ketmasligini kafolatlaydi. Ikki jadvalni bog‘lashda (masalan, «Sinflar» va «O‘quvchilar») birinchi jadvalning Primary Key maydoni ikkinchi jadvalda Tashqi kalit (Foreign Key) sifatida ishlatilib, «Birga-ko‘p» (1:N) bog‘lanishi o‘rnatiladi.',
          'Indekslar ko‘p qidiriladigan maydonlarga (masalan, Familiya yoki Kod) qo‘yiladi: «Yes (No Duplicates)» takrorlanishni taqiqlaydi, «Yes (Duplicates OK)» esa bir xil familiyali shaxslarni tez qidirishga yordam beradi.'
        ]
      },
      {
        heading: 'Tashqi manbalardan ma’lumotlarni import va eksport qilish',
        paragraphs: [
          'Real ishda ma’lumotlar ko‘pincha Excel (.xlsx), matnli/CSV fayllar yoki boshqa Access bazalarida tayyor bo‘ladi. «External Data» (Tashqi ma’lumotlar) yorlig‘i orqali ularni qayta termasdan bir necha soniyada Import qilish (bazaga yuklash) hamda tayyor jadvallar va so‘rov natijalarini Excel, PDF yoki Word formatlariga Eksport qilish mumkin.'
        ]
      },
      {
        heading: 'Formalar (Form Wizard) va Master yordamida hisobotlar (Reports) + diagrammalar',
        paragraphs: [
          'Jadvalning o‘ziga bevosita ma’lumot kiritishda operator xato qilishi mumkin. Shu sababli «Create → Form Wizard» (Forma ustasi) yordamida foydalanuvchi uchun qulay kiritish oynasi — Forma yaratiladi. Unda maydonlar, ochiluvchi ro‘yxatlar va boshqaruv tugmalari (Saqlash, Yangi yozuv, Qidirish) joylashadi.',
          'Chop etish va rahbariyatga topshirish uchun «Create → Report Wizard» (Hisobot ustasi / Master) qo‘llaniladi: u bosqichma-bosqich kerakli maydonlarni tanlash, guruhlash (masalan, sinf yoki bo‘lim bo‘yicha), saralash, yig‘indi/o‘rtacha qiymatlarni hisoblash hamda hisobotga ko‘rgazmali diagrammalar (Insert Chart) qo‘shish imkonini beradi.'
        ]
      }
    ],
    stage3: [
      { label: 'Birlamchi kalit qoidasi', value: 'Qiymati takrorlanmas (Unique) va bo‘sh bo‘lmasligi (Not Null) shart' },
      { label: 'Ma’lumot yaxlitligi (Referential Integrity)', value: 'Bog‘langan jadvallarda asosiy yozuvsiz yetim yozuvlar paydo bo‘lishini taqiqlash' },
      { label: 'Fayl formati', value: 'MS Access zamonaviy ma’lumotlar bazasi fayl kengaytmasi: .accdb' }
    ],
    stage4: 'Kutubxonalar, poliklinikalar, kadrlar bo‘limi va savdo omborlarida minglab yozuvlarni Excel da saqlash noqulay va xatolarga moyil bo‘ladi. Kompyuter operatori MS Access da relyatsion bazani tuzib, ma’lumot kiritish uchun qulay Forma yaratadi va har oy oxirida Master yordamida diagrammali rasmiy Hisobotni 1 daqiqada chop etib beradi.',
    stage5: {
      theory: [
        { q: 'Relyatsion ma’lumotlar bazasida Jadval, Maydon (Field) va Yozuv (Record) nima?', a: 'Jadval — ma’lumotlar saqlanadigan asosiy struktura; Maydon — jadval ustuni (xususiyat); Yozuv — jadval satri (bitta obyekt haqidagi to‘liq ma’lumot).' },
        { q: 'Birlamchi kalit (Primary Key) va Indeks nima uchun kerak?', a: 'Primary Key har bir yozuvning takrorlanmasligini ta’minlaydi va jadvallarni bog‘lashga xizmat qiladi; Indeks esa katta bazalarda qidirish va saralashni tezlashtiradi.' },
        { q: 'Forma (Form) va Hisobot (Report) obyektlari vazifasi jihatidan qanday farq qiladi?', a: 'Forma ekranda ma’lumotlarni qulay kiritish va tahrirlash uchun; Hisobot esa ma’lumotlarni guruhlab, tahlil qilib va diagrammalar bilan qog‘ozga/PDF ga chiroyli chop etish uchun yaratiladi.' }
      ],
      cases: [
        { q: 'Vaziyat 1: «Xodimlar» jadvalida «Familiya» maydonini Birlamchi kalit (Primary Key) qilib belgilashdi. Bir oydan keyin familiyasi bir xil ikkinchi xodim ishga kirdi va baza uni kiritishga ruxsat bermadi. Xato nimada va qanday tuzatiladi?', a: 'Familiya takrorlanishi mumkin bo‘lgani uchun Primary Key bo‘la olmaydi. Jadvalga AutoNumber turidagi «Xodim_ID» (yoki JSHSHIR) maydonini qo‘shib, uni Birlamchi kalit qilish kerak.' },
        { q: 'Vaziyat 2: Maktab buxgalteriyasida 500 ta jihoz ro‘yxati Excel (.xlsx) da turibdi. Uni Access bazasiga qo‘lda qayta termasdan qanday o‘tkazasiz?', a: 'MS Access da «External Data → New Data Source → From File → Excel» orqali tayyor fayl Import qilinadi, birinchi qator ustun nomlari sifatida belgilanadi va AutoNumber kaliti qo‘shiladi.' }
      ]
    }
  },
  {
    id: 'm10',
    number: 10,
    hours: 16,
    grade: '11-sinf',
    title: 'Frilanserlik, mehnat bozori va malaka sertifikati',
    subtitle: 'Frilanserlik mohiyati, kompyuter operatori onlayn xizmatlari, frilans birjalari va 2-darajali milliy malaka sertifikati',
    stage1: {
      intro: 'Raqamli iqtisodiyot sharoitida kasb egallagan yoshlar nafaqat an’anaviy ofis ish o‘rinlarida, balki internet orqali mustaqil xizmat ko‘rsatish — frilanserlik bozorida ham daromad topish imkoniyatiga ega. 10–11-sinf dasturining yakuniy maqsadi o‘quvchini real mehnat bozoriga va 2-darajali davlat malaka sertifikatiga tayyorlashdir.',
      terms: [
        { term: 'Frilanserlik (Freelance)', def: 'Muayyan korxona shtatiga doimiy bog‘lanmasdan, turli buyurtmachilarning topshiriqlarini shartnoma asosida mustaqil (odatda masofadan) bajarish faoliyati.' },
        { term: 'Data Entry (Ma’lumotlarni kiritish)', def: 'Qog‘oz hujjatlar, skanerlar, PDF yoki veb-saytlardagi ma’lumotlarni MS Excel, Word yoki CRM tizimlariga tezkor va xatosiz kiritish xizmati.' },
        { term: 'Transkripsiya', def: 'Audio yoki video yozuvlardagi nutqni (intervyu, ma’ruza, yig‘ilish) imlo qoidalariga muvofiq matn shakliga o‘tkazish xizmati.' },
        { term: 'Milliy malakalar ramkasi (2-daraja)', def: 'O‘zbekiston Respublikasida kasbiy bilim, ko‘nikma va malaka darajasini tasdiqlovchi davlat tizimi; 2-daraja kasbiy ta’lim bitiruvchisining rasmiy mehnat faoliyatiga layoqatini bildiradi.' }
      ]
    },
    stage2: [
      {
        heading: 'Frilanserlikning afzalliklari, qiyinchiliklari va operator xizmat sohalari',
        paragraphs: [
          'Afzalliklari: moslashuvchan ish grafigi, uydan turib xalqaro va mahalliy mijozlar bilan ishlash, daromadning bevosita malaka va tezlikka bog‘liqligi. Qiyinchiliklari: barqaror buyurtmalar oqimini o‘zi topishi, yuqori shaxsiy intizom (vaqtni boshqarish — time management) zarurligi va raqobat.',
          'Kompyuter operatori uchun talab yuqori bo‘lgan frilans yo‘nalishlari:\n• Tezkor matn terish va hujjatlarni formatlash (Word, PDF dan Word ga o‘tkazish);\n• Transkripsiya (audio/video materiallarni matnga tushirish);\n• Ma’lumotlarni kiritish (Data Entry) va elektron jadvallar (Excel hisobotlar, formulalar);\n• Taqdimotlar (PowerPoint) dizayni va vizual bezash;\n• Kontent-menejerlik (saytlar, internet-do‘konlar va Telegram/ijtimoiy tarmoqlarga mahsulot va maqolalar joylash).'
        ]
      },
      {
        heading: 'Mashhur frilans birjalari va profil ochish tartibi',
        paragraphs: [
          'Xalqaro va mintaqaviy mashhur birjalar: Upwork (yirik xalqaro loyihalar), Fiverr va Kwork (tayyor xizmat paketlari — «gig/kwork» sotish, boshlovchilar uchun qulay), Freelancer.com hamda mahalliy O‘zbekiston Telegram-kanallari va IT-platformalari.',
          'Profil ochish va ilk buyurtma olish tartibi: 1) ro‘yxatdan o‘tish va shaxsni tasdiqlash (verifikatsiya); 2) aniq ixtisoslik va sifatli profil tavsifi (qaysi dasturlarni bilishi, qanday muammoni hal qilishi); 3) portfolio joylash (kamida 3–5 ta eng yaxshi Word, Excel, PowerPoint va Access amaliy ishlari namunalari); 4) mijoz vazifasini diqqat bilan o‘qib, shablon emas, balki aniq muddat va yechim ko‘rsatilgan shaxsiy taklif (Proposal) yuborish.'
        ]
      },
      {
        heading: 'O‘zbekiston Respublikasi Milliy malakalar ramkasining 2-darajali sertifikati',
        paragraphs: [
          'Umumiy o‘rta ta’lim maktabining 10–11-sinflarida 204 soatlik «Kompyuter operatori» kasbiy dasturini to‘liq o‘zlashtirib, yakuniy nazariy va amaliy malaka imtihonidan muvaffaqiyatli o‘tgan bitiruvchilarga O‘zbekiston Respublikasi Milliy malakalar ramkasining 2-darajali malaka sertifikati (yoki davlat namunasidagi kasbiy malaka hujjati) beriladi.',
          'Yuridik kuchi va ishga joylashish imkoniyatlari: ushbu sertifikat bitiruvchining rasmiy kasbiy malakasini tasdiqlaydi hamda unga maktabni tugatishi bilanoq davlat tashkilotlari, banklar, xususiy korxonalar, o‘quv markazlari, savdo va xizmat ko‘rsatish sohalarida «Kompyuter operatori», «Ofis-menejer yordamchisi», «Ma’lumotlar bazasi operatori» lavozimlarida rasman ish boshlash yoki o‘zini o‘zi band qilgan shaxs sifatida frilanserlik qilish huquqini beradi.'
        ]
      }
    ],
    stage3: [
      { label: 'O‘quv dasturi umumiy hajmi', value: '204 soat (10–11-sinflar kesimida 10 ta kasbiy modul)' },
      { label: 'Malaka darajasi', value: 'O‘zbekiston Respublikasi Milliy malakalar ramkasi — 2-daraja' },
      { label: 'Frilans xavfsizlik qoidasi', value: 'To‘lovlarni faqat birjaning himoyalangan (Escrow / Xavfsiz bitim) tizimi orqali amalga oshirish' },
      { label: 'Portfolio standarti', value: 'Kamida 3–5 ta real amaliy namuna (PDF hujjat, Excel tahlil, PowerPoint taqdimot)' }
    ],
    stage4: '11-sinf bitiruvchisi qo‘lida 2-darajali malaka sertifikati va tayyor portfolio bilan oliy o‘quv yurtiga kirishga tayyorlanish barobarida yarim stavkada ofis operatori yoki masofaviy frilanser sifatida halol daromad topishi, o‘z kasbiy tajribasini 18 yoshidayoq boshlashi mumkin.',
    stage5: {
      theory: [
        { q: 'Frilanserlikning asosiy afzalliklari va qiyinchiliklari nimalardan iborat?', a: 'Afzalliklari: erkin grafik, masofadan ishlash, cheksiz bozor. Qiyinchiliklari: buyurtmalarni mustaqil topish, yuqori intizom va raqobat sharoitida obro‘ (reyting) yig‘ish.' },
        { q: 'Kompyuter operatori onlayn frilans birjalarida qaysi 5 ta yo‘nalishda xizmat ko‘rsata oladi?', a: 'Matn terish/formatlash, transkripsiya, ma’lumotlarni kiritish (Data Entry), kontent-menejerlik, MS Excel jadvallari va MS PowerPoint taqdimotlarini tayyorlash.' },
        { q: '2-darajali malaka sertifikati bitiruvchiga qanday yuridik va amaliy imkoniyatlar beradi?', a: 'U O‘zbekiston Respublikasi Milliy malakalar ramkasi asosida rasmiy kasbiy malakani tasdiqlaydi va davlat hamda xususiy tashkilotlarda kompyuter operatori sifatida rasman ishga joylashish imkonini beradi.' }
      ],
      cases: [
        { q: 'Vaziyat 1: Frilans birjasida yangi profil ochdingiz, ammo 10 ta buyurtmaga faqat «Salom, men buni qila olaman» deb yozib javob ololmadingiz. Taklifingizni (Proposal) qanday o‘zgartirasiz?', a: 'Mijoz vazifasini o‘qiganingizni ko‘rsating, aynan qanday usulda va qancha vaqtda bajarishingizni aniq yozing hamda portfoliongizdan o‘xshash 1–2 ta ish namunasini biriktiring.' },
        { q: 'Vaziyat 2: Noma’lum mijoz birjadan tashqariga chiqib, oldindan to‘lovsiz 50 betlik hujjatni terib berishni, pulini keyin tashlab berishini aytdi. Qanday yo‘l tutasiz?', a: 'Xavfsizlik qoidasiga ko‘ra birjadan tashqariga chiqmaslik kerak; faqat birjaning «Xavfsiz bitim» (Escrow) tizimi orqali yoki katta loyihalarda bosqichma-bosqich oldindan kelishilgan to‘lov bilan ishlash lozim.' }
      ]
    }
  }
];


/* ==========================================================================
   Kompyuter Operatori — Nazariy Darslik + Ichki Slaydlar Taqdimoti Mantig'i
   ========================================================================== */

(function () {
  'use strict';

  const ALL_MODULES = [...MODULES_PART_1, ...MODULES_PART_2];
  const SLIDES_DATA = typeof MODULE_SLIDES_MANIFEST !== 'undefined' ? MODULE_SLIDES_MANIFEST : {};

  const STORAGE_KEYS = {
    READ: 'ko_textbook_read_v2',
    THEME: 'ko_textbook_theme_v2',
    FONT: 'ko_textbook_font_v2',
    ACTIVE: 'ko_textbook_active_v2'
  };

  function safeGet(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSet(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      // Sandbox yoki maxfiy rejimda xatolikni yumshoq o'tkazib yuborish
    }
  }

  const state = {
    activeModuleId: safeGet(STORAGE_KEYS.ACTIVE, 'm1'),
    readModules: safeGet(STORAGE_KEYS.READ, {}),
    fontSize: safeGet(STORAGE_KEYS.FONT, 16),
    searchQuery: '',
    slideIndices: {}
  };

  if (!ALL_MODULES.some((m) => m.id === state.activeModuleId)) {
    state.activeModuleId = 'm1';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatParagraphs(text) {
    return escapeHtml(text).replace(/\n/g, '<br>');
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function getSlideIndex(modId) {
    return state.slideIndices[modId] || 0;
  }

  function setSlideIndex(modId, idx) {
    const info = SLIDES_DATA[modId];
    if (!info || !info.slides || info.slides.length === 0) return;
    const total = info.slides.length;
    const clamped = ((idx % total) + total) % total;
    state.slideIndices[modId] = clamped;
    updateSlideViewerDOM(modId);
  }

  function updateSlideViewerDOM(modId) {
    const info = SLIDES_DATA[modId];
    if (!info || !info.slides || info.slides.length === 0) return;
    const idx = getSlideIndex(modId);
    const total = info.slides.length;

    const img = document.getElementById('active-slide-img');
    const counter = document.getElementById('slide-counter-badge');
    const thumbs = document.querySelectorAll('#slide-thumbs-strip button[data-slide-idx]');

    if (img) {
      img.src = info.slides[idx];
      img.alt = `${modId.toUpperCase()} — ${idx + 1}-slayd`;
    }
    if (counter) {
      counter.textContent = `${idx + 1} / ${total} slayd`;
    }
    thumbs.forEach((btn) => {
      const i = Number(btn.getAttribute('data-slide-idx'));
      btn.className = i === idx
        ? 'relative shrink-0 w-24 sm:w-28 aspect-video rounded-lg overflow-hidden ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-slate-900 transition-all'
        : 'relative shrink-0 w-24 sm:w-28 aspect-video rounded-lg overflow-hidden opacity-65 hover:opacity-100 border border-slate-200 dark:border-slate-700 transition-all';
    });
  }

  // -------------------- THEME & FONT SIZE --------------------
  function applyTheme(isDark) {
    document.documentElement.classList.toggle('dark', isDark);
    const moon = document.getElementById('theme-icon-moon');
    const sun = document.getElementById('theme-icon-sun');
    if (moon && sun) {
      moon.classList.toggle('hidden', isDark);
      sun.classList.toggle('hidden', !isDark);
    }
    safeSet(STORAGE_KEYS.THEME, isDark ? 'dark' : 'light');
  }

  function initTheme() {
    const saved = safeGet(STORAGE_KEYS.THEME, null);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved ? saved === 'dark' : prefersDark);
  }

  function applyFontSize(px) {
    const clamped = Math.max(14, Math.min(20, px));
    state.fontSize = clamped;
    document.documentElement.style.setProperty('--reading-font-size', `${clamped}px`);
    safeSet(STORAGE_KEYS.FONT, clamped);
  }

  // -------------------- SIDEBAR MUNDARIJA --------------------
  function renderSidebar() {
    const listEl = document.getElementById('sidebar-modules-list');
    const progressText = document.getElementById('sidebar-progress-text');
    const progressBar = document.getElementById('sidebar-progress-bar');
    if (!listEl) return;

    const readCount = ALL_MODULES.filter((m) => Boolean(state.readModules[m.id])).length;
    const pct = Math.round((readCount / ALL_MODULES.length) * 100);
    if (progressText) progressText.textContent = `${readCount} / ${ALL_MODULES.length} modul`;
    if (progressBar) progressBar.style.width = `${pct}%`;

    listEl.innerHTML = ALL_MODULES.map((mod) => {
      const isActive = mod.id === state.activeModuleId;
      const isRead = Boolean(state.readModules[mod.id]);
      const slideCount = SLIDES_DATA[mod.id] ? SLIDES_DATA[mod.id].slides.length : 0;

      const subNav = isActive ? `
        <div class="ml-6 mt-1.5 mb-2 pl-3 border-l-2 border-blue-200 dark:border-blue-800 space-y-1 text-xs">
          ${slideCount > 0 ? `<a href="#stage-slides" class="sidebar-anchor block py-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline">Taqdimot (${slideCount} slayd)</a>` : ''}
          <a href="#stage-1" class="sidebar-anchor block py-1 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">1. Nazariy asos va atamalar</a>
          <a href="#stage-2" class="sidebar-anchor block py-1 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">2. Batafsil tahlil</a>
          <a href="#stage-3" class="sidebar-anchor block py-1 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">3. Standartlar va me’yorlar</a>
          <a href="#stage-4" class="sidebar-anchor block py-1 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">4. Amaliy qo‘llanilishi</a>
          <a href="#stage-5" class="sidebar-anchor block py-1 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">5. Tekshirish savollari</a>
        </div>
      ` : '';

      return `
        <div>
          <button
            type="button"
            data-select-module="${mod.id}"
            class="w-full text-left px-3 py-2.5 rounded-xl flex items-start gap-2.5 transition-colors ${
              isActive
                ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-semibold'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
            }"
          >
            <span class="w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
              isRead
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300'
                : isActive
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
            }">
              ${isRead ? '✓' : mod.number}
            </span>
            <span class="flex-1 min-w-0">
              <span class="block text-sm leading-snug">${escapeHtml(mod.title)}</span>
              <span class="block text-[11px] font-normal text-slate-400 dark:text-slate-500 mt-0.5">${mod.grade} • ${mod.hours} soat${slideCount ? ` • ${slideCount} slayd` : ''}</span>
            </span>
          </button>
          ${subNav}
        </div>
      `;
    }).join('');
  }

  // -------------------- ASOSIY NAZARIY BOB + TAQDIMOTNI CHIZISH --------------------
  function renderActiveModule() {
    const container = document.getElementById('chapter-content');
    if (!container) return;

    const modIdx = ALL_MODULES.findIndex((m) => m.id === state.activeModuleId);
    const mod = ALL_MODULES[modIdx] || ALL_MODULES[0];
    const slideInfo = SLIDES_DATA[mod.id];
    const curSlideIdx = getSlideIndex(mod.id);

    const slidesSectionHtml = slideInfo && slideInfo.slides && slideInfo.slides.length > 0 ? `
      <section id="stage-slides" class="scroll-mt-20 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4 shadow-xs">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
              <i data-lucide="presentation" class="w-4 h-4"></i>
            </span>
            <div>
              <h2 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-tight">${mod.number}-modul taqdimoti (Slaydlar)</h2>
              <p class="text-xs text-slate-500 dark:text-slate-400">Slaydlarni tugmalar yoki klaviatura strelkalari (← / →) bilan almashtiring</p>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <span id="slide-counter-badge" class="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200">
              ${curSlideIdx + 1} / ${slideInfo.slides.length} slayd
            </span>
            <button id="slide-fullscreen-btn" type="button" title="To'liq ekranda ko'rish" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors">
              <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
              <span class="hidden sm:inline">To‘liq ekran</span>
            </button>
            ${slideInfo.pptx && !window.__IS_CANVAS_PREVIEW__ ? `
              <a href="${escapeHtml(slideInfo.pptx)}" download class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors">
                <i data-lucide="download" class="w-3.5 h-3.5"></i>
                <span>PPTX</span>
              </a>
            ` : ''}
          </div>
        </div>

        <!-- 16:9 Slide Stage -->
        <div id="slide-stage-wrapper" class="relative rounded-xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 aspect-video flex items-center justify-center group">
          <img
            id="active-slide-img"
            src="${slideInfo.slides[curSlideIdx]}"
            alt="${mod.number}-modul — ${curSlideIdx + 1}-slayd"
            class="w-full h-full object-contain select-none"
          />

          <button id="slide-prev-btn" type="button" aria-label="Oldingi slayd" class="no-print absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white flex items-center justify-center shadow-lg transition-all">
            <i data-lucide="chevron-left" class="w-5 h-5"></i>
          </button>

          <button id="slide-next-btn" type="button" aria-label="Keyingi slayd" class="no-print absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-slate-900 text-white flex items-center justify-center shadow-lg transition-all">
            <i data-lucide="chevron-right" class="w-5 h-5"></i>
          </button>
        </div>

        <!-- Thumbnail Strip -->
        <div id="slide-thumbs-strip" class="no-print flex items-center gap-2.5 overflow-x-auto pb-1 pt-1">
          ${slideInfo.slides.map((src, i) => `
            <button
              type="button"
              data-slide-idx="${i}"
              aria-label="${i + 1}-slaydga o'tish"
              class="${i === curSlideIdx
                ? 'relative shrink-0 w-24 sm:w-28 aspect-video rounded-lg overflow-hidden ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-slate-900 transition-all'
                : 'relative shrink-0 w-24 sm:w-28 aspect-video rounded-lg overflow-hidden opacity-65 hover:opacity-100 border border-slate-200 dark:border-slate-700 transition-all'
              }"
            >
              <img src="${src}" alt="${i + 1}-slayd" class="w-full h-full object-cover" loading="lazy" />
              <span class="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-slate-950/75 text-[10px] font-bold text-white">${i + 1}</span>
            </button>
          `).join('')}
        </div>
      </section>
    ` : '';

    const termsHtml = mod.stage1.terms.map((t) => `
      <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70">
        <dt class="text-sm font-bold text-slate-900 dark:text-white mb-1">${escapeHtml(t.term)}</dt>
        <dd class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(t.def)}</dd>
      </div>
    `).join('');

    const stage2Html = mod.stage2.map((sec, idx) => `
      <div class="space-y-2.5">
        <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-baseline gap-2">
          <span class="text-blue-600 dark:text-blue-400 font-extrabold">2.${idx + 1}.</span>
          <span>${escapeHtml(sec.heading)}</span>
        </h3>
        <div class="reading-body text-slate-700 dark:text-slate-300">
          ${sec.paragraphs.map((p) => `<p>${formatParagraphs(p)}</p>`).join('')}
        </div>
      </div>
    `).join('');

    const stage3Html = mod.stage3.map((row) => `
      <tr class="border-b border-slate-100 dark:border-slate-800 last:border-b-0">
        <td class="py-3 px-4 font-semibold text-slate-900 dark:text-white w-2/5 align-top">${escapeHtml(row.label)}</td>
        <td class="py-3 px-4 text-slate-700 dark:text-slate-300 align-top">${escapeHtml(row.value)}</td>
      </tr>
    `).join('');

    const theoryQsHtml = mod.stage5.theory.map((item, idx) => `
      <details class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <summary class="px-4 py-3.5 cursor-pointer flex items-start justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
          <span class="text-sm font-semibold text-slate-900 dark:text-white"><span class="text-blue-600 dark:text-blue-400 font-bold mr-1.5">${idx + 1}.</span>${escapeHtml(item.q)}</span>
          <i data-lucide="chevron-down" class="summary-chevron w-4 h-4 text-slate-400 shrink-0 mt-0.5"></i>
        </summary>
        <div class="px-4 pb-4 pt-2 text-sm text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 leading-relaxed">
          <span class="font-bold text-emerald-700 dark:text-emerald-400">Tayanch javob: </span>${escapeHtml(item.a)}
        </div>
      </details>
    `).join('');

    const casesHtml = mod.stage5.cases.map((item) => `
      <details class="rounded-xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/40 dark:bg-amber-950/20 overflow-hidden">
        <summary class="px-4 py-3.5 cursor-pointer flex items-start justify-between gap-3 hover:bg-amber-50/80 dark:hover:bg-amber-950/40 transition-colors">
          <span class="text-sm font-semibold text-slate-900 dark:text-white">${escapeHtml(item.q)}</span>
          <i data-lucide="chevron-down" class="summary-chevron w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"></i>
        </summary>
        <div class="px-4 pb-4 pt-2 text-sm text-slate-700 dark:text-slate-300 border-t border-amber-200/60 dark:border-amber-900/50 leading-relaxed">
          <span class="font-bold text-amber-700 dark:text-amber-300">Amaliy yechim: </span>${escapeHtml(item.a)}
        </div>
      </details>
    `).join('');

    container.innerHTML = `
      <!-- Chapter Header -->
      <header class="pb-6 border-b border-slate-200 dark:border-slate-800 space-y-3">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span class="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">${mod.number}-MODUL</span>
          <span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">${mod.grade}</span>
          <span class="px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">${mod.hours} soat (204 soatlik dastur)</span>
        </div>
        <h1 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          ${escapeHtml(mod.title)}
        </h1>
        <p class="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
          ${escapeHtml(mod.subtitle)}
        </p>
      </header>

      <!-- ICHKI SLAYDLAR TAQDIMOTI -->
      ${slidesSectionHtml}

      <!-- 1-BOSQICH: NAZARIY ASOS VA ATAMALAR -->
      <section id="stage-1" class="scroll-mt-20 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5 shadow-xs">
        <div class="flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">1</span>
          <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">Nazariy asos va asosiy tushunchalar</h2>
        </div>
        <div class="reading-body text-slate-700 dark:text-slate-300">
          <p>${formatParagraphs(mod.stage1.intro)}</p>
        </div>
        <dl class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          ${termsHtml}
        </dl>
      </section>

      <!-- 2-BOSQICH: BATAFSIL TAHLIL -->
      <section id="stage-2" class="scroll-mt-20 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-xs">
        <div class="flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">2</span>
          <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">O‘quvchi o‘rganishi shart bo‘lgan bilimlar (Batafsil tahlil)</h2>
        </div>
        <div class="space-y-6 divide-y divide-slate-100 dark:divide-slate-800 [&>div:not(:first-child)]:pt-6">
          ${stage2Html}
        </div>
      </section>

      <!-- 3-BOSQICH: STANDARTLAR, ME'YORLAR VA XAVFSIZLIK -->
      <section id="stage-3" class="scroll-mt-20 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5 shadow-xs">
        <div class="flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-lg bg-teal-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">3</span>
          <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">Standartlar, me’yorlar va xavfsizlik talablari</h2>
        </div>
        <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700">
                <th class="py-3 px-4 font-bold text-slate-700 dark:text-slate-200">Parametr / Talab</th>
                <th class="py-3 px-4 font-bold text-slate-700 dark:text-slate-200">Belgilangan me’yor va tavsiya</th>
              </tr>
            </thead>
            <tbody>
              ${stage3Html}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 4-BOSQICH: HAYOTIY VA AMALIY QO'LLANILISHI -->
      <section id="stage-4" class="scroll-mt-20 rounded-2xl bg-gradient-to-br from-blue-50/80 to-teal-50/50 dark:from-slate-900 dark:to-slate-900 border border-blue-200/70 dark:border-slate-800 p-6 sm:p-8 space-y-3">
        <div class="flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-lg bg-indigo-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">4</span>
          <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">Hayotiy va amaliy qo‘llanilishi</h2>
        </div>
        <div class="reading-body text-slate-700 dark:text-slate-300">
          <p>${formatParagraphs(mod.stage4)}</p>
        </div>
      </section>

      <!-- 5-BOSQICH: O'Z-O'ZINI TEKSHIRISH SAVOLLARI -->
      <section id="stage-5" class="scroll-mt-20 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5 shadow-xs">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div class="flex items-center gap-2.5">
            <span class="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 text-xs font-extrabold flex items-center justify-center shrink-0">5</span>
            <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">O‘z-o‘zini tekshirish savollari va vaziyatli topshiriqlar</h2>
          </div>
          <span class="text-xs text-slate-500 dark:text-slate-400">Tayanch javobni ko‘rish uchun savol ustiga bosing</span>
        </div>

        <div class="space-y-3">
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Nazariy nazorat savollari (3 ta)</h3>
          <div class="space-y-2.5">${theoryQsHtml}</div>
        </div>

        <div class="space-y-3 pt-2">
          <h3 class="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">Amaliy vaziyatli savollar — Case-Study (2 ta)</h3>
          <div class="space-y-2.5">${casesHtml}</div>
        </div>
      </section>
    `;

    // Bind inline slide controls
    const slidePrev = document.getElementById('slide-prev-btn');
    const slideNext = document.getElementById('slide-next-btn');
    const slideThumbs = document.getElementById('slide-thumbs-strip');
    const slideFs = document.getElementById('slide-fullscreen-btn');
    const stageWrap = document.getElementById('slide-stage-wrapper');

    if (slidePrev) slidePrev.addEventListener('click', () => setSlideIndex(mod.id, getSlideIndex(mod.id) - 1));
    if (slideNext) slideNext.addEventListener('click', () => setSlideIndex(mod.id, getSlideIndex(mod.id) + 1));
    if (slideThumbs) {
      slideThumbs.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-slide-idx]');
        if (b) setSlideIndex(mod.id, Number(b.getAttribute('data-slide-idx')));
      });
    }
    if (slideFs && stageWrap) {
      slideFs.addEventListener('click', () => {
        try {
          if (document.fullscreenElement) {
            document.exitFullscreen();
          } else if (stageWrap.requestFullscreen) {
            stageWrap.requestFullscreen();
          }
        } catch (err) {
          // Fullscreen iframe ichida cheklangan bo'lishi mumkin
        }
      });
    }

    // Update Read Toggle & Prev/Next buttons
    const isRead = Boolean(state.readModules[mod.id]);
    const readBtn = document.getElementById('toggle-read-btn');
    const readLabel = document.getElementById('toggle-read-label');
    if (readBtn && readLabel) {
      readLabel.textContent = isRead ? 'O‘qilgan (Bekor qilish)' : 'O‘qildi deb belgilash';
      readBtn.className = isRead
        ? 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors shrink-0'
        : 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors shrink-0';
    }

    const prevBtn = document.getElementById('prev-module-btn');
    const nextBtn = document.getElementById('next-module-btn');
    const prevTitle = document.getElementById('prev-module-title');
    const nextTitle = document.getElementById('next-module-title');

    if (prevBtn && prevTitle) {
      if (modIdx > 0) {
        const p = ALL_MODULES[modIdx - 1];
        prevBtn.disabled = false;
        prevTitle.textContent = `${p.number}-modul: ${p.title}`;
      } else {
        prevBtn.disabled = true;
        prevTitle.textContent = 'Birinchi modul';
      }
    }

    if (nextBtn && nextTitle) {
      if (modIdx < ALL_MODULES.length - 1) {
        const n = ALL_MODULES[modIdx + 1];
        nextBtn.disabled = false;
        nextTitle.textContent = `${n.number}-modul: ${n.title}`;
      } else {
        nextBtn.disabled = true;
        nextTitle.textContent = 'Oxirgi modul';
      }
    }

    refreshIcons();
  }

  function selectModule(modId, scrollTop) {
    state.activeModuleId = modId;
    safeSet(STORAGE_KEYS.ACTIVE, modId);
    renderSidebar();
    renderActiveModule();
    closeMobileSidebar();
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // -------------------- FULL-TEXT SEARCH ACROSS ALL 10 MODULES --------------------
  function performSearch(query) {
    state.searchQuery = query;
    const panel = document.getElementById('search-results-panel');
    const list = document.getElementById('search-results-list');
    const heading = document.getElementById('search-results-heading');
    if (!panel || !list || !heading) return;

    const q = query.trim().toLowerCase();
    if (q.length < 2) {
      panel.classList.add('hidden');
      list.innerHTML = '';
      return;
    }

    const matches = ALL_MODULES.filter((mod) => {
      const corpus = [
        `${mod.number}-modul`,
        mod.title,
        mod.subtitle,
        mod.stage1.intro,
        ...mod.stage1.terms.map((t) => `${t.term} ${t.def}`),
        ...mod.stage2.map((s) => `${s.heading} ${s.paragraphs.join(' ')}`),
        ...mod.stage3.map((r) => `${r.label} ${r.value}`),
        mod.stage4,
        ...mod.stage5.theory.map((t) => `${t.q} ${t.a}`),
        ...mod.stage5.cases.map((c) => `${c.q} ${c.a}`)
      ].join(' ').toLowerCase();
      return corpus.includes(q);
    });

    panel.classList.remove('hidden');
    heading.textContent = `«${query.trim()}» bo‘yicha topilgan modullar (${matches.length} ta):`;

    if (matches.length === 0) {
      list.innerHTML = '<p class="text-sm text-slate-500 dark:text-slate-400">Ushbu so‘z bo‘yicha mos nazariy ma’lumot topilmadi.</p>';
      return;
    }

    list.innerHTML = matches.map((m) => `
      <button type="button" data-jump-module="${m.id}" class="w-full text-left p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 hover:bg-blue-50 dark:hover:bg-blue-950/40 border border-slate-200 dark:border-slate-700 transition-colors flex items-center justify-between gap-3">
        <div>
          <span class="text-xs font-bold text-blue-600 dark:text-blue-400">${m.number}-MODUL • ${m.grade}</span>
          <div class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(m.title)}</div>
          <div class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(m.subtitle)}</div>
        </div>
        <i data-lucide="arrow-right" class="w-4 h-4 text-slate-400 shrink-0"></i>
      </button>
    `).join('');

    refreshIcons();
  }

  // -------------------- MOBILE SIDEBAR DRAWER --------------------
  function openMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('mobile-sidebar-backdrop');
    if (sidebar) sidebar.classList.remove('-translate-x-full');
    if (backdrop) backdrop.classList.remove('hidden');
  }

  function closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('mobile-sidebar-backdrop');
    if (sidebar) sidebar.classList.add('-translate-x-full');
    if (backdrop) backdrop.classList.add('hidden');
  }

  // -------------------- EVENT BINDING --------------------
  function bindEvents() {
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        applyTheme(!document.documentElement.classList.contains('dark'));
      });
    }

    const decBtn = document.getElementById('font-decrease-btn');
    const incBtn = document.getElementById('font-increase-btn');
    if (decBtn) decBtn.addEventListener('click', () => applyFontSize(state.fontSize - 1));
    if (incBtn) incBtn.addEventListener('click', () => applyFontSize(state.fontSize + 1));

    const printBtn = document.getElementById('print-btn');
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    const openSb = document.getElementById('sidebar-open-btn');
    const closeSb = document.getElementById('sidebar-close-btn');
    const backdrop = document.getElementById('mobile-sidebar-backdrop');
    if (openSb) openSb.addEventListener('click', openMobileSidebar);
    if (closeSb) closeSb.addEventListener('click', closeMobileSidebar);
    if (backdrop) backdrop.addEventListener('click', closeMobileSidebar);

    const sidebarList = document.getElementById('sidebar-modules-list');
    if (sidebarList) {
      sidebarList.addEventListener('click', (e) => {
        const modBtn = e.target.closest('button[data-select-module]');
        if (modBtn) {
          selectModule(modBtn.getAttribute('data-select-module'), true);
          return;
        }
        if (e.target.closest('.sidebar-anchor')) {
          closeMobileSidebar();
        }
      });
    }

    const readBtn = document.getElementById('toggle-read-btn');
    if (readBtn) {
      readBtn.addEventListener('click', () => {
        if (state.readModules[state.activeModuleId]) {
          delete state.readModules[state.activeModuleId];
        } else {
          state.readModules[state.activeModuleId] = true;
        }
        safeSet(STORAGE_KEYS.READ, state.readModules);
        renderSidebar();
        renderActiveModule();
      });
    }

    const prevBtn = document.getElementById('prev-module-btn');
    const nextBtn = document.getElementById('next-module-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const idx = ALL_MODULES.findIndex((m) => m.id === state.activeModuleId);
        if (idx > 0) selectModule(ALL_MODULES[idx - 1].id, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const idx = ALL_MODULES.findIndex((m) => m.id === state.activeModuleId);
        if (idx >= 0 && idx < ALL_MODULES.length - 1) selectModule(ALL_MODULES[idx + 1].id, true);
      });
    }

    const globalSearch = document.getElementById('global-search-input');
    const mobileSearch = document.getElementById('mobile-search-input');
    const clearSearch = document.getElementById('clear-search-btn');
    const resultsList = document.getElementById('search-results-list');

    if (globalSearch) {
      globalSearch.addEventListener('input', (e) => {
        if (mobileSearch) mobileSearch.value = e.target.value;
        performSearch(e.target.value);
      });
    }
    if (mobileSearch) {
      mobileSearch.addEventListener('input', (e) => {
        if (globalSearch) globalSearch.value = e.target.value;
        performSearch(e.target.value);
      });
    }
    if (clearSearch) {
      clearSearch.addEventListener('click', () => {
        if (globalSearch) globalSearch.value = '';
        if (mobileSearch) mobileSearch.value = '';
        performSearch('');
      });
    }
    if (resultsList) {
      resultsList.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-jump-module]');
        if (!btn) return;
        selectModule(btn.getAttribute('data-jump-module'), true);
        if (globalSearch) globalSearch.value = '';
        if (mobileSearch) mobileSearch.value = '';
        performSearch('');
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMobileSidebar();
        return;
      }
      // Qidiruv maydonida yozayotganda strelkalarni ushlab qolmaslik
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        setSlideIndex(state.activeModuleId, getSlideIndex(state.activeModuleId) + 1);
      } else if (e.key === 'ArrowLeft') {
        setSlideIndex(state.activeModuleId, getSlideIndex(state.activeModuleId) - 1);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    applyFontSize(state.fontSize);
    renderSidebar();
    renderActiveModule();
    bindEvents();
    refreshIcons();
  });
})();
