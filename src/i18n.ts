export type Lang = 'uz' | 'ru' | 'en';

export const translations: Record<string, Record<Lang, string>> = {
  nav_destinations: { uz: "Yo'nalishlar", ru: 'Направления', en: 'Destinations' },
  nav_services:     { uz: 'Xizmatlar',    ru: 'Услуги',      en: 'Services' },
  nav_about:        { uz: 'Biz haqimizda',ru: 'О нас',       en: 'About' },
  nav_contact:      { uz: 'Aloqa',        ru: 'Контакты',    en: 'Contact' },
  nav_cta:          { uz: "Bog'lanish",   ru: 'Связаться',   en: 'Contact Us' },

  hero_tag:      { uz: 'Samarqand · O\'zbekiston', ru: 'Самарканд · Узбекистан', en: 'Samarkand · Uzbekistan' },
  hero_title_1:  { uz: 'Dunyoni',         ru: 'Откройте',    en: 'Discover' },
  hero_title_2:  { uz: 'Kashf Eting',     ru: 'Мир',         en: 'The World' },
  hero_title_3:  { uz: 'Columba bilan',   ru: 'с Columba',   en: 'with Columba' },
  hero_subtitle: { uz: "Premium sayohat tajribasi — vizalar, aviachiptalar va mahalliy turlar barchasi bir joyda.", ru: 'Премиальный опыт путешествий — визы, авиабилеты и местные туры в одном месте.', en: 'Premium travel experience — visas, flights and local tours all in one place.' },
  hero_scroll:   { uz: "Pastga suring",   ru: 'Прокрутите вниз', en: 'Scroll down' },

  stat_clients:      { uz: 'Mamnun mijoz',       ru: 'Довольных клиентов',   en: 'Happy clients' },
  stat_destinations: { uz: "Yo'nalish",           ru: 'Направлений',          en: 'Destinations' },
  stat_years:        { uz: 'Yil tajriba',         ru: 'Лет опыта',            en: 'Years of experience' },
  stat_support:      { uz: '24/7 Yordam',         ru: 'Поддержка 24/7',       en: '24/7 Support' },

  dest_tag:      { uz: 'MAHALLIY TURLAR',          ru: 'МЕСТНЫЕ ТУРЫ',          en: 'LOCAL TOURS' },
  dest_title:    { uz: "Eng Chiroyli Maskanlar",   ru: 'Красивейшие места',     en: 'Most Beautiful Places' },
  dest_subtitle: { uz: "O'zbekistonning mo'jizaviy go'shalarini biz bilan kashf eting", ru: 'Откройте удивительные уголки Узбекистана вместе с нами', en: 'Discover the wonderful corners of Uzbekistan with us' },
  dest_explore:  { uz: 'Ko\'proq',                ru: 'Подробнее',             en: 'Explore' },
  dest_from:     { uz: 'dan boshlab',             ru: 'от',                    en: 'from' },

  serv_tag:      { uz: 'XIZMATLAR',               ru: 'УСЛУГИ',                en: 'SERVICES' },
  serv_title:    { uz: 'Biz Nima Taklif Etamiz',  ru: 'Что мы предлагаем',     en: 'What We Offer' },
  serv_subtitle: { uz: "Sayohatingizni unutilmas qilish uchun barcha xizmatlar bir joyda", ru: 'Все услуги для незабываемого путешествия в одном месте', en: 'All services to make your journey unforgettable in one place' },
  serv_packages:       { uz: 'Turistik Paketlar',       ru: 'Турпакеты',             en: 'Tour Packages' },
  serv_packages_desc:  { uz: "Har bir sayohatchi uchun maxsus tanlangan premium paketlar", ru: 'Специально подобранные премиальные пакеты для каждого', en: 'Specially curated premium packages for every traveler' },
  serv_visa:           { uz: 'Viza Xizmati',            ru: 'Визовый сервис',        en: 'Visa Service' },
  serv_visa_desc:      { uz: "Har qanday mamlakat uchun tez va ishonchli viza rasmiylashtirish", ru: 'Быстрое и надёжное оформление виз в любую страну', en: 'Fast and reliable visa processing for any country' },
  serv_flights:        { uz: 'Aviachiptalar',           ru: 'Авиабилеты',            en: 'Flight Tickets' },
  serv_flights_desc:   { uz: "Eng qulay va arzon aviachiptalar qidirish va bron qilish", ru: 'Поиск лучших авиабилетов по выгодным ценам', en: 'Search and book the best flights at great prices' },
  serv_hotels:         { uz: 'Mehmonxona',              ru: 'Отели',                 en: 'Hotels' },
  serv_hotels_desc:    { uz: "Dunyodagi eng yaxshi mehmonxonalar bron qilish xizmati", ru: 'Бронирование лучших отелей по всему миру', en: 'Book the best hotels around the world' },

  why_tag:     { uz: 'NIMA UCHUN BIZ',              ru: 'ПОЧЕМУ МЫ',             en: 'WHY US' },
  why_title:   { uz: 'Nega Aynan Columba?',          ru: 'Почему именно Columba?',en: 'Why Columba?' },
  why_1:       { uz: 'Ishonchli va Litsenziyalangan',ru: 'Надёжность и лицензия', en: 'Trusted & Licensed' },
  why_1_desc:  { uz: "Rasmiy litsenziyaga ega agentlik — sizning xavfsizligingiz bizning ustuvorligimiz", ru: 'Официально лицензированное агентство — ваша безопасность наш приоритет', en: 'Officially licensed agency — your safety is our priority' },
  why_2:       { uz: 'Shaxsiy Menejer',              ru: 'Персональный менеджер', en: 'Personal Manager' },
  why_2_desc:  { uz: "Har bir mijozga alohida menejer biriktiriladi va u har qadamda yordam beradi", ru: 'Каждому клиенту назначается менеджер, помогающий на каждом шагу', en: 'Each client gets a dedicated manager helping at every step' },
  why_3:       { uz: "Eng Yaxshi Narxlar",           ru: 'Лучшие цены',           en: 'Best Prices' },
  why_3_desc:  { uz: "Yashirin to'lovlarsiz eng raqobatbardosh narxlarni taklif etamiz", ru: 'Самые конкурентоспособные цены без скрытых платежей', en: 'Most competitive prices with no hidden fees' },
  why_4:       { uz: '24/7 Yordam',                  ru: 'Поддержка 24/7',        en: '24/7 Support' },
  why_4_desc:  { uz: "Kecha va kunduz, har qanday savolga javob berishga tayyormiz", ru: 'Готовы ответить на любой вопрос круглосуточно', en: 'Ready to answer any question around the clock' },

  test_tag:   { uz: 'MIJOZLAR FIKRI', ru: 'ОТЗЫВЫ', en: 'TESTIMONIALS' },
  test_title: { uz: "Ular Biz Haqimizda",ru: 'Они о нас', en: 'What They Say' },

  gallery_tag:   { uz: 'GALEREYA',          ru: 'ГАЛЕРЕЯ',           en: 'GALLERY' },
  gallery_title: { uz: 'Sayohat Lahzalari', ru: 'Моменты путешествий',en: 'Travel Moments' },

  cta_tag:      { uz: 'HOZIROQ BOSHLANG',              ru: 'НАЧНИТЕ СЕЙЧАС',              en: 'START NOW' },
  cta_title:    { uz: "Keyingi Sayohatingizni Rejalashtiring", ru: 'Спланируйте следующее путешествие', en: 'Plan Your Next Journey' },
  cta_subtitle: { uz: "Tajribali menejerlarimiz siz uchun eng yaxshi variantni tanlaydi. Bepul konsultatsiya oling!", ru: 'Наши опытные менеджеры подберут лучший вариант. Получите бесплатную консультацию!', en: 'Our expert managers will find the perfect option. Get a free consultation!' },
  cta_btn:      { uz: 'Bepul Konsultatsiya', ru: 'Консультация', en: 'Free Consultation' },
  cta_whatsapp: { uz: 'WhatsApp orqali',    ru: 'Написать в WhatsApp', en: 'Chat on WhatsApp' },

  contact_tag:          { uz: "BOG'LANISH",             ru: 'КОНТАКТЫ',          en: 'CONTACT' },
  contact_title:        { uz: "Biz Bilan Bog'laning",   ru: 'Свяжитесь с нами',  en: 'Get in Touch' },
  contact_subtitle:     { uz: "Savollaringiz bormi? Biz har doim yordam berishga tayyormiz", ru: 'Есть вопросы? Мы всегда готовы помочь', en: 'Have questions? We are always ready to help' },
  contact_address_label:{ uz: 'Manzil',                 ru: 'Адрес',             en: 'Address' },
  contact_address:      { uz: "Samarqand sh., Penjikent ko'chasi 179 uy", ru: 'г. Самарканд, ул. Пенджикент, 179', en: 'Samarkand, Penjikent str., 179' },
  contact_phone_label:  { uz: 'Telefon',                ru: 'Телефон',           en: 'Phone' },
  contact_hours_label:  { uz: 'Ish Vaqti',              ru: 'Часы работы',       en: 'Working Hours' },
  contact_hours:        { uz: 'Dushanba–Shanba, 9:00–19:00', ru: 'Пн–Сб, 9:00–19:00', en: 'Mon–Sat, 9:00–19:00' },
  contact_email_label:  { uz: 'Email',                  ru: 'Email',             en: 'Email' },
  form_name:            { uz: 'Ismingiz',               ru: 'Ваше имя',          en: 'Your name' },
  form_phone:           { uz: 'Telefon raqam',          ru: 'Номер телефона',    en: 'Phone number' },
  form_dest:            { uz: "Qayerga borishni xohlaysiz?", ru: 'Куда хотите поехать?', en: 'Where do you want to go?' },
  form_message:         { uz: 'Xabaringiz',             ru: 'Сообщение',         en: 'Message' },
  form_submit:          { uz: 'Yuborish',               ru: 'Отправить',         en: 'Send Message' },
  form_success:         { uz: "Xabaringiz yuborildi! Tez orada bog'lanamiz.", ru: 'Сообщение отправлено! Скоро свяжемся.', en: "Message sent! We'll contact you soon." },

  footer_tagline:       { uz: 'Sizning ishonchli sayohat hamkoringiz', ru: 'Ваш надёжный туристический партнёр', en: 'Your trusted travel partner' },
  footer_newsletter:    { uz: "Maxsus takliflar uchun obuna bo'ling", ru: 'Подпишитесь на спецпредложения', en: 'Subscribe for special offers' },
  footer_subscribe_btn: { uz: 'Obuna',      ru: 'Подписаться', en: 'Subscribe' },
  footer_rights:        { uz: '© 2025 Columba Travel. Barcha huquqlar himoyalangan.', ru: '© 2025 Columba Travel. Все права защищены.', en: '© 2025 Columba Travel. All rights reserved.' },
  footer_links:         { uz: 'Havolalar',  ru: 'Ссылки',      en: 'Links' },
  footer_contact_info:  { uz: "Aloqa",      ru: 'Контакты',    en: 'Contact' },
};

export function t(key: string, lang: Lang): string {
  return translations[key]?.[lang] ?? key;
}
