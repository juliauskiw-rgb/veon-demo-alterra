// Facts for the homepage: only from veon/client.json, design/concept.md and ux/demo-home.md.
import type { ImageMetadata } from "astro";
import portLviv from "../assets/photos/port-lviv.jpg";
import formatsiaLviv from "../assets/photos/formatsia-lviv-card.jpg";
import peretyn from "../assets/photos/peretyn.jpg";
import prostir from "../assets/photos/prostir.jpg";
import obriyPeretyn from "../assets/photos/obriy-peretyn.jpg";
import formatsiaVin from "../assets/photos/formatsia-vinnytsia-vis.jpg";
import joule from "../assets/photos/joule.jpg";
import paloAlto from "../assets/photos/palo-alto.jpg";

export const phones = {
  main: { label: "Основний", display: "+38 (067) 668 28 99", tel: "tel:+380676682899" },
  extra: { label: "Додатковий", display: "+38 (073) 741 77 18", tel: "tel:+380737417718" },
  sales: { label: "Відділ продажу / інвестиції", display: "+38 (067) 201 86 83", tel: "tel:+380672018683" },
} as const;

export const email = "info@alterragroup.com.ua";
export const mailto = (subject?: string) =>
  subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/alterra_group" },
  { name: "YouTube", href: "https://www.youtube.com/@alterra_group" },
] as const;

export const nav = [
  { href: "#objects", label: "Об'єкти" },
  { href: "#industrial", label: "Виробництво" },
  { href: "#bts", label: "Built-to-suit" },
  { href: "#invest", label: "Інвесторам" },
  { href: "#management", label: "Управління" },
  { href: "#about", label: "Про компанію" },
  { href: "#contacts", label: "Контакти" },
] as const;

export const offices = [
  { city: "Київ", address: "вул. Сім'ї Прахових, 58/10, Europassage business park", query: "Київ, вул. Сім'ї Прахових, 58/10" },
  { city: "Львів", address: "вул. Зелена, Port офіс центр", query: "Львів, вул. Зелена, Port офіс центр" },
  { city: "Вінниця", address: "Немирівське шосе, 213, відділ продажу", query: "Вінниця, Немирівське шосе, 213" },
  { city: "Івано-Франківськ", address: "вул. Академіка Сахарова, 23, 3 поверх, коворкінг, офіс 19", query: "Івано-Франківськ, вул. Академіка Сахарова, 23" },
] as const;

export const mapUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export type Region = "lviv" | "vinnytsia" | "kyiv";
export const regions: { id: Region | "all"; label: string }[] = [
  { id: "all", label: "Усі" },
  { id: "lviv", label: "Львів і область" },
  { id: "vinnytsia", label: "Вінниця" },
  { id: "kyiv", label: "Київ і область" },
];

export interface Project {
  name: string;
  region: Region;
  place: string;
  format: string;
  status?: string;
  area?: string;
  photo?: ImageMetadata;
  alt?: string;
  visual?: boolean;
  size: "wide" | "narrow" | "tall" | "stack";
}

// Areas and statuses only where client.json has no conflict (ux/demo-home.md §5).
export const projects: Project[] = [
  { name: "PORT.LVIV", region: "lviv", place: "Львів", format: "Логістичний центр", status: "Завершено", area: "77 000 м²", photo: portLviv, alt: "Логістичний центр PORT.LVIV у Львові: аерофото складського корпусу з доковими воротами", size: "wide" },
  { name: "FORMATSIA.LVIV", region: "lviv", place: "Львів", format: "Індустріальний парк", area: "від 250 м²", photo: formatsiaLviv, alt: "Індустріальний парк FORMATSIA.LVIV: фасад виробничих приміщень з темного металу й дерева", size: "narrow" },
  { name: "Prostir", region: "lviv", place: "Львівська область", format: "Складський комплекс", photo: prostir, alt: "Складський комплекс Prostir: червоні фасади з пронумерованими воротами", size: "narrow" },
  { name: "FORMATSIA.VINNYTSIA", region: "vinnytsia", place: "Вінниця", format: "Індустріальний парк", area: "від 250 м²", photo: formatsiaVin, alt: "Візуалізація індустріального парку FORMATSIA.VINNYTSIA у Вінниці", visual: true, size: "narrow" },
  { name: "JOULe", region: "kyiv", place: "Київська область", format: "Складський комплекс", photo: joule, alt: "Складський комплекс JOULe: фіолетовий фасад з назвою комплексу", size: "narrow" },
  { name: "Palo Alto", region: "kyiv", place: "Київ", format: "Бізнес-центр класу B", status: "Побудовано", area: "3 925 м²", photo: paloAlto, alt: "Бізнес-центр Palo Alto у Києві: цегляна будівля і темний корпус за воротами", size: "narrow" },
  { name: "PERETYN", region: "lviv", place: "Львівська область", format: "Логістичний центр", photo: peretyn, alt: "Логістичний центр PERETYN, Львівська область: корпус з дерев'яним фасадом", size: "wide" },
  { name: "OBRIY Peretyn", region: "lviv", place: "с. Малехів, Львівська область", format: "Ритейл-парк", photo: obriyPeretyn, alt: "Ритейл-парк OBRIY Peretyn у Малехові: фасад з вивіскою і паркування", size: "tall" },
  { name: "JAM", region: "kyiv", place: "Київська область", format: "Складський комплекс", size: "stack" },
  { name: "OBRIY Trypil", region: "kyiv", place: "м. Українка, Київська область", format: "Ритейл-парк", size: "stack" },
];

export const timeline = [
  { year: "2015", text: "Початок історії компанії: три партнери, 11 грудня" },
  { year: "2019", text: "Palo Alto" },
  { year: "2021", text: "Старт PORT" },
  { year: "2023", text: "Prostir, FORMATSIA Lviv" },
  { year: "2024", text: "PERETYN" },
  { year: "2025", text: "FORMATSIA Vinnytsia" },
] as const;

export const btsStages = ["Ділянка", "Аналіз ринку", "Концепція", "Дозволи", "Будівництво", "Введення", "Управління"] as const;
