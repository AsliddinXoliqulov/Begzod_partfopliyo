import { useMemo, useState } from 'react'

const profileData = {
  fullName: 'Bexzod Jumamuratov Kramjonovich',
  academicTitle: 'Dotsent',
  faculty: 'Iqtisodiyot fakulteti',
  department: 'Buxgalteriya hisobi va audit',
  experience: '15+ yil ilmiy-pedagogik tajriba',
  email: 'professor@example.com',
  phone: '+998 90 123 45 67',
  officeHours: 'Dushanba - Juma, 09:00 - 16:00',
  address: "Toshkent shahri, Qori Niyoziy ko'chasi, 39-uy",
  avatar:
    'https://i.ibb.co/qMpsvNvv/photo-2024-03-03-11-42-25.jpg" alt="photo-2024-03-03-11-42-25',
}

const contentByTab = {
  maqolalar: [
    {
      title:
        "Ag'rar sohada ilmiy muassasani moliyalashtirish mexanizmini takomillashtirish",
      year: '2024',
      type: 'OAK',
      image:
        'https://newfk.ru/content/images/products/products-slider/prints/essay/avtoreferat.jpg?photolabId=3814&v=2F69BCAA158865B3C29D09CBE7630B9D',
      description:
        "Qishloq xo'jaligi ilmiy loyihalarini moliyalashtirish samaradorligini oshirish bo'yicha tahlil.",
    },
    {
      title:
        'Analysis and necessity of the financial condition of the enterprise',
      year: '2024',
      type: 'WoS',
      image:
        'https://newfk.ru/content/images/products/products-slider/prints/essay/avtoreferat.jpg?photolabId=3814&v=2F69BCAA158865B3C29D09CBE7630B9D',
      description:
        'Korxona moliyaviy holatini baholash zarurati va asosiy ko‘rsatkichlari bo‘yicha ilmiy maqola.',
    },
    {
      title:
        'Methods of financing agricultural scientific institutions and investment projects',
      year: '2024',
      type: 'WoS',
      image:
        'https://newfk.ru/content/images/products/products-slider/prints/essay/avtoreferat.jpg?photolabId=3814&v=2F69BCAA158865B3C29D09CBE7630B9D',
      description:
        'Agrar ilmiy muassasalarni moliyalashtirish usullari va investitsiya loyihalari.',
    },
    {
      title:
        'Analysis and necessity of the financial condition of the enterprise',
      year: '2024',
      type: 'WoS',
      image:
        'https://newfk.ru/content/images/products/products-slider/prints/essay/avtoreferat.jpg?photolabId=3814&v=2F69BCAA158865B3C29D09CBE7630B9D',
      description: 'Korxona moliyaviy holatini baholash va zarurati.',
    },
    {
      title:
        'Methods of financial analysis of the results of economic entities activities',
      year: '2024',
      type: 'WoS',
      image:
        'https://newfk.ru/content/images/products/products-slider/prints/essay/avtoreferat.jpg?photolabId=3814&v=2F69BCAA158865B3C29D09CBE7630B9D',
      description:
        'Iqtisodiy subyektlar faoliyat natijalarini moliyaviy tahlil qilish usullari.',
    },
    {
      title:
        'The current state of the digital economy in the agrarian sphere: problems and solutions',
      year: '2024',
      type: 'OAK',
      image:
        'https://newfk.ru/content/images/products/products-slider/prints/essay/avtoreferat.jpg?photolabId=3814&v=2F69BCAA158865B3C29D09CBE7630B9D',
      description:
        'Agrar sohada raqamli iqtisodiyotning joriy holati: muammolar va yechimlar.',
    },
    {
      title: 'Sustainable development in agriculture',
      year: '2023',
      type: 'WoS',
      image:
        'https://newfk.ru/content/images/products/products-slider/prints/essay/avtoreferat.jpg?photolabId=3814&v=2F69BCAA158865B3C29D09CBE7630B9D',
      description: "Qishloq xo'jaligida barqaror rivojlanish.",
    },
    {
      title: 'Financial management in agribusiness',
      year: '2023',
      type: 'OAK',
      image:
        'https://newfk.ru/content/images/products/products-slider/prints/essay/avtoreferat.jpg?photolabId=3814&v=2F69BCAA158865B3C29D09CBE7630B9D',
      description: 'Agrobiznesda moliyaviy boshqaruv.',
    },
    {
      title: 'Innovation in agricultural financing',
      year: '2022',
      type: 'WoS',
      image:
        'https://newfk.ru/content/images/products/products-slider/prints/essay/avtoreferat.jpg?photolabId=3814&v=2F69BCAA158865B3C29D09CBE7630B9D',
      description: "Qishloq xo'jaligini moliyalashtirishda innovatsiyalar.",
    },
    {
      title: 'Risk assessment in agricultural projects',
      year: '2022',
      type: 'OAK',
      image:
        'https://newfk.ru/content/images/products/products-slider/prints/essay/avtoreferat.jpg?photolabId=3814&v=2F69BCAA158865B3C29D09CBE7630B9D',
      description: 'Agrar loyihalarda risk baholash.',
    },
  ],
  kitoblar: [
    {
      title: "Suv xo'jaligida iqtisodiy tahlil asoslari",
      year: '2023',
      type: "O'quv qo'llanma",
      image:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
      description:
        'Talabalar uchun amaliy misollar bilan boyitilgan klassik va zamonaviy yondashuvlar.',
    },
    {
      title: 'Agrar iqtisodiyotda moliyaviy boshqaruv',
      year: '2022',
      type: 'Monografiya',
      image:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
      description:
        'Agrar korxonalarda moliyaviy strategiya, risklarni boshqarish va rentabellikni oshirish masalalari.',
    },
    {
      title: 'Buxgalteriya hisobi zamonaviy usullari',
      year: '2021',
      type: "O'quv qo'llanma",
      image:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
      description:
        'Zamonaviy buxgalteriya amaliyotlari va raqamli transformatsiya.',
    },
    {
      title: 'Audit va nazorat tizimlari',
      year: '2020',
      type: 'Monografiya',
      image:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
      description: 'Ichki nazorat va audit jarayonlarini takomillashtirish.',
    },
    {
      title: 'Moliyaviy tahlil asoslari',
      year: '2019',
      type: "O'quv qo'llanma",
      image:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
      description: 'Korxona moliyaviy holatini baholash usullari.',
    },
    {
      title: 'Iqtisodiy matematika',
      year: '2018',
      type: 'Darslik',
      image:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
      description: 'Iqtisodiy modellar va hisob-kitoblar.',
    },
    {
      title: 'Statistika asoslari',
      year: '2017',
      type: 'Darslik',
      image:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
      description: 'Statistik tahlil usullari iqtisodiyotda.',
    },
    {
      title: 'Marketing strategiyalari',
      year: '2016',
      type: 'Monografiya',
      image:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
      description: 'Zamonaviy marketing yondashuvlari.',
    },
    {
      title: 'Loyiha boshqaruvi',
      year: '2015',
      type: "O'quv qo'llanma",
      image:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
      description: 'Loyiha boshqaruvining asosiy printsiplari.',
    },
    {
      title: 'Raqamli iqtisodiyot',
      year: '2014',
      type: 'Monografiya',
      image:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
      description: 'Raqamli transformatsiya iqtisodiyotda.',
    },
    {
      title: 'Bank ishi asoslari',
      year: '2013',
      type: 'Darslik',
      image:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
      description: 'Bank operatsiyalari va moliyaviy xizmatlar.',
    },
    {
      title: 'Soliq tizimi',
      year: '2012',
      type: "O'quv qo'llanma",
      image:
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
      description: 'Soliq qonunchiligi va amaliyoti.',
    },
  ],
  taqdimotlar: [
    {
      title: 'Raqamli iqtisodiyot va agrar sektor',
      year: '2025',
      type: 'Konferensiya',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      description:
        'Universitetlararo ilmiy anjumanda taqdim etilgan asosiy trendlar va amaliy yechimlar.',
    },
    {
      title: 'Buxgalteriya tizimida AI texnologiyalari',
      year: '2024',
      type: 'Master-klass',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      description:
        'Sun’iy intellekt yordamida hisobot jarayonlarini avtomatlashtirish bo‘yicha taqdimot.',
    },
    {
      title: 'Moliyaviy tahlil innovatsiyalari',
      year: '2023',
      type: 'Seminar',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      description: 'Zamonaviy moliyaviy tahlil usullari.',
    },
    {
      title: 'Audit jarayonlari raqamli davrda',
      year: '2022',
      type: 'Konferensiya',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      description: 'Raqamli texnologiyalar auditda.',
    },
    {
      title: 'Iqtisodiy rivojlanish strategiyalari',
      year: '2021',
      type: 'Master-klass',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      description: "Mamlakat iqtisodiyotini rivojlantirish yo'llari.",
    },
    {
      title: 'Buxgalteriya dasturlari',
      year: '2020',
      type: 'Seminar',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      description: 'Zamonaviy buxgalteriya dasturlari.',
    },
    {
      title: 'Moliyaviy rejalashtirish',
      year: '2019',
      type: 'Konferensiya',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      description: 'Korxonalarda moliyaviy rejalashtirish.',
    },
    {
      title: 'Statistik tahlil iqtisodiyotda',
      year: '2018',
      type: 'Master-klass',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      description: 'Statistika iqtisodiy tahlilda.',
    },
    {
      title: 'Investitsiya loyihalari',
      year: '2017',
      type: 'Seminar',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      description: 'Investitsiya loyihalarini baholash.',
    },
    {
      title: 'Raqamli marketing',
      year: '2016',
      type: 'Konferensiya',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
      description: 'Raqamli marketing strategiyalari.',
    },
  ],
  loyihalar: [
    {
      title: 'Agrar ilmiy markazlar uchun grant monitoring tizimi',
      year: '2024',
      type: 'Ilmiy loyiha',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      description:
        'Grant mablag‘laridan foydalanish shaffofligini oshirish uchun web-yechim prototipi.',
    },
    {
      title: "Suv xo'jaligi korxonalari uchun KPI platformasi",
      year: '2023',
      type: 'Amaliy loyiha',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      description:
        'Korxonalar samaradorligini real vaqt rejimida baholash va solishtirish tizimi.',
    },
    {
      title: 'Raqamli buxgalteriya tizimi',
      year: '2022',
      type: 'Ilmiy loyiha',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      description: 'Kichik korxonalar uchun raqamli buxgalteriya.',
    },
    {
      title: 'Agrar statistika platformasi',
      year: '2021',
      type: 'Amaliy loyiha',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      description: "Agrar sektor statistikasini yig'ish va tahlil qilish.",
    },
    {
      title: 'Moliyaviy tahlil dasturi',
      year: '2020',
      type: 'Ilmiy loyiha',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      description: 'Avtomatlashtirilgan moliyaviy tahlil vositasi.',
    },
    {
      title: 'Investitsiya loyihalari monitoringi',
      year: '2019',
      type: 'Amaliy loyiha',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      description: 'Investitsiya loyihalarini kuzatish tizimi.',
    },
    {
      title: 'Elektron hukumat platformasi',
      year: '2018',
      type: 'Ilmiy loyiha',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      description: 'Davlat xizmatlarini raqamlashtirish.',
    },
    {
      title: "Buxgalteriya ta'lim platformasi",
      year: '2017',
      type: 'Amaliy loyiha',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      description: "Onlayn buxgalteriya ta'limi.",
    },
    {
      title: 'Agrar innovatsiyalar markazi',
      year: '2016',
      type: 'Ilmiy loyiha',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      description: 'Agrar innovatsiyalarni rivojlantirish.',
    },
    {
      title: 'Moliyaviy rejalashtirish vositasi',
      year: '2015',
      type: 'Amaliy loyiha',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      description: 'Shaxsiy moliyaviy rejalashtirish dasturi.',
    },
  ],
  tadbirlar: [
    {
      title: 'Xalqaro moliya va audit forumi',
      year: '2025',
      type: 'Moderator',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      description:
        'Ilmiy sessiyalar, panel muhokamalar va yosh tadqiqotchilar uchun mentorlik dasturi.',
    },
    {
      title: 'Ilmiy seminar: OAK va WoS nashr strategiyasi',
      year: '2024',
      type: 'Spiker',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      description:
        'Maqolalarni nufuzli jurnallarda chop etish bo‘yicha amaliy ko‘rsatmalar.',
    },
    {
      title: 'Buxgalteriya konferensiyasi',
      year: '2023',
      type: 'Moderator',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      description: 'Buxgalteriya sohasidagi yangiliklar.',
    },
    {
      title: 'Iqtisodiy forum',
      year: '2022',
      type: 'Spiker',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      description: 'Iqtisodiy rivojlanish masalalari.',
    },
    {
      title: 'Audit seminar',
      year: '2021',
      type: 'Moderator',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      description: 'Audit amaliyotlari.',
    },
    {
      title: 'Moliya master-klass',
      year: '2020',
      type: 'Spiker',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      description: 'Moliya boshqaruv master-klass.',
    },
    {
      title: 'Ilmiy anjuman',
      year: '2019',
      type: 'Moderator',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      description: 'Universitet ilmiy anjumani.',
    },
    {
      title: 'Konferensiya spiker',
      year: '2018',
      type: 'Spiker',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      description: 'Xalqaro konferensiyada spiker.',
    },
    {
      title: 'Seminar moderator',
      year: '2017',
      type: 'Moderator',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      description: 'Ilmiy seminar moderator.',
    },
    {
      title: 'Forum spiker',
      year: '2016',
      type: 'Spiker',
      image:
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
      description: 'Moliya forumida spiker.',
    },
  ],
  videolar: [
    {
      title: 'Moliyaviy tahlil asoslari (video dars)',
      year: '2024',
      type: 'YouTube',
      image:
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
      description:
        'Talabalar uchun kirish darsi: balans, pul oqimi va foyda-zarar hisobotlari tahlili.',
    },
    {
      title: "Ilmiy maqola yozish bo'yicha yo'riqnoma",
      year: '2023',
      type: 'Online kurs',
      image:
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
      description:
        'Research dizayn, iqtiboslash va maqola tuzilmasi bo‘yicha bosqichma-bosqich video seriya.',
    },
    {
      title: 'Buxgalteriya asoslari video',
      year: '2022',
      type: 'YouTube',
      image:
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
      description: 'Buxgalteriya asoslari darsi.',
    },
    {
      title: 'Audit video kurs',
      year: '2021',
      type: 'Online kurs',
      image:
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
      description: 'Audit jarayonlari video.',
    },
    {
      title: 'Iqtisodiy matematika video',
      year: '2020',
      type: 'YouTube',
      image:
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
      description: 'Iqtisodiy matematika darslari.',
    },
    {
      title: 'Statistika video seriyasi',
      year: '2019',
      type: 'Online kurs',
      image:
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
      description: 'Statistika asoslari video.',
    },
    {
      title: 'Moliya boshqaruv video',
      year: '2018',
      type: 'YouTube',
      image:
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
      description: 'Moliya boshqaruv darslari.',
    },
    {
      title: 'Investitsiya video kurs',
      year: '2017',
      type: 'Online kurs',
      image:
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
      description: 'Investitsiya asoslari.',
    },
    {
      title: 'Raqamli iqtisodiyot video',
      year: '2016',
      type: 'YouTube',
      image:
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
      description: 'Raqamli iqtisodiyot haqida.',
    },
    {
      title: 'Marketing video dars',
      year: '2015',
      type: 'Online kurs',
      image:
        'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
      description: 'Marketing strategiyalari video.',
    },
  ],
}

