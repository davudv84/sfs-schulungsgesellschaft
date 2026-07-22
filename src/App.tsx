import { useEffect, useMemo, useRef, useState } from "react";
import { courses, type Course } from "./data/courses";
import "./App.css";

type Lang = "de" | "en" | "uk" | "ru" | "tr" | "sr" | "ar";
type Filter =
  | "all"
  | "integration"
  | "alpha"
  | "b2"
  | "morning"
  | "afternoon"
  | "evening"
  | "online";

const languages: { code: Lang; flag: string; name: string }[] = [
  { code: "de", flag: "🇩🇪", name: "Deutsch" },
  { code: "en", flag: "🇬🇧", name: "English" },
  { code: "uk", flag: "🇺🇦", name: "Українська" },
  { code: "ru", flag: "🇷🇺", name: "Русский" },
  { code: "tr", flag: "🇹🇷", name: "Türkçe" },
  { code: "sr", flag: "🇷🇸", name: "Srpski" },
  { code: "ar", flag: "🇸🇦", name: "العربية" },
];

const ui = {
  de: {
    courses: "Kurse",
    locations: "Standorte",
    contact: "Kontakt",
    advice: "Beratung",
    selectLanguage: "Sprache auswählen",
    location: "Standort",
    all: "Alle",
    integration: "Integrationskurs",
    alpha: "Alphabetisierung",
    b2: "B2 Beruf",
    morning: "Vormittag",
    afternoon: "Nachmittag",
    evening: "Abend",
    online: "Online",
    course: "Kurs",
    plural: "Kurse",
    start: "Start",
    end: "Ende",
    days: "Tage",
    time: "Zeit",
    teacher: "Lehrkraft",
    room: "Raum",
    level: "Niveau",
    scope: "Umfang",
    suitable: "Geeignet für",
    status: "Status",
    register: "Jetzt anmelden",
    request: "Beratung anfragen",
    noMatch: "Keine passenden Kurse gefunden.",
    noMatchText: "Ändern Sie den Filter oder zeigen Sie wieder alle Kurse an.",
    reset: "Alle Kurse anzeigen",
    noCourses: "Aktuell keine Kurse an diesem Standort.",
    help: "Wir helfen Ihnen gerne weiter.",
    helpText:
      "Sie sind nicht sicher, welcher Kurs passt? Sprechen Sie mit unserem Team.",
  },
  en: {
    courses: "Courses",
    locations: "Locations",
    contact: "Contact",
    advice: "Advice",
    selectLanguage: "Select language",
    location: "Location",
    all: "All",
    integration: "Integration course",
    alpha: "Literacy",
    b2: "B2 vocational",
    morning: "Morning",
    afternoon: "Afternoon",
    evening: "Evening",
    online: "Online",
    course: "course",
    plural: "courses",
    start: "Start",
    end: "End",
    days: "Days",
    time: "Time",
    teacher: "Teacher",
    room: "Room",
    level: "Level",
    scope: "Scope",
    suitable: "Suitable for",
    status: "Status",
    register: "Register now",
    request: "Request advice",
    noMatch: "No matching courses found.",
    noMatchText: "Change the filter or display all courses again.",
    reset: "Show all courses",
    noCourses: "There are currently no courses at this location.",
    help: "We are happy to help.",
    helpText: "Not sure which course is right for you? Talk to our team.",
  },
  uk: {
    courses: "Курси",
    locations: "Локації",
    contact: "Контакти",
    advice: "Консультація",
    selectLanguage: "Вибрати мову",
    location: "Місце",
    all: "Усі",
    integration: "Інтеграційний курс",
    alpha: "Грамотність",
    b2: "Професійний B2",
    morning: "Ранок",
    afternoon: "День",
    evening: "Вечір",
    online: "Онлайн",
    course: "курс",
    plural: "курсів",
    start: "Початок",
    end: "Кінець",
    days: "Дні",
    time: "Час",
    teacher: "Викладач",
    room: "Аудиторія",
    level: "Рівень",
    scope: "Обсяг",
    suitable: "Для кого",
    status: "Статус",
    register: "Зареєструватися",
    request: "Запитати консультацію",
    noMatch: "Відповідних курсів не знайдено.",
    noMatchText: "Змініть фільтр або покажіть усі курси.",
    reset: "Показати всі курси",
    noCourses: "Зараз у цій локації немає курсів.",
    help: "Ми радо допоможемо.",
    helpText:
      "Не впевнені, який курс вам підходить? Зверніться до нашої команди.",
  },
  ru: {
    courses: "Курсы",
    locations: "Адреса",
    contact: "Контакты",
    advice: "Консультация",
    selectLanguage: "Выбрать язык",
    location: "Место",
    all: "Все",
    integration: "Интеграционный курс",
    alpha: "Грамотность",
    b2: "Профессиональный B2",
    morning: "Утро",
    afternoon: "День",
    evening: "Вечер",
    online: "Онлайн",
    course: "курс",
    plural: "курсов",
    start: "Начало",
    end: "Окончание",
    days: "Дни",
    time: "Время",
    teacher: "Преподаватель",
    room: "Аудитория",
    level: "Уровень",
    scope: "Объём",
    suitable: "Для кого",
    status: "Статус",
    register: "Записаться",
    request: "Запросить консультацию",
    noMatch: "Подходящие курсы не найдены.",
    noMatchText: "Измените фильтр или снова покажите все курсы.",
    reset: "Показать все курсы",
    noCourses: "Сейчас в этом месте нет курсов.",
    help: "Мы рады помочь.",
    helpText: "Не знаете, какой курс выбрать? Обратитесь к нашей команде.",
  },
  tr: {
    courses: "Kurslar",
    locations: "Konumlar",
    contact: "İletişim",
    advice: "Danışmanlık",
    selectLanguage: "Dil seçin",
    location: "Konum",
    all: "Tümü",
    integration: "Entegrasyon kursu",
    alpha: "Okuma yazma",
    b2: "Mesleki B2",
    morning: "Sabah",
    afternoon: "Öğleden sonra",
    evening: "Akşam",
    online: "Çevrimiçi",
    course: "kurs",
    plural: "kurs",
    start: "Başlangıç",
    end: "Bitiş",
    days: "Günler",
    time: "Saat",
    teacher: "Öğretmen",
    room: "Sınıf",
    level: "Seviye",
    scope: "Kapsam",
    suitable: "Kimler için",
    status: "Durum",
    register: "Şimdi kaydol",
    request: "Danışmanlık iste",
    noMatch: "Uygun kurs bulunamadı.",
    noMatchText: "Filtreyi değiştirin veya tüm kursları gösterin.",
    reset: "Tüm kursları göster",
    noCourses: "Bu konumda şu anda kurs yok.",
    help: "Size memnuniyetle yardımcı oluruz.",
    helpText:
      "Hangi kursun uygun olduğundan emin değil misiniz? Ekibimizle konuşun.",
  },
  sr: {
    courses: "Kursevi",
    locations: "Lokacije",
    contact: "Kontakt",
    advice: "Savetovanje",
    selectLanguage: "Izaberite jezik",
    location: "Lokacija",
    all: "Svi",
    integration: "Integracioni kurs",
    alpha: "Opismenjavanje",
    b2: "Stručni B2",
    morning: "Prepodne",
    afternoon: "Popodne",
    evening: "Veče",
    online: "Onlajn",
    course: "kurs",
    plural: "kurseva",
    start: "Početak",
    end: "Kraj",
    days: "Dani",
    time: "Vreme",
    teacher: "Predavač",
    room: "Učionica",
    level: "Nivo",
    scope: "Obim",
    suitable: "Za koga",
    status: "Status",
    register: "Prijavite se",
    request: "Zatražite savetovanje",
    noMatch: "Nema odgovarajućih kurseva.",
    noMatchText: "Promenite filter ili ponovo prikažite sve kurseve.",
    reset: "Prikaži sve kurseve",
    noCourses: "Trenutno nema kurseva na ovoj lokaciji.",
    help: "Rado ćemo vam pomoći.",
    helpText:
      "Niste sigurni koji kurs vam odgovara? Razgovarajte sa našim timom.",
  },
  ar: {
    courses: "الدورات",
    locations: "المواقع",
    contact: "الاتصال",
    advice: "استشارة",
    selectLanguage: "اختر اللغة",
    location: "الموقع",
    all: "الكل",
    integration: "دورة الاندماج",
    alpha: "محو الأمية",
    b2: "المهنية B2",
    morning: "صباحًا",
    afternoon: "بعد الظهر",
    evening: "مساءً",
    online: "عبر الإنترنت",
    course: "دورة",
    plural: "دورات",
    start: "البداية",
    end: "النهاية",
    days: "الأيام",
    time: "الوقت",
    teacher: "المعلّم",
    room: "القاعة",
    level: "المستوى",
    scope: "الحجم",
    suitable: "مناسب لـ",
    status: "الحالة",
    register: "سجّل الآن",
    request: "اطلب استشارة",
    noMatch: "لم يتم العثور على دورات مناسبة.",
    noMatchText: "غيّر عامل التصفية أو اعرض جميع الدورات.",
    reset: "عرض جميع الدورات",
    noCourses: "لا توجد دورات حاليًا في هذا الموقع.",
    help: "يسعدنا مساعدتك.",
    helpText: "لست متأكدًا من الدورة المناسبة؟ تحدث مع فريقنا.",
  },
};

