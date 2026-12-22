export const PRICES = { 50: 1090, 100: 1190 } as const;
export const OLD_PRICES = { 50: 1280, 100: 1400 } as const;
export const THICKNESS = [50, 80, 100, 150, 200] as const;

const NBSP = "\u00a0";
/** 109000 -> "109 000" with non-breaking spaces. */
export const money = (n: number): string => String(n).replace(/\B(?=(\d{3})+$)/g, NBSP);
export const tel = (n: string): string => `tel:+38${n.replace(/\D/g, "")}`;

export interface Colour { id: string; name: string; alt: string; wall?: true }
export const COLOURS: Colour[] = [
  { id: "tepla-osin", name: "Тепла осінь", alt: "помаранчева й коричнева цегла, темний шов", wall: true },
  { id: "marsel", name: "Марсель", alt: "червона й графітова цегла, світлий шов", wall: true },
  { id: "svitlo-siri", name: "Світло сірі", alt: "світло-сіра цегла, темний шов", wall: true },
  { id: "siri", name: "Сірі", alt: "сіра цегла з синюватим відтінком, темний шов" },
  { id: "siryi-miks", name: "Сірий мікс", alt: "світло-сіра, сіра й темна цегла, темний шов" },
  { id: "grafit-miks", name: "Графіт мікс", alt: "сіра й графітова цегла, темний шов", wall: true },
  { id: "korychnevi", name: "Коричневі", alt: "коричнева, червона й темна цегла, темний шов" },
  { id: "kakao", name: "Какао", alt: "рівна коричнева цегла, темний шов" },
  { id: "vintazh", name: "Вінтаж", alt: "рожево-червона й графітова цегла, темний шов", wall: true },
  { id: "sahara-miks", name: "Сахара мікс", alt: "піщана цегла з темними вставками, темний шов" },
  { id: "sahara", name: "Сахара", alt: "піщана цегла, коричневий шов", wall: true },
  { id: "retro", name: "Ретро", alt: "червона, теракотова й бордова цегла, темний шов" },
  { id: "bruklin", name: "Бруклін", alt: "бордова й чорна цегла з підпалом, світлий шов" },
  { id: "pidpal", name: "Підпал", alt: "яскраво-червона цегла з чорним підпалом, темний шов" },
  { id: "zhovti", name: "Жовті", alt: "жовта цегла, темний шов" },
  { id: "temnyi-hrafit", name: "Темний графіт", alt: "темно-графітова цегла, темний шов" },
];
/** Six colours with a ready wall, in the order of the concept. */
export const WALL_IDS = ["tepla-osin", "marsel", "vintazh", "grafit-miks", "svitlo-siri", "sahara"];

export interface RegionGroup { id: string; title: string; regions: string[]; phones: [string, string] }
export const REGION_GROUPS: RegionGroup[] = [
  { id: "a", title: "Івано-Франківська, Тернопільська, Хмельницька, Вінницька", regions: ["Івано-Франківська", "Тернопільська", "Хмельницька", "Вінницька"], phones: ["067 900 12 90", "095 900 12 90"] },
  { id: "b", title: "Львівська, Волинська, Рівненська, Житомирська, Київська та всі інші", regions: ["Львівська", "Волинська", "Рівненська", "Житомирська", "Київська"], phones: ["067 120 25 45", "095 120 25 45"] },
  { id: "c", title: "Закарпатська, Чернівецька", regions: ["Закарпатська", "Чернівецька"], phones: ["067 120 54 00", "095 120 54 00"] },
];
export const REGION_OPTIONS = REGION_GROUPS.flatMap((g) => g.regions.map((name) => ({ name, group: g.id })))
  .sort((a, b) => a.name.localeCompare(b.name, "uk"));

/** Icon numbers match the client's own catalogue (audit/screens/home-desktop-s01, s02). */
export const CATALOG: { group: string; courses: { name: string; icon: number; href?: string }[][] }[] = [
  { group: "Фасад і утеплення", courses: [
    [{ name: "Фасадні матеріали", icon: 1 }, { name: "Термопанелі фасадні", icon: 15, href: "#termopaneli" }, { name: "Мінеральна вата", icon: 4 }],
    [{ name: "Пінопласт", icon: 5 }, { name: "Баранець, Короїд, Мозаїка (Мармоліт)", icon: 7 }],
  ] },
  { group: "Стіни й перегородки", courses: [[{ name: "Гіпсокартонні системи", icon: 2 }, { name: "Газобетон, Блоки", icon: 13 }, { name: "OSB плита", icon: 10 }]] },
  { group: "Суміші та оздоблення", courses: [[{ name: "Клейові суміші", icon: 6 }, { name: "Будівельні суміші", icon: 3 }, { name: "Фарби, Грунтовки", icon: 8 }, { name: "Піни, Герметики", icon: 14 }]] },
  { group: "Дах і водостік", courses: [[{ name: "Покрівельні матеріали", icon: 11 }, { name: "Водостічні системи", icon: 12 }]] },
  { group: "Підлога", courses: [[{ name: "Ламінат", icon: 9 }]] },
];

export const TELEGRAM = "https://t.me/energybud";
export const VIBER = "https://invite.viber.com/?g2=AQBNVNIYmQBzgUjnSs9BYoB57n31t90SsXL7wwmXvzAAp6m8sYGkYSPEvAbK68S8";
export const EMAIL = "info@energybud.ua";
export const EMAIL_SUPPLIERS = "cooperation@energybud.ua";
export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/energybud/" },
  { name: "Facebook", href: "https://www.facebook.com/energybudua" },
  { name: "YouTube", href: "https://www.youtube.com/@energybud" },
];
export const SOON = "Розділ у розробці";