const tabs = [
  { id: 'maqolalar', label: 'Maqolalar' },
  { id: 'kitoblar', label: 'Kitoblar' },
  { id: 'taqdimotlar', label: 'Taqdimotlar' },
  { id: 'loyihalar', label: 'Loyihalar' },
  { id: 'tadbirlar', label: 'Tadbirlar' },
  { id: 'videolar', label: 'Videolar' },
]

function App() {
  const [activeTab, setActiveTab] = useState('maqolalar')
  const [isFullView, setIsFullView] = useState(false)
  const activeItems = useMemo(() => contentByTab[activeTab], [activeTab])
  const activeLabel = useMemo(
    () => tabs.find((tab) => tab.id === activeTab)?.label ?? '',
    [activeTab]
  )

  if (isFullView) {
    return (
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,#fefce8,#ffffff_45%)]">
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-slate-500">
                University Profile
              </p>
              <h1 className="font-serif text-2xl text-slate-900">
                {activeLabel} - Barcha
              </h1>
            </div>
            <button
              onClick={() => setIsFullView(false)}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
            >
              Ortga
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {activeItems.map((item) => (
              <article
                key={item.title}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-28px_rgba(15,23,42,0.45)]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-40 w-full object-cover"
                />
                <div className="space-y-3 p-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.12em]">
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-700">
                      {item.type}
                    </span>
                    <span className="text-slate-500">{item.year}</span>
                  </div>
                  <h4 className="text-base font-semibold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#fefce8,#ffffff_45%)]">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-slate-500">
              University Profile
            </p>
            <h1 className="font-serif text-2xl text-slate-900">
              Akademik Portfolio
            </h1>
          </div>
          <nav className="hidden gap-6 text-sm font-medium text-slate-700 md:flex">
            <a href="#profile" className="transition hover:text-slate-900">
              Profil
            </a>
            <a href="#portfolio" className="transition hover:text-slate-900">
              Portfolio
            </a>
            <a href="#contact" className="transition hover:text-slate-900">
              Bog'lanish
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <section
          id="profile"
          className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_80px_-40px_rgba(15,23,42,0.45)]"
        >
          <div className="grid lg:grid-cols-[0.38fr_0.62fr]">
            <div className="relative min-h-[340px] overflow-hidden">
              <img
                src={profileData.avatar}
                alt="Professor profile"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/75 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-200">
                  Ilmiy unvon
                </p>
                <p className="mt-1 text-xl font-semibold">
                  {profileData.academicTitle}
                </p>
              </div>
            </div>

            <div className="space-y-6 p-6 md:p-10">
              <p className="inline-flex rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Zamonaviy + Klassik uslub
              </p>
              <h2 className="font-serif text-3xl leading-tight text-slate-900 md:text-4xl">
                {profileData.fullName}
              </h2>
              <p className="max-w-2xl text-slate-600">
                Bo'limlar tugma orqali almashadi: bir paytda faqat bitta bo'lim
                ko'rinadi. Rasm va matnlar placeholder holatda, xohlagan payt
                o'zingizga moslab almashtirasiz.
              </p>

              <dl className="grid gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-medium text-slate-500">Fakultet</dt>
                  <dd className="mt-1 text-slate-800">{profileData.faculty}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-500">Kafedra</dt>
                  <dd className="mt-1 text-slate-800">
                    {profileData.department}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-500">Tajriba</dt>
                  <dd className="mt-1 text-slate-800">
                    {profileData.experience}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-500">Qabul vaqti</dt>
                  <dd className="mt-1 text-slate-800">
                    {profileData.officeHours}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="portfolio" className="space-y-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.4)] md:p-5">
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'border-slate-900 bg-slate-900 text-white shadow'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.45)] md:p-8">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-serif text-2xl text-slate-900">
                {activeLabel}
              </h3>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">
                  {activeItems.length} ta
                </span>
                <button
                  onClick={() => setIsFullView(true)}
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  Hammasini ko'rish
                </button>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {activeItems.slice(0, 2).map((item) => (
                <article
                  key={item.title}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-28px_rgba(15,23,42,0.45)]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-40 w-full object-cover"
                  />
                  <div className="space-y-3 p-4">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.12em]">
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-700">
                        {item.type}
                      </span>
                      <span className="text-slate-500">{item.year}</span>
                    </div>
                    <h4 className="text-base font-semibold text-slate-900">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-600">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-lg"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                Bog'lanish
              </p>
              <h3 className="mt-2 text-3xl font-semibold text-slate-800">
                Aloqa ma'lumotlari
              </h3>
            </div>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-[0.16em] text-slate-500">
              Contact
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {/* EMAIL */}
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5 hover:shadow-md transition">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 text-amber-600 text-lg">
                @
              </div>

              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                E-pochta
              </p>

              <p className="mt-2 text-base font-semibold text-slate-800">
                {profileData.email}
              </p>
            </article>

            {/* PHONE */}
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5 hover:shadow-md transition">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-lg">
                ☎
              </div>

              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Telefon
              </p>

              <p className="mt-2 text-base font-semibold text-slate-800">
                {profileData.phone}
              </p>
            </article>

            {/* ADDRESS */}
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5 hover:shadow-md transition">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-sky-100 text-sky-600 text-lg">
                ⌂
              </div>

              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Manzil
              </p>

              <p className="mt-2 text-base font-semibold text-slate-800">
                {profileData.address}
              </p>
            </article>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/95">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-6 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
          <p>© 2026 University Profile. Barcha huquqlar himoyalangan.</p>
          <p>
            Profil, rasm va bo'lim ma'lumotlarini `src/App.jsx` ichidan
            o'zgartirasiz.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