type Localized = Record<Lang, string>;
type MCourse = {
  id: string;
  category: Exclude<
    Filter,
    "all" | "morning" | "afternoon" | "evening" | "online"
  >;
  title: Localized;
  subtitle: Localized;
  level: string;
  scope: string;
  place: Localized;
  suitable: Localized;
  available: boolean;
  online?: boolean;
};
const L = (
  de: string,
  en: string,
  uk: string,
  ru: string,
  tr: string,
  sr: string,
  ar: string,
): Localized => ({ de, en, uk, ru, tr, sr, ar });
const available = L(
  "Plätze verfügbar / laufender Einstieg",
  "Places available / rolling entry",
  "Є місця / постійний вступ",
  "Есть места / непрерывный набор",
  "Yer mevcut / sürekli katılım",
  "Ima mesta / kontinuirani upis",
  "أماكن متاحة / انضمام مستمر",
);
const request = L(
  "Auf Anfrage",
  "On request",
  "За запитом",
  "По запросу",
  "Talep üzerine",
  "Na upit",
  "عند الطلب",
);
const mulheimCourses: MCourse[] = [
  {
    id: "mh-b2-repeat",
    category: "b2",
    title: L(
      "Berufssprachkurs B2 – Prüfungsvorbereitung (Wiederholer)",
      "Vocational Language Course B2 – Exam Preparation (Repeaters)",
      "Професійний мовний курс B2 — підготовка до іспиту (повторний)",
      "Профессиональный курс B2 — подготовка к экзамену (повторный)",
      "Mesleki Dil Kursu B2 – Sınav Hazırlığı (Tekrar)",
      "Stručni jezički kurs B2 – priprema ispita (ponavljači)",
      "دورة اللغة المهنية B2 – التحضير للامتحان (إعادة)",
    ),
    subtitle: L(
      "Prüfungsvorbereitung B2 – gezielt zum Bestehen",
      "B2 exam preparation – focused on passing",
      "Підготовка B2 — цілеспрямовано до успіху",
      "Подготовка B2 — целенаправленно к сдаче",
      "B2 sınav hazırlığı – başarıya odaklı",
      "Priprema B2 – ciljano do uspeha",
      "التحضير لامتحان B2 – بهدف النجاح",
    ),
    level: "B2",
    scope: "200 UE",
    place: L(
      "Mülheim an der Ruhr und online",
      "Mülheim an der Ruhr and online",
      "Мюльгайм-ан-дер-Рур та онлайн",
      "Мюльхайм-ан-дер-Рур и онлайн",
      "Mülheim an der Ruhr ve çevrimiçi",
      "Mülheim an der Ruhr i onlajn",
      "مولهايم آن دير رور وعبر الإنترنت",
    ),
    suitable: L(
      "Personen, die den DTB B2 nicht bestanden haben",
      "People who did not pass the B2 job-related German test (DTB)",
      "Для тих, хто не склав професійний іспит DTB B2",
      "Для тех, кто не сдал профессиональный экзамен DTB B2",
      "DTB B2 mesleki Almanca sınavını geçemeyenler",
      "Za osobe koje nisu položile DTB B2",
      "لمن لم ينجحوا في اختبار الألمانية المهنية DTB B2",
    ),
    available: true,
    online: true,
  },
  {
    id: "mh-company",
    category: "b2",
    title: L(
      "Sprachkurse (DaF/DaZ) für Unternehmen",
      "German Courses (DaF/DaZ) for Companies",
      "Курси німецької (DaF/DaZ) для компаній",
      "Курсы немецкого (DaF/DaZ) для компаний",
      "Şirketler için Almanca Kursları (DaF/DaZ)",
      "Kursevi nemačkog (DaF/DaZ) za kompanije",
      "دورات الألمانية (DaF/DaZ) للشركات",
    ),
    subtitle: L(
      "Firmen-Deutschkurs – genau nach Bedarf",
      "Corporate German course – tailored to your needs",
      "Корпоративна німецька — відповідно до потреб",
      "Корпоративный немецкий — точно по потребностям",
      "Kurumsal Almanca – ihtiyaca özel",
      "Poslovni nemački – prema potrebama",
      "الألمانية للشركات – حسب الاحتياج",
    ),
    level: "—",
    scope: "—",
    place: L(
      "Im Unternehmen, vor Ort und online",
      "In-house, on-site and online",
      "У компанії, на місці та онлайн",
      "В компании, на месте и онлайн",
      "Şirket içinde, yerinde ve çevrimiçi",
      "U firmi, na lokaciji i onlajn",
      "داخل الشركة وفي الموقع وعبر الإنترنت",
    ),
    suitable: L(
      "Unternehmen mit mehrsprachigen Teams",
      "Companies with multilingual teams",
      "Компанії з багатомовними командами",
      "Компании с многоязычными командами",
      "Çok dilli ekiplere sahip şirketler",
      "Kompanije sa višejezičnim timovima",
      "الشركات ذات الفرق متعددة اللغات",
    ),
    available: false,
    online: true,
  },
  {
    id: "mh-kita",
    category: "b2",
    title: L(
      "Berufssprachkurs – Frühpädagogik B2",
      "Vocational Language Course – Early Childhood Education B2",
      "Професійний курс — дошкільна освіта B2",
      "Профессиональный курс — дошкольная педагогика B2",
      "Mesleki Dil Kursu – Erken Çocukluk Eğitimi B2",
      "Stručni jezički kurs – predškolsko obrazovanje B2",
      "دورة اللغة المهنية – التربية المبكرة B2",
    ),
    subtitle: L(
      "Deutsch für Kita und Erziehung, Stufe B2",
      "German for daycare and education, level B2",
      "Німецька для дитсадка й виховання, B2",
      "Немецкий для детсада и воспитания, B2",
      "Kreş ve eğitim için Almanca, B2",
      "Nemački za vrtić i obrazovanje, B2",
      "الألمانية للحضانة والتربية، B2",
    ),
    level: "B2",
    scope: "500 UE",
    place: L(
      "Mülheim an der Ruhr",
      "Mülheim an der Ruhr",
      "Мюльгайм-ан-дер-Рур",
      "Мюльхайм-ан-дер-Рур",
      "Mülheim an der Ruhr",
      "Mülheim an der Ruhr",
      "مولهايم آن دير رور",
    ),
    suitable: L(
      "Beschäftigte in der Frühpädagogik ab B1",
      "Early-childhood education employees starting from B1",
      "Працівники дошкільної освіти від B1",
      "Работники дошкольного образования с B1",
      "B1 seviyesinden erken çocukluk eğitimi çalışanları",
      "Zaposleni u predškolstvu od B1",
      "العاملون في التربية المبكرة بدءًا من B1",
    ),
    available: true,
  },
  {
    id: "mh-ik",
    category: "integration",
    title: L(
      "Integrationskurs – Sprachkurs (A1–B1)",
      "Integration Course – Language Course (A1–B1)",
      "Інтеграційний мовний курс (A1–B1)",
      "Интеграционный языковой курс (A1–B1)",
      "Entegrasyon Dil Kursu (A1–B1)",
      "Integracioni jezički kurs (A1–B1)",
      "دورة الاندماج اللغوية (A1–B1)",
    ),
    subtitle: L(
      "Deutsch von Anfang an bis B1",
      "German from the beginning to B1",
      "Німецька від початку до B1",
      "Немецкий с нуля до B1",
      "Başlangıçtan B1’e Almanca",
      "Nemački od početka do B1",
      "الألمانية من البداية حتى B1",
    ),
    level: "A1–B1",
    scope: "600 UE",
    place: L(
      "Mülheim an der Ruhr",
      "Mülheim an der Ruhr",
      "Мюльгайм-ан-дер-Рур",
      "Мюльхайм-ан-дер-Рур",
      "Mülheim an der Ruhr",
      "Mülheim an der Ruhr",
      "مولهايم آن دير رور",
    ),
    suitable: L(
      "Neu in Deutschland oder mit geringen Deutschkenntnissen",
      "People new to Germany or with little German knowledge",
      "Нові в Німеччині або з початковою німецькою",
      "Новички в Германии или с небольшими знаниями немецкого",
      "Almanya’da yeni olanlar veya az Almanca bilenler",
      "Novi u Nemačkoj ili sa malo znanja nemačkog",
      "الجدد في ألمانيا أو ذوو المعرفة القليلة بالألمانية",
    ),
    available: true,
  },
  {
    id: "mh-orientation",
    category: "integration",
    title: L(
      "Orientierungskurs",
      "Orientation Course",
      "Орієнтаційний курс",
      "Ориентационный курс",
      "Oryantasyon Kursu",
      "Orijentacioni kurs",
      "دورة التوجيه",
    ),
    subtitle: L(
      "Leben in Deutschland: Recht, Geschichte und Alltag",
      "Life in Germany: law, history and everyday life",
      "Життя в Німеччині: право, історія та побут",
      "Жизнь в Германии: право, история и быт",
      "Almanya’da yaşam: hukuk, tarih ve günlük hayat",
      "Život u Nemačkoj: pravo, istorija i svakodnevica",
      "الحياة في ألمانيا: القانون والتاريخ والحياة اليومية",
    ),
    level: "LiD",
    scope: "100 UE",
    place: L(
      "Mülheim an der Ruhr",
      "Mülheim an der Ruhr",
      "Мюльгайм-ан-дер-Рур",
      "Мюльхайм-ан-дер-Рур",
      "Mülheim an der Ruhr",
      "Mülheim an der Ruhr",
      "مولهايم آن دير رور",
    ),
    suitable: L(
      "Teilnehmende nach Abschluss des Sprachkurses",
      "Participants after completing the language course",
      "Учасники після завершення мовного курсу",
      "Участники после завершения языкового курса",
      "Dil kursunu tamamlayan katılımcılar",
      "Polaznici nakon završenog jezičkog kursa",
      "المشاركون بعد إتمام دورة اللغة",
    ),
    available: true,
  },
  {
    id: "mh-b2-base",
    category: "b2",
    title: L(
      "Berufssprachkurs – Basiskurs B2",
      "Vocational Language Course – Basic Course B2",
      "Професійний мовний курс — базовий B2",
      "Профессиональный языковой курс — базовый B2",
      "Mesleki Dil Kursu – Temel Kurs B2",
      "Stručni jezički kurs – osnovni B2",
      "دورة اللغة المهنية – الأساسية B2",
    ),
    subtitle: L(
      "Deutsch für den Beruf, Niveau B2",
      "German for work, level B2",
      "Німецька для роботи, B2",
      "Немецкий для работы, B2",
      "Meslek için Almanca, B2",
      "Nemački za posao, B2",
      "الألمانية للعمل، B2",
    ),
    level: "B2",
    scope: "400–500 UE",
    place: L(
      "Mülheim an der Ruhr",
      "Mülheim an der Ruhr",
      "Мюльгайм-ан-дер-Рур",
      "Мюльхайм-ан-дер-Рур",
      "Mülheim an der Ruhr",
      "Mülheim an der Ruhr",
      "مولهايم آن دير رور",
    ),
    suitable: L(
      "Personen, die B2 für Arbeit oder Ausbildung benötigen",
      "People who need B2 German for work or vocational training",
      "Ті, кому B2 потрібен для роботи чи навчання",
      "Те, кому B2 нужен для работы или обучения",
      "İş veya mesleki eğitim için B2 gerekenler",
      "Osobe kojima je B2 potreban za posao ili obuku",
      "من يحتاجون B2 للعمل أو التدريب المهني",
    ),
    available: true,
  },
  {
    id: "mh-c1-base",
    category: "b2",
    title: L(
      "Berufssprachkurs – Basiskurs C1",
      "Vocational Language Course – Basic Course C1",
      "Професійний мовний курс — базовий C1",
      "Профессиональный языковой курс — базовый C1",
      "Mesleki Dil Kursu – Temel Kurs C1",
      "Stručni jezički kurs – osnovni C1",
      "دورة اللغة المهنية – الأساسية C1",
    ),
    subtitle: L(
      "Deutsch für den Beruf, Niveau C1",
      "German for work, level C1",
      "Німецька для роботи, C1",
      "Немецкий для работы, C1",
      "Meslek için Almanca, C1",
      "Nemački za posao, C1",
      "الألمانية للعمل، C1",
    ),
    level: "C1",
    scope: "400 UE",
    place: L(
      "Mülheim an der Ruhr",
      "Mülheim an der Ruhr",
      "Мюльгайм-ан-дер-Рур",
      "Мюльхайм-ан-дер-Рур",
      "Mülheim an der Ruhr",
      "Mülheim an der Ruhr",
      "مولهايم آن دير رور",
    ),
    suitable: L(
      "Berufe mit C1-Anforderung, ausgehend von B2",
      "Professions requiring C1 German, starting from B2",
      "Професії з вимогою C1, починаючи з B2",
      "Профессии с требованием C1, начиная с B2",
      "B2’den başlayarak C1 gerektiren meslekler",
      "Profesije koje zahtevaju C1, počevši od B2",
      "المهن التي تتطلب C1 بدءًا من B2",
    ),
    available: false,
  },
  {
    id: "mh-alpha",
    category: "alpha",
    title: L(
      "Alphabetisierungskurs – Wiederholer (A2–B1)",
      "Literacy Course – Repeaters (A2–B1)",
      "Курс грамотності — повторний (A2–B1)",
      "Курс грамотности — повторный (A2–B1)",
      "Okuma Yazma Kursu – Tekrar (A2–B1)",
      "Kurs opismenjavanja – ponavljači (A2–B1)",
      "دورة محو الأمية – إعادة (A2–B1)",
    ),
    subtitle: L(
      "Lesen und Schreiben vertiefen",
      "Deepen reading and writing skills",
      "Поглиблення читання й письма",
      "Углубление навыков чтения и письма",
      "Okuma ve yazmayı geliştirme",
      "Unapređenje čitanja i pisanja",
      "تعميق مهارات القراءة والكتابة",
    ),
    level: "A2–B1",
    scope: "300 UE",
    place: L(
      "Mülheim an der Ruhr",
      "Mülheim an der Ruhr",
      "Мюльгайм-ан-дер-Рур",
      "Мюльхайм-ан-дер-Рур",
      "Mülheim an der Ruhr",
      "Mülheim an der Ruhr",
      "مولهايم آن دير رور",
    ),
    suitable: L(
      "Wiederholende oder fortsetzende Teilnehmende eines Alphabetisierungskurses",
      "Participants repeating or continuing a literacy course",
      "Учасники, які повторюють або продовжують курс грамотності",
      "Участники, повторяющие или продолжающие курс грамотности",
      "Okuma yazma kursunu tekrarlayan veya sürdürenler",
      "Polaznici koji ponavljaju ili nastavljaju kurs opismenjavanja",
      "المشاركون الذين يعيدون أو يواصلون دورة محو الأمية",
    ),
    available: true,
  },
];

