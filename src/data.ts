// Усі факти — з veon/client.json (company.contacts) та veon/research/business-out.json.
export const fmt = (p: string) => {
  const d = p.replace(/^\+38/, "");
  return d.startsWith("0800") ? "0 800 400 401" : `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8)}`;
};
export const FREE = "+380800400401";
export const VIBER = "viber://pa?chatURI=hemomedika";
export const TELEGRAM = "https://t.me/hemomedika_bot";
export const EMAIL = "info@hemomedika.ua";
export const MAP28 = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Ужгород, вулиця Капушанська, 28");
export const MAP24 = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Ужгород, вулиця Капушанська, 24");

export const H_LDC = "пн–пт 8:00–19:00, сб 8:00–16:00, нд вихідний";
export const H_LAB = "пн–пт 8:00–16:00, сб 8:00–12:00";
export const H_MRI = "пн–пт 8:00–20:00, сб 8:00–16:00";
export const H_CT = "пн–пт 9:00–17:30";
export const H_XR = "пн–пт 9:00–18:00 (перерва 14:00–15:00), сб 9:00–14:00";

export const LDC_PHONES = ["+380661602020", "+380661602021", "+380503666010", "+380504115141"];
export const MRI_PHONES = ["+380661602022"];
export const CT_PHONES = ["+380995482237", "+380965482236"];
export const XR_PHONES = ["+380993898444", "+380683898443"];

export interface Dial { label: string; phone: string; }
export interface Stop { title: string; main: string; sub?: string; }
export interface Route {
  id: string; label: string; title: string;
  where: Stop; when: Stop; know: Stop;
  dials: Dial[];
}
export const routes: Route[] = [
  {
    id: "analizy", label: "Аналізи", title: "Здати аналізи",
    where: { title: "Куди", main: "Капушанська, 28", sub: "Лікувально-діагностичний центр" },
    when: { title: "Коли", main: "Забір матеріалу", sub: "пн–пт 8:00–16:00, сб 8:00–12:00" },
    know: { title: "Що знати", main: "Результат — онлайн або в Telegram-боті", sub: "Лабораторія на обладнанні SIEMENS" },
    dials: [{ label: "Лікувально-діагностичний центр", phone: "+380661602020" }],
  },
  {
    id: "mrt-kt", label: "МРТ, КТ, рентген", title: "МРТ, КТ або рентген",
    where: { title: "Куди", main: "Капушанська, 24", sub: "Відокремлене відділення: МРТ, КТ, рентген" },
    when: { title: "Коли", main: "МРТ пн–пт 8:00–20:00, сб 8:00–16:00", sub: "КТ пн–пт 9:00–17:30 · рентген пн–пт 9:00–18:00, сб 9:00–14:00" },
    know: { title: "Що знати", main: "МРТ головного мозку без контрасту — 2 800 грн", sub: "Телефон — у кабінет потрібного обстеження" },
    dials: [
      { label: "МРТ", phone: "+380661602022" },
      { label: "КТ", phone: "+380995482237" },
      { label: "Рентген", phone: "+380993898444" },
    ],
  },
  {
    id: "dytyna", label: "Лікар для дитини", title: "Лікар для дитини",
    where: { title: "Куди", main: "Капушанська, 28", sub: "Лікувально-діагностичний центр" },
    when: { title: "Коли", main: H_LDC, sub: "нд вихідний" },
    know: { title: "Що знати", main: "Педіатр, дитячі невропатолог, ортопед-травматолог і хірург", sub: "Пакети обстежень перед садком і школою" },
    dials: [{ label: "Лікувально-діагностичний центр", phone: "+380661602020" }],
  },
  {
    id: "skryning", label: "Скринінг 40+", title: "Скринінг здоров'я 40+",
    where: { title: "Куди", main: "Капушанська, 28", sub: "Лікувально-діагностичний центр" },
    when: { title: "Коли", main: "Один візит, 40–60 хвилин", sub: H_LDC },
    know: { title: "Що знати", main: "Безоплатно за Дія.Карткою", sub: "Державна програма: вартість 2 000 грн покриває держава" },
    dials: [{ label: "Безкоштовна лінія", phone: FREE }],
  },
  {
    id: "simeinyi", label: "Сімейний лікар", title: "Сімейний лікар і декларація",
    where: { title: "Куди", main: "Капушанська, 28", sub: "Лікувально-діагностичний центр" },
    when: { title: "Коли", main: H_LDC, sub: "нд вихідний" },
    know: { title: "Що знати", main: "Підписання декларації з сімейним лікарем", sub: "Для дорослого і для дитини" },
    dials: [{ label: "Лікувально-діагностичний центр", phone: "+380661602020" }],
  },
];

export const doctors = [
  { name: "Хуторська Олександра Василівна", post: "В. о. медичного директора, сімейний лікар (II категорія)", img: "img/doctor-1.webp" },
  { name: "Дикач Марія Юріївна", post: "Завідувач амбулаторно-поліклінічного відділення, лікар-педіатр, сімейний лікар", img: "img/doctor-2.webp" },
  { name: "Колесник Наталія Олександрівна", post: "Сімейний лікар (вища категорія)", img: "img/doctor-3.webp" },
  { name: "Полянська Світлана Михайлівна", post: "Лікар-педіатр, сімейний лікар (вища категорія)", img: "img/doctor-4.webp" },
];

export const specialties: { n: string; kids?: string }[] = [
  { n: "Сімейний лікар" }, { n: "Педіатр", kids: "дитячий" }, { n: "Алерголог" }, { n: "Гастроентеролог" },
  { n: "Гінеколог" }, { n: "Кардіолог" }, { n: "Дерматолог" }, { n: "Ендокринолог" },
  { n: "Невропатолог", kids: "і дитячий" }, { n: "Ортопед-травматолог", kids: "і дитячий" }, { n: "ЛОР" },
  { n: "Офтальмолог" }, { n: "Уролог" }, { n: "Дитячий хірург", kids: "дитячий" },
];
