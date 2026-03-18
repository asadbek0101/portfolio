import React, { useState, createContext, useContext } from 'react';
export type Lang = 'en' | 'uz' | 'ru';
interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}
const LangContext = createContext<LangContextType>({
  lang: 'en',
  setLang: () => {},
  t: (k) => k
});
const translations: Record<Lang, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.stack': 'Stack',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.education': 'Education',
    'nav.gallery': 'Gallery',
    'nav.certificates': 'Certificates',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',
    'nav.cv': 'Download CV',
    'hero.greeting': 'Hello, I am',
    'hero.name': 'Asadbek Rejabboyev',
    'hero.role': 'Full Stack Developer',
    'hero.experience': '4+ years of experience',
    'hero.passion': 'Building scalable solutions',
    'hero.viewWork': 'View My Work',
    'hero.contactMe': 'Contact Me',
    'hero.downloadCV': 'Download CV',
    'hero.watchIntro': 'Watch Intro',
    'about.title': 'about',
    'about.bio':
    "I was born on January 1, 2001, in Mamay village, Yangiqo'rg'on district, Namangan region, Uzbekistan. From a young age, I was drawn to technology and problem-solving. After completing my school education, I pursued technical studies and eventually found my true passion in software development. Today, I'm a Full Stack Developer with 4+ years of experience, specializing in Python, AI, clean architecture, and building enterprise-grade applications.",
    'about.yearsExp': 'Years Experience',
    'about.companies': 'Companies',
    'about.technologies': 'Technologies',
    'about.linesOfCode': 'Lines of Code',
    'about.whoAmI': 'Who Am I',
    'about.whoAmIText':
    'A dedicated software engineer from Namangan, Uzbekistan. At my workplace, I primarily work with Python, artificial intelligence, databases, forms, and follow clean architecture and clean code principles. I also work as a Full Stack Developer at SWITZERLAND GROUP MCHJ. I am proficient with Git, Windows and Linux servers. Beyond software, I have experience with Arduino and hardware programming.',
    'about.myStory': 'My Story',
    'about.storyText':
    'My journey started in a small village in Namangan. I studied at School #32 from 2008 to 2014, then moved to DIMI #8 (State Specialized Boarding School) from 2014 to 2017. From 2017 to 2020, I studied at the Transport College. In 2020, I entered TATU (Tashkent University of Information Technologies) and graduated in 2026. My real breakthrough in tech came in August 2022 when I joined PDP Academy for frontend development, graduating in April 2023. In September 2024, I enrolled at Mohirdev for backend development, completing it in February 2025.',
    'services.title': 'services',
    'services.subtitle': 'What I can do for you',
    'services.web.title': 'Web Development',
    'services.web.desc':
    'Building modern, responsive web applications with React and cutting-edge frontend technologies. From landing pages to complex SPAs.',
    'services.backend.title': 'Backend Development',
    'services.backend.desc':
    'Designing robust APIs and server-side solutions using ASP.NET Core, Node.js, Python, and Go. Microservices architecture and RESTful design.',
    'services.ai.title': 'AI & Machine Learning',
    'services.ai.desc':
    'Developing intelligent solutions with Python, implementing machine learning models, data processing pipelines, and AI-powered features for applications.',
    'services.db.title': 'Database Design',
    'services.db.desc':
    'Architecting efficient database schemas with PostgreSQL and Oracle. Query optimization, data modeling, and migration strategies.',
    'services.devops.title': 'DevOps & Deployment',
    'services.devops.desc':
    'Containerization with Docker, CI/CD pipelines, cloud deployment, and infrastructure management for reliable production environments.',
    'services.iot.title': 'IoT & Arduino',
    'services.iot.desc':
    'Building IoT solutions and hardware prototypes with Arduino. Sensor integration, embedded systems, and connecting physical devices to software.',
    'stack.title': 'tech-stack',
    'projects.title': 'projects',
    'projects.subtitle': 'Some things I have built',
    'projects.all': 'All',
    'projects.enterprise': 'Enterprise',
    'projects.webapp': 'Web App',
    'projects.backend': 'Backend',
    'projects.data': 'Data',
    'projects.1.name': 'Banking Portal',
    'projects.1.desc':
    'Full-featured online banking platform with real-time transactions, account management, and financial analytics dashboard.',
    'projects.2.name': 'E-Commerce Platform',
    'projects.2.desc':
    'Scalable e-commerce solution with product catalog, cart system, payment integration, and admin panel.',
    'projects.3.name': 'HR Management System',
    'projects.3.desc':
    'Enterprise HR platform for employee management, attendance tracking, payroll processing, and performance reviews.',
    'projects.4.name': 'Real-time Chat App',
    'projects.4.desc':
    'WebSocket-based messaging application with group chats, file sharing, and end-to-end encryption.',
    'projects.5.name': 'API Gateway Service',
    'projects.5.desc':
    'Microservices API gateway with rate limiting, authentication, logging, and request routing.',
    'projects.6.name': 'AI Analytics Dashboard',
    'projects.6.desc':
    'Interactive analytics dashboard with AI-powered insights, real-time data visualization, custom reports, and export functionality.',
    'experience.title': 'experience',
    'experience.current': 'Current',
    'experience.scc.company': 'SCC.uz',
    'experience.scc.role': 'Full Stack Developer',
    'experience.scc.period': 'April 2024 — Present',
    'experience.scc.desc':
    "Building enterprise-grade solutions and scalable systems for one of Uzbekistan's leading technology companies. Working with Python, AI, databases, clean architecture, and clean code principles across the full stack.",
    'experience.kdb.company': 'KDB Bank Uzbekistan',
    'experience.kdb.role': 'Frontend Developer',
    'experience.kdb.period': '~1.9 Years',
    'experience.kdb.desc':
    'Developed and maintained banking and financial systems. Built secure, high-performance frontend applications handling sensitive financial data with strict compliance requirements.',
    'experience.swiss.company': 'SWITZERLAND GROUP MCHJ',
    'experience.swiss.role': 'Full Stack Developer',
    'experience.swiss.period': 'Ongoing',
    'experience.swiss.desc':
    'Working as a freelance Full Stack Developer. Taking on diverse projects ranging from web applications to enterprise solutions. Building custom software for clients across various industries.',
    'education.title': 'education',
    'education.school.name': 'School #32',
    'education.school.full': 'General Education School',
    'education.school.desc':
    'Grades 1-6. Foundation years of education in Namangan region.',
    'education.school.period': '2008 — 2014',
    'education.dimi.name': 'DIMI #8',
    'education.dimi.full': 'State Specialized Boarding School',
    'education.dimi.desc':
    'Grades 7-9. Advanced studies with focus on technical subjects.',
    'education.dimi.period': '2014 — 2017',
    'education.college.name': 'Transport College',
    'education.college.full': 'Professional Technical Education',
    'education.college.desc':
    'Technical education with focus on transport systems and engineering fundamentals.',
    'education.college.period': '2017 — 2020',
    'education.tuit.name': 'TATU',
    'education.tuit.full': 'Tashkent University of Information Technologies',
    'education.tuit.desc':
    'Higher education in Information Technologies. Computer science, algorithms, and software engineering.',
    'education.tuit.period': '2020 — 2026',
    'education.pdp.name': 'PDP Academy',
    'education.pdp.full': 'Frontend Development Program',
    'education.pdp.desc':
    'Intensive frontend development training with React, JavaScript, and modern web technologies. Graduated April 2023.',
    'education.pdp.period': 'Aug 2022 — Apr 2023',
    'education.mohirdev.name': 'Mohirdev',
    'education.mohirdev.full': 'Backend Development Program',
    'education.mohirdev.desc':
    'Backend development course focusing on server-side technologies, databases, and system architecture. Completed February 2025.',
    'education.mohirdev.period': 'Sep 2024 — Feb 2025',
    'gallery.title': 'gallery',
    'gallery.subtitle': 'Moments from my journey',
    'gallery.photos': 'Photos',
    'gallery.videos': 'Videos',
    'certificates.title': 'certificates',
    'certificates.1.name': 'Microsoft Certified: Azure Developer',
    'certificates.1.org': 'Microsoft',
    'certificates.2.name': 'Docker Certified Associate',
    'certificates.2.org': 'Docker Inc.',
    'certificates.3.name': 'PostgreSQL Professional',
    'certificates.3.org': 'PostgreSQL Global',
    'certificates.4.name': 'React Advanced Patterns',
    'certificates.4.org': 'Frontend Masters',
    'testimonials.title': 'testimonials',
    'testimonials.subtitle': 'What people say',
    'testimonials.1.name': 'Otabek Ikramov',
    'testimonials.1.role':
    'IT Department Project Manager at KDB Bank Uzbekistan',
    'testimonials.1.text':
    'Asadbek is an exceptional developer who consistently delivers high-quality code. His ability to work across the full stack makes him invaluable to any team he joins.',
    'testimonials.2.name': 'Rustam Shermatov',
    'testimonials.2.role': 'Head of Software Department at SCC.uz',
    'testimonials.2.text':
    'Working with Asadbek has been a great experience. He brings innovative solutions to complex challenges and demonstrates strong leadership in technical decision-making.',
    'testimonials.3.name': 'Otabek Ashrapov',
    'testimonials.3.role': 'Director at SWITZERLAND GROUP MCHJ',
    'testimonials.3.text':
    "Asadbek has a rare combination of technical expertise and business thinking. He doesn't just write code — he builds solutions that drive real business value.",
    'contact.title': 'contact',
    'contact.subtitle':
    "Ready to collaborate? Let's build something great together.",
    'contact.email': 'Email',
    'contact.email.sub': 'Get in touch',
    'contact.github': 'GitHub',
    'contact.github.sub': 'View code',
    'contact.linkedin': 'LinkedIn',
    'contact.linkedin.sub': 'Connect',
    'contact.telegram': 'Telegram',
    'contact.telegram.sub': 'Message me',
    'contact.footer': 'Built with React & TypeScript.',
    'cv.title': 'Curriculum Vitae',
    'cv.download': 'Download PDF',
    'cv.close': 'Close',
    'cv.summary': 'Professional Summary',
    'cv.skills': 'Technical Skills',
    'cv.experience': 'Work Experience',
    'cv.education': 'Education',
    'cv.languages': 'Languages',
    'cv.uzbek': 'Uzbek — Native (C2)',
    'cv.russian': 'Russian — B1',
    'cv.english': 'English — B1',
    'cv.summaryText':
    'Full Stack Developer with 4+ years of experience building enterprise-grade applications. Specializing in Python, AI, React, ASP.NET Core, and clean architecture. Currently working at SCC.uz and SWITZERLAND GROUP MCHJ. Proficient in Git, Windows and Linux server administration.',
    'cv.scc.desc':
    'Building enterprise solutions with Python, AI, databases, clean architecture across the full stack.',
    'cv.kdb.desc':
    'Developed banking and financial system frontends. Built secure, high-performance applications.',
    'cv.swiss.desc':
    'Freelance Full Stack Developer. Diverse projects from web apps to enterprise solutions for various clients.',
    'cv.swiss.role': 'Full Stack Developer'
  },
  uz: {
    'nav.home': 'Bosh sahifa',
    'nav.about': 'Men haqimda',
    'nav.services': 'Xizmatlar',
    'nav.stack': 'Texnologiyalar',
    'nav.projects': 'Loyihalar',
    'nav.experience': 'Tajriba',
    'nav.education': "Ta'lim",
    'nav.gallery': 'Galereya',
    'nav.certificates': 'Sertifikatlar',
    'nav.testimonials': 'Fikrlar',
    'nav.contact': 'Aloqa',
    'nav.cv': 'CV yuklash',
    'hero.greeting': 'Salom, men',
    'hero.name': 'Asadbek Rejabboyev',
    'hero.role': 'Full Stack Dasturchi',
    'hero.experience': '4+ yillik tajriba',
    'hero.passion': 'Kengaytiriladigan yechimlar yaratish',
    'hero.viewWork': "Ishlarimni ko'ring",
    'hero.contactMe': "Bog'lanish",
    'hero.downloadCV': 'CV yuklash',
    'hero.watchIntro': "Videoni ko'rish",
    'about.title': 'men-haqimda',
    'about.bio':
    "Men 2001-yil 1-yanvarda Namangan viloyati, Yangiqo'rg'on tumani, Mamay qishlog'ida tug'ilganman. Yoshligimdan texnologiya va muammolarni hal qilishga qiziqardim. Maktab ta'limini tugatgandan so'ng, texnik ta'lim oldim va oxir-oqibat dasturiy ta'minotni ishlab chiqishda o'z haqiqiy ehtirosimni topdim. Bugun men 4+ yillik tajribaga ega Full Stack dasturchiman.",
    'about.yearsExp': 'Yillik tajriba',
    'about.companies': 'Kompaniyalar',
    'about.technologies': 'Texnologiyalar',
    'about.linesOfCode': 'Kod satrlari',
    'about.whoAmI': 'Men kimman',
    'about.whoAmIText':
    "Namanganlik dasturchi. Ishxonamda asosan Python, suniy intellekt, ma'lumotlar bazasi, formalar bilan ishlayman va clean architecture hamda clean code tamoyillariga amal qilaman. SWITZERLAND GROUP MCHJ da ham Full Stack dasturchi sifatida ishlayman. Git, Windows va Linux serverlarni yaxshi bilaman. Arduino va apparat dasturlash tajribam ham bor.",
    'about.myStory': 'Mening hikoyam',
    'about.storyText':
    "Mening yo'lim Namangandagi kichik qishloqdan boshlangan. 2008-2014 yillarda 32-maktabda o'qiganman, keyin 2014-2017 yillarda 8-DIMI (Davlat Ixtisoslashtirilgan Maktab Internati) da o'qiganman. 2017-2020 yillarda Transport kollejida o'qiganman. 2020-yilda TATU ga (Toshkent Axborot Texnologiyalari Universiteti) o'qishga kirdim, 2026-yilda tugatdim. Texnologiyadagi haqiqiy yutuqlarim 2022-yil avgustda PDP Akademiyaga frontend yo'nalishi bo'yicha kirganimda boshlandi, 2023-yil aprelda tamomladim. 2024-yil sentyabrda Mohirdevga backend yo'nalishi bo'yicha o'qishga kirdim, 2025-yil fevralda tamomladim.",
    'services.title': 'xizmatlar',
    'services.subtitle': 'Men siz uchun nima qila olaman',
    'services.web.title': 'Web Dasturlash',
    'services.web.desc':
    'React va zamonaviy frontend texnologiyalari bilan responsive web ilovalar yaratish.',
    'services.backend.title': 'Backend Dasturlash',
    'services.backend.desc':
    'ASP.NET Core, Node.js, Python va Go yordamida mustahkam API va server yechimlar loyihalash.',
    'services.ai.title': "Sun'iy Intellekt",
    'services.ai.desc':
    "Python bilan aqlli yechimlar ishlab chiqish, mashinali o'rganish modellari va AI funksiyalarni joriy etish.",
    'services.db.title': "Ma'lumotlar bazasi",
    'services.db.desc':
    "PostgreSQL va Oracle bilan samarali ma'lumotlar bazasi sxemalarini loyihalash.",
    'services.devops.title': 'DevOps va Deploy',
    'services.devops.desc':
    'Docker bilan konteynerlashtirish, CI/CD pipeline lar va infratuzilmani boshqarish.',
    'services.iot.title': 'IoT va Arduino',
    'services.iot.desc':
    'Arduino bilan IoT yechimlar va apparat prototiplari yaratish.',
    'stack.title': 'texnologiyalar',
    'projects.title': 'loyihalar',
    'projects.subtitle': "Men yaratgan ba'zi ishlar",
    'projects.all': 'Barchasi',
    'projects.enterprise': 'Korporativ',
    'projects.webapp': 'Veb Ilova',
    'projects.backend': 'Backend',
    'projects.data': "Ma'lumot",
    'projects.1.name': 'Bank Portali',
    'projects.1.desc':
    'Real-time tranzaksiyalar va moliyaviy tahlil paneli bilan onlayn bank platformasi.',
    'projects.2.name': 'E-Tijorat Platformasi',
    'projects.2.desc':
    'Mahsulot katalogi, savat tizimi va admin paneli bilan e-tijorat yechimi.',
    'projects.3.name': 'HR Boshqaruv Tizimi',
    'projects.3.desc':
    'Xodimlarni boshqarish va samaradorlik baholash uchun korporativ HR platformasi.',
    'projects.4.name': 'Real-time Chat Ilova',
    'projects.4.desc':
    'WebSocket asosidagi xabar almashish ilovasi guruh chatlari va shifrlash bilan.',
    'projects.5.name': 'API Gateway Xizmati',
    'projects.5.desc':
    'Mikroservislar API gateway autentifikatsiya va loglash bilan.',
    'projects.6.name': 'AI Tahlil Paneli',
    'projects.6.desc':
    'AI asosidagi tushunchalar va real-time vizualizatsiya bilan interaktiv tahlil paneli.',
    'experience.title': 'tajriba',
    'experience.current': 'Hozirgi',
    'experience.scc.company': 'SCC.uz',
    'experience.scc.role': 'Full Stack Dasturchi',
    'experience.scc.period': '2024-yil aprel — Hozir',
    'experience.scc.desc':
    "Python, suniy intellekt, ma'lumotlar bazasi, clean architecture va clean code tamoyillari bilan korporativ yechimlar yaratish.",
    'experience.kdb.company': 'KDB Bank Uzbekistan',
    'experience.kdb.role': 'Frontend Dasturchi',
    'experience.kdb.period': '~1.9 Yil',
    'experience.kdb.desc':
    "Bank va moliyaviy tizimlarni ishlab chiqish. Maxfiy moliyaviy ma'lumotlarni qayta ishlovchi xavfsiz frontend ilovalar yaratish.",
    'experience.swiss.company': 'SWITZERLAND GROUP MCHJ',
    'experience.swiss.role': 'Full Stack Dasturchi',
    'experience.swiss.period': 'Davom etmoqda',
    'experience.swiss.desc':
    "Frilanser Full Stack dasturchi sifatida ishlash. Web ilovalardan korporativ yechimlargacha turli loyihalar. Mijozlar uchun maxsus dasturiy ta'minot yaratish.",
    'education.title': "ta'lim",
    'education.school.name': '32-maktab',
    'education.school.full': "Umumiy ta'lim maktabi",
    'education.school.desc':
    "1-6 sinflar. Namangan viloyatida ta'limning boshlang'ich yillari.",
    'education.school.period': '2008 — 2014',
    'education.dimi.name': '8-DIMI',
    'education.dimi.full': 'Davlat Ixtisoslashtirilgan Maktab Internati',
    'education.dimi.desc':
    "7-9 sinflar. Texnik fanlar bo'yicha chuqurlashtirilgan ta'lim.",
    'education.dimi.period': '2014 — 2017',
    'education.college.name': 'Transport Kolleji',
    'education.college.full': "Kasb-hunar ta'limi",
    'education.college.desc':
    "Transport tizimlari va muhandislik asoslari bo'yicha texnik ta'lim.",
    'education.college.period': '2017 — 2020',
    'education.tuit.name': 'TATU',
    'education.tuit.full': 'Toshkent Axborot Texnologiyalari Universiteti',
    'education.tuit.desc':
    "Axborot texnologiyalari bo'yicha oliy ta'lim. Kompyuter fanlari va dasturiy ta'minot muhandisligi.",
    'education.tuit.period': '2020 — 2026',
    'education.pdp.name': 'PDP Academy',
    'education.pdp.full': 'Frontend Dasturlash Dasturi',
    'education.pdp.desc':
    "React, JavaScript va zamonaviy web texnologiyalar bo'yicha intensiv frontend ta'lim. 2023-yil aprelda tamomlangan.",
    'education.pdp.period': '2022 avg — 2023 apr',
    'education.mohirdev.name': 'Mohirdev',
    'education.mohirdev.full': 'Backend Dasturlash Dasturi',
    'education.mohirdev.desc':
    "Server texnologiyalari, ma'lumotlar bazasi va tizim arxitekturasi bo'yicha backend kursi. 2025-yil fevralda tamomlangan.",
    'education.mohirdev.period': '2024 sen — 2025 fev',
    'gallery.title': 'galereya',
    'gallery.subtitle': 'Hayotimdan lahzalar',
    'gallery.photos': 'Rasmlar',
    'gallery.videos': 'Videolar',
    'certificates.title': 'sertifikatlar',
    'certificates.1.name': 'Microsoft Certified: Azure Developer',
    'certificates.1.org': 'Microsoft',
    'certificates.2.name': 'Docker Certified Associate',
    'certificates.2.org': 'Docker Inc.',
    'certificates.3.name': 'PostgreSQL Professional',
    'certificates.3.org': 'PostgreSQL Global',
    'certificates.4.name': 'React Advanced Patterns',
    'certificates.4.org': 'Frontend Masters',
    'testimonials.title': 'fikrlar',
    'testimonials.subtitle': 'Odamlar nima deydi',
    'testimonials.1.name': 'Otabek Ikramov',
    'testimonials.1.role': "KDB Bank Uzbekistan IT bo'limi Project Manager",
    'testimonials.1.text':
    "Asadbek doimiy ravishda yuqori sifatli kod yetkazib beradigan ajoyib dasturchi. Uning to'liq stekda ishlash qobiliyati har qanday jamoa uchun bebaho.",
    'testimonials.2.name': 'Rustam Shermatov',
    'testimonials.2.role': "SCC.uz Dasturiy ta'minot bo'limi boshlig'i",
    'testimonials.2.text':
    "Asadbek bilan ishlash ajoyib tajriba. U murakkab muammolarga innovatsion yechimlar taklif qiladi va texnik qarorlar qabul qilishda kuchli yetakchilik ko'rsatadi.",
    'testimonials.3.name': 'Otabek Ashrapov',
    'testimonials.3.role': 'SWITZERLAND GROUP MCHJ direktori',
    'testimonials.3.text':
    'Asadbek texnik tajriba va biznes tafakkurining noyob kombinatsiyasiga ega. U shunchaki kod yozmaydi — haqiqiy biznes qiymatini yaratadigan yechimlar quradi.',
    'contact.title': 'aloqa',
    'contact.subtitle':
    'Hamkorlik qilishga tayyormisiz? Keling, birgalikda ajoyib narsa yarataylik.',
    'contact.email': 'Email',
    'contact.email.sub': "Bog'laning",
    'contact.github': 'GitHub',
    'contact.github.sub': "Kodni ko'ring",
    'contact.linkedin': 'LinkedIn',
    'contact.linkedin.sub': 'Ulanish',
    'contact.telegram': 'Telegram',
    'contact.telegram.sub': 'Xabar yozing',
    'contact.footer': 'React & TypeScript bilan yaratilgan.',
    'cv.title': 'Rezyume',
    'cv.download': 'PDF yuklash',
    'cv.close': 'Yopish',
    'cv.summary': 'Professional xulosa',
    'cv.skills': "Texnik ko'nikmalar",
    'cv.experience': 'Ish tajribasi',
    'cv.education': "Ta'lim",
    'cv.languages': 'Tillar',
    'cv.uzbek': "O'zbek — Mukammal (C2)",
    'cv.russian': 'Rus — B1',
    'cv.english': 'Ingliz — B1',
    'cv.summaryText':
    "4+ yillik tajribaga ega Full Stack dasturchi. Python, AI, React, ASP.NET Core va clean architecture bo'yicha ixtisoslashgan. Hozirda SCC.uz va SWITZERLAND GROUP MCHJ da ishlayman. Git, Windows va Linux serverlarni yaxshi bilaman.",
    'cv.scc.desc':
    "Python, suniy intellekt, ma'lumotlar bazasi, clean architecture bilan korporativ yechimlar yaratish.",
    'cv.kdb.desc':
    'Bank va moliyaviy tizimlar uchun xavfsiz, yuqori samarali frontend ilovalar yaratish.',
    'cv.swiss.desc':
    'Frilanser Full Stack dasturchi. Web ilovalardan korporativ yechimlargacha turli loyihalar.',
    'cv.swiss.role': 'Full Stack Dasturchi'
  },
  ru: {
    'nav.home': 'Главная',
    'nav.about': 'Обо мне',
    'nav.services': 'Услуги',
    'nav.stack': 'Стек',
    'nav.projects': 'Проекты',
    'nav.experience': 'Опыт',
    'nav.education': 'Образование',
    'nav.gallery': 'Галерея',
    'nav.certificates': 'Сертификаты',
    'nav.testimonials': 'Отзывы',
    'nav.contact': 'Контакты',
    'nav.cv': 'Скачать CV',
    'hero.greeting': 'Привет, я',
    'hero.name': 'Асадбек Режаббоев',
    'hero.role': 'Full Stack Разработчик',
    'hero.experience': '4+ лет опыта',
    'hero.passion': 'Создание масштабируемых решений',
    'hero.viewWork': 'Мои работы',
    'hero.contactMe': 'Связаться',
    'hero.downloadCV': 'Скачать CV',
    'hero.watchIntro': 'Смотреть видео',
    'about.title': 'обо-мне',
    'about.bio':
    'Я родился 1 января 2001 года в селе Мамай, Янгикурганский район, Наманганская область, Узбекистан. С юных лет меня привлекали технологии. После школы я получил техническое образование и нашёл свою настоящую страсть в разработке ПО. Сегодня я Full Stack разработчик с 4+ годами опыта.',
    'about.yearsExp': 'Лет опыта',
    'about.companies': 'Компании',
    'about.technologies': 'Технологии',
    'about.linesOfCode': 'Строк кода',
    'about.whoAmI': 'Кто я',
    'about.whoAmIText':
    'Преданный своему делу инженер из Намангана, Узбекистан. На работе использую Python, ИИ, базы данных, формы и следую принципам чистой архитектуры. Также работаю Full Stack разработчиком в SWITZERLAND GROUP MCHJ. Владею Git, администрированием Windows и Linux серверов. Имею опыт работы с Arduino.',
    'about.myStory': 'Моя история',
    'about.storyText':
    'Мой путь начался в маленьком селе в Намангане. Я учился в школе №32 с 2008 по 2014, затем в ДИМИ №8 (Государственная специализированная школа-интернат) с 2014 по 2017. С 2017 по 2020 учился в Транспортном колледже. В 2020 поступил в ТАТУ (Ташкентский Университет Информационных Технологий), окончил в 2026. В августе 2022 поступил в PDP Academy на фронтенд, окончил в апреле 2023. В сентябре 2024 поступил в Mohirdev на бэкенд, окончил в феврале 2025.',
    'services.title': 'услуги',
    'services.subtitle': 'Что я могу сделать для вас',
    'services.web.title': 'Веб-разработка',
    'services.web.desc':
    'Создание современных, адаптивных веб-приложений с React.',
    'services.backend.title': 'Backend-разработка',
    'services.backend.desc':
    'Проектирование надёжных API на ASP.NET Core, Node.js, Python и Go.',
    'services.ai.title': 'ИИ и Machine Learning',
    'services.ai.desc':
    'Разработка интеллектуальных решений на Python, внедрение моделей ML и ИИ-функций.',
    'services.db.title': 'Проектирование БД',
    'services.db.desc':
    'Архитектура эффективных схем баз данных с PostgreSQL и Oracle.',
    'services.devops.title': 'DevOps и деплой',
    'services.devops.desc':
    'Контейнеризация с Docker, CI/CD пайплайны и управление инфраструктурой.',
    'services.iot.title': 'IoT и Arduino',
    'services.iot.desc':
    'Создание IoT-решений и аппаратных прототипов с Arduino.',
    'stack.title': 'стек',
    'projects.title': 'проекты',
    'projects.subtitle': 'Некоторые мои работы',
    'projects.all': 'Все',
    'projects.enterprise': 'Корпоративные',
    'projects.webapp': 'Веб-приложения',
    'projects.backend': 'Backend',
    'projects.data': 'Данные',
    'projects.1.name': 'Банковский портал',
    'projects.1.desc':
    'Платформа онлайн-банкинга с транзакциями в реальном времени.',
    'projects.2.name': 'E-Commerce платформа',
    'projects.2.desc': 'Масштабируемое решение для электронной коммерции.',
    'projects.3.name': 'HR система управления',
    'projects.3.desc':
    'Корпоративная HR-платформа для управления сотрудниками.',
    'projects.4.name': 'Чат в реальном времени',
    'projects.4.desc': 'Приложение для обмена сообщениями на WebSocket.',
    'projects.5.name': 'API Gateway сервис',
    'projects.5.desc': 'API-шлюз для микросервисов с аутентификацией.',
    'projects.6.name': 'AI панель аналитики',
    'projects.6.desc': 'Интерактивная панель аналитики с ИИ-инсайтами.',
    'experience.title': 'опыт',
    'experience.current': 'Текущий',
    'experience.scc.company': 'SCC.uz',
    'experience.scc.role': 'Full Stack Разработчик',
    'experience.scc.period': 'Апрель 2024 — Настоящее время',
    'experience.scc.desc':
    'Создание корпоративных решений с Python, ИИ, базами данных и чистой архитектурой.',
    'experience.kdb.company': 'KDB Bank Uzbekistan',
    'experience.kdb.role': 'Frontend Разработчик',
    'experience.kdb.period': '~1.9 Года',
    'experience.kdb.desc':
    'Разработка банковских и финансовых систем. Создание безопасных фронтенд-приложений.',
    'experience.swiss.company': 'SWITZERLAND GROUP MCHJ',
    'experience.swiss.role': 'Full Stack Разработчик',
    'experience.swiss.period': 'Продолжается',
    'experience.swiss.desc':
    'Фриланс Full Stack разработчик. Разнообразные проекты от веб-приложений до корпоративных решений для клиентов.',
    'education.title': 'образование',
    'education.school.name': 'Школа №32',
    'education.school.full': 'Общеобразовательная школа',
    'education.school.desc': '1-6 классы. Начальные годы образования.',
    'education.school.period': '2008 — 2014',
    'education.dimi.name': 'ДИМИ №8',
    'education.dimi.full': 'Государственная специализированная школа-интернат',
    'education.dimi.desc':
    '7-9 классы. Углублённое изучение технических предметов.',
    'education.dimi.period': '2014 — 2017',
    'education.college.name': 'Транспортный колледж',
    'education.college.full': 'Профессионально-техническое образование',
    'education.college.desc':
    'Техническое образование по транспортным системам.',
    'education.college.period': '2017 — 2020',
    'education.tuit.name': 'ТАТУ',
    'education.tuit.full': 'Ташкентский Университет Информационных Технологий',
    'education.tuit.desc': 'Высшее образование по информационным технологиям.',
    'education.tuit.period': '2020 — 2026',
    'education.pdp.name': 'PDP Academy',
    'education.pdp.full': 'Программа фронтенд-разработки',
    'education.pdp.desc':
    'Интенсивное обучение фронтенд-разработке. Окончил в апреле 2023.',
    'education.pdp.period': 'Авг 2022 — Апр 2023',
    'education.mohirdev.name': 'Mohirdev',
    'education.mohirdev.full': 'Программа бэкенд-разработки',
    'education.mohirdev.desc':
    'Курс бэкенд-разработки. Окончил в феврале 2025.',
    'education.mohirdev.period': 'Сен 2024 — Фев 2025',
    'gallery.title': 'галерея',
    'gallery.subtitle': 'Моменты моего пути',
    'gallery.photos': 'Фото',
    'gallery.videos': 'Видео',
    'certificates.title': 'сертификаты',
    'certificates.1.name': 'Microsoft Certified: Azure Developer',
    'certificates.1.org': 'Microsoft',
    'certificates.2.name': 'Docker Certified Associate',
    'certificates.2.org': 'Docker Inc.',
    'certificates.3.name': 'PostgreSQL Professional',
    'certificates.3.org': 'PostgreSQL Global',
    'certificates.4.name': 'React Advanced Patterns',
    'certificates.4.org': 'Frontend Masters',
    'testimonials.title': 'отзывы',
    'testimonials.subtitle': 'Что говорят люди',
    'testimonials.1.name': 'Отабек Икрамов',
    'testimonials.1.role': 'Project Manager IT-отдела KDB Bank Uzbekistan',
    'testimonials.1.text':
    'Асадбек — исключительный разработчик, стабильно поставляющий высококачественный код. Его способность работать по всему стеку бесценна.',
    'testimonials.2.name': 'Рустам Шерматов',
    'testimonials.2.role': 'Начальник отдела ПО в SCC.uz',
    'testimonials.2.text':
    'Работа с Асадбеком — отличный опыт. Он предлагает инновационные решения и демонстрирует сильное лидерство в технических решениях.',
    'testimonials.3.name': 'Отабек Ашрапов',
    'testimonials.3.role': 'Директор SWITZERLAND GROUP MCHJ',
    'testimonials.3.text':
    'Асадбек обладает редким сочетанием технической экспертизы и бизнес-мышления. Он создаёт решения, приносящие реальную бизнес-ценность.',
    'contact.title': 'контакты',
    'contact.subtitle':
    'Готовы к сотрудничеству? Давайте создадим что-то великое вместе.',
    'contact.email': 'Email',
    'contact.email.sub': 'Написать',
    'contact.github': 'GitHub',
    'contact.github.sub': 'Код',
    'contact.linkedin': 'LinkedIn',
    'contact.linkedin.sub': 'Связаться',
    'contact.telegram': 'Telegram',
    'contact.telegram.sub': 'Написать',
    'contact.footer': 'Создано с React & TypeScript.',
    'cv.title': 'Резюме',
    'cv.download': 'Скачать PDF',
    'cv.close': 'Закрыть',
    'cv.summary': 'Профессиональное резюме',
    'cv.skills': 'Технические навыки',
    'cv.experience': 'Опыт работы',
    'cv.education': 'Образование',
    'cv.languages': 'Языки',
    'cv.uzbek': 'Узбекский — Родной (C2)',
    'cv.russian': 'Русский — B1',
    'cv.english': 'Английский — B1',
    'cv.summaryText':
    'Full Stack разработчик с 4+ годами опыта. Специализация: Python, ИИ, React, ASP.NET Core, чистая архитектура. Работаю в SCC.uz и SWITZERLAND GROUP MCHJ. Владею Git, администрированием Windows и Linux серверов.',
    'cv.scc.desc':
    'Создание корпоративных решений с Python, ИИ, базами данных и чистой архитектурой.',
    'cv.kdb.desc':
    'Разработка безопасных, высокопроизводительных фронтенд-приложений для банковских систем.',
    'cv.swiss.desc':
    'Фриланс Full Stack разработчик. Разнообразные проекты для клиентов различных отраслей.',
    'cv.swiss.role': 'Full Stack Разработчик'
  }
};
export function LanguageProvider({ children }: {children: ReactNode;}) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('portfolio-lang');
      if (saved === 'en' || saved === 'uz' || saved === 'ru') return saved;
    } catch {}
    return 'en';
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem('portfolio-lang', l);
    } catch {}
  };
  const t = (key: string): string =>
  translations[lang]?.[key] || translations.en[key] || key;
  return (
    <LangContext.Provider
      value={{
        lang,
        setLang,
        t
      }}>
      
      {children}
    </LangContext.Provider>);

}
export function useLanguage() {
  return useContext(LangContext);
}