function matchesOberhausen(course: Course, filter: Filter) {
  if (filter === "all") return true;
  if (filter === "integration") return course.category === "Integrationskurs";
  if (filter === "alpha") return course.category === "Alphabetisierung";
  if (filter === "b2") return course.category.includes("B2");
  if (filter === "morning") return course.schedule.includes("Vormittag");
  if (filter === "afternoon") return course.schedule.includes("Nachmittag");
  if (filter === "evening") return course.schedule.includes("Abend");
  return course.format === "Online";
}
function matchesMulheim(course: MCourse, filter: Filter) {
  if (filter === "all") return true;
  if (filter === "online") return !!course.online;
  if (["morning", "afternoon", "evening"].includes(filter)) return false;
  return course.category === filter;
}

function OberhausenCard({ course, t }: { course: Course; t: typeof ui.de }) {
  const title = `${course.courseTitle} ${course.courseNumber}`;
  return (
    <article className="course-card">
      <div className="card-top">
        <p>{course.category}</p>
        <span className={course.format === "Online" ? "online" : ""}>
          {course.format}
        </span>
      </div>
      <h3>{title}</h3>
      <dl>
        <div>
          <dt>{t.location}</dt>
          <dd>{course.format === "Online" ? t.online : course.location}</dd>
        </div>
        <div>
          <dt>{t.start}</dt>
          <dd>{course.startDate}</dd>
        </div>
        <div>
          <dt>{t.end}</dt>
          <dd>{course.endDate || "—"}</dd>
        </div>
        <div>
          <dt>{t.days}</dt>
          <dd>{course.days.replace("Montag bis Freitag", "Mo–Fr")}</dd>
        </div>
        <div>
          <dt>{t.time}</dt>
          <dd>{course.time.replace(" Uhr", "")}</dd>
        </div>
        <div>
          <dt>{t.teacher}</dt>
          <dd>{course.teacher}</dd>
        </div>
        <div>
          <dt>{t.room}</dt>
          <dd>{course.format === "Online" ? t.online : course.room}</dd>
        </div>
      </dl>
      <a
        className="card-cta"
        href={`mailto:info@sfs-schulung.de?subject=${encodeURIComponent(`Anmeldung: ${title}`)}`}
      >
        {t.register}
        <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}
function MulheimCard({
  course,
  lang,
  t,
}: {
  course: MCourse;
  lang: Lang;
  t: typeof ui.de;
}) {
  return (
    <article className="course-card general-card">
      <div className="card-top">
        <p>
          {course.level === "A1–B1" || course.level === "LiD"
            ? t.integration
            : course.category === "alpha"
              ? t.alpha
              : t.b2}
        </p>
        <span className={course.available ? "available" : "request"}>
          {course.available ? available[lang] : request[lang]}
        </span>
      </div>
      <h3>{course.title[lang]}</h3>
      <p className="course-subtitle">{course.subtitle[lang]}</p>
      <dl>
        <div>
          <dt>{t.level}</dt>
          <dd>{course.level}</dd>
        </div>
        <div>
          <dt>{t.scope}</dt>
          <dd>{course.scope}</dd>
        </div>
        <div>
          <dt>{t.location}</dt>
          <dd>{course.place[lang]}</dd>
        </div>
        <div className="wide-meta">
          <dt>{t.suitable}</dt>
          <dd>{course.suitable[lang]}</dd>
        </div>
        <div className="wide-meta">
          <dt>{t.status}</dt>
          <dd>{course.available ? available[lang] : request[lang]}</dd>
        </div>
      </dl>
      <a
        className="card-cta"
        href={`mailto:info@sfs-schulung.de?subject=${encodeURIComponent(`${course.available ? t.register : t.request}: ${course.title[lang]}`)}`}
      >
        {course.available ? t.register : t.request}
        <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>("de");
  const [location, setLocation] = useState<"Oberhausen" | "Mülheim">(
    "Oberhausen",
  );
  const [filter, setFilter] = useState<Filter>("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const t = ui[lang];
  const obVisible = useMemo(
    () =>
      courses.filter(
        (c) => c.location === "Oberhausen" && matchesOberhausen(c, filter),
      ),
    [filter],
  );
  const mhVisible = useMemo(
    () => mulheimCourses.filter((c) => matchesMulheim(c, filter)),
    [filter],
  );
  const count = location === "Oberhausen" ? obVisible.length : mhVisible.length;
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    addEventListener("keydown", esc);
    return () => {
      document.body.classList.remove("menu-open");
      removeEventListener("keydown", esc);
    };
  }, [menuOpen]);
  const filterItems: [Filter, string][] = [
    ["all", t.all],
    ["integration", t.integration],
    ["alpha", t.alpha],
    ["b2", t.b2],
    ["morning", t.morning],
    ["afternoon", t.afternoon],
    ["evening", t.evening],
    ["online", t.online],
  ];
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="SFS Startseite">
          <img
            src="/sfs-logo.png"
            alt="SFS Schulungsgesellschaft"
            className="site-logo"
            width="646"
            height="160"
          />
        </a>
        <nav aria-label="Hauptnavigation">
          <a href="#kurse">{t.courses}</a>
          <a href="#standorte">{t.locations}</a>
          <a href="#kontakt">{t.contact}</a>
        </nav>
        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
          aria-controls="mobile-menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div
          id="mobile-menu"
          className={`mobile-menu ${menuOpen ? "open" : ""}`}
          aria-hidden={!menuOpen}
        >
          <nav>
            <a href="#kurse" onClick={() => setMenuOpen(false)}>
              {t.courses}
            </a>
            <a href="#standorte" onClick={() => setMenuOpen(false)}>
              {t.locations}
            </a>
            <a href="#kontakt" onClick={() => setMenuOpen(false)}>
              {t.contact}
            </a>
          </nav>
        </div>
      </header>
      <main id="top">
        <section className="language-section" aria-labelledby="language-title">
          <div className="wrap">
            <h2 id="language-title">{t.selectLanguage}</h2>
            <div className="language-buttons">
              {languages.map((language) => (
                <button
                  key={language.code}
                  type="button"
                  lang={language.code}
                  dir={language.code === "ar" ? "rtl" : "ltr"}
                  className={lang === language.code ? "active" : ""}
                  aria-pressed={lang === language.code}
                  aria-label={`${language.name} – ${t.selectLanguage}`}
                  onClick={() => setLang(language.code)}
                >
                  <span aria-hidden="true">{language.flag}</span>
                  <span>{language.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
        <section id="standorte" className="location-sticky first-content">
          <div
            className="location-switch wrap"
            role="group"
            aria-label={t.location}
          >
            {(["Oberhausen", "Mülheim"] as const).map((place) => (
              <button
                key={place}
                onClick={() => setLocation(place)}
                className={location === place ? "active" : ""}
                aria-pressed={location === place}
              >
                <span aria-hidden="true">⌖</span>
                {place}
              </button>
            ))}
          </div>
        </section>
        <section id="kurse" className="courses wrap">
          <div className="section-heading">
            <div>
              <p className="section-number">01</p>
              <h1>
                {t.courses} in {location}
              </h1>
            </div>
            <p>
              {count} {count === 1 ? t.course : t.plural}
            </p>
          </div>
          <div className="filter-scroll" aria-label={t.courses}>
            {filterItems.map(([value, label]) => (
              <button
                key={value}
                className={filter === value ? "active" : ""}
                onClick={() => setFilter(value)}
                aria-pressed={filter === value}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {count} {t.plural}
          </p>
          {count > 0 ? (
            <div className="course-grid">
              {location === "Oberhausen"
                ? obVisible.map((c) => (
                    <OberhausenCard key={c.id} course={c} t={t} />
                  ))
                : mhVisible.map((c) => (
                    <MulheimCard key={c.id} course={c} lang={lang} t={t} />
                  ))}
            </div>
          ) : (
            <div className="empty">
              <h2>{filter === "all" ? t.noCourses : t.noMatch}</h2>
              <p>{t.noMatchText}</p>
              <button
                className="button primary"
                onClick={() => setFilter("all")}
              >
                {t.reset}
              </button>
            </div>
          )}
        </section>
        <section id="kontakt" className="contact">
          <div className="wrap contact-inner">
            <div>
              <p className="section-number">02</p>
              <h2>{t.help}</h2>
            </div>
            <div className="contact-details">
              <p>{t.helpText}</p>
              <a href="tel:+492086206560">0208 620 65 60</a>
              <a href="mailto:info@sfs-schulung.de">info@sfs-schulung.de</a>
              <p>
                Mülheimer Straße 6<br />
                46049 Oberhausen
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer wrap">
        <div className="brand footer-brand">
          <img
            src="/sfs-logo.png"
            alt="SFS Schulungsgesellschaft"
            className="site-logo"
            width="646"
            height="160"
          />
        </div>
        <p>© 2026 SFS Schulungsgesellschaft mbH</p>
        <div>
          <a href="#">Impressum</a>
          <a href="#">Datenschutz</a>
        </div>
      </footer>
    </>
  );
}
