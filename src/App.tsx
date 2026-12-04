import { useEffect, useMemo, useRef, useState } from "react";
import {
  courseTranslations,
  type CourseTranslation,
  type Lang,
} from "./data/courseTranslations";
import { courses, type Course, type CourseScope } from "./data/courses";
import "./App.css";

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

function matchesFilter(course: Course, filter: Filter) {
  if (filter === "all") return true;
  if (filter === "integration") return course.category === "integration";
  if (filter === "alpha") return course.category === "literacy";
  if (filter === "b2") {
    return (
      course.category === "vocationalB1" ||
      course.category === "vocationalB2"
    );
  }
  if (filter === "morning") return course.timeCategory === "morning";
  if (filter === "afternoon") return course.timeCategory === "afternoon";
  if (filter === "evening") return course.timeCategory === "evening";
  return course.format !== "inPerson";
}

function formatScope(
  scope: CourseScope,
  courseText: CourseTranslation,
): string {
  const label =
    scope.kind === "deufo" ? "DeuFö" : courseText.formats[scope.kind];
  return `${label} – ${scope.units} ${courseText.teachingUnits}`;
}

function formatRoom(
  course: Course,
  courseText: CourseTranslation,
): string {
  if (course.format === "online" || course.room === "virtual") {
    return courseText.virtualRoom;
  }
  return `${courseText.room} ${course.room}`;
}

function CourseCard({
  course,
  t,
  courseText,
}: {
  course: Course;
  t: typeof ui.de;
  courseText: CourseTranslation;
}) {
  const title = `${courseText.titles[course.titleKey]} ${course.courseNumber}`;
  return (
    <article className="course-card">
      <div className="card-top">
        <p>{courseText.categories[course.category]}</p>
        <span className={course.format !== "inPerson" ? "online" : ""}>
          {courseText.formats[course.format]}
        </span>
      </div>
      <h3>{title}</h3>
      <dl>
        <div className="meta-location">
          <dt>{t.location}</dt>
          <dd>
            {course.format === "online"
              ? courseText.formats.online
              : course.location}
          </dd>
        </div>
        {course.scope && (
          <div className="meta-scope">
            <dt>{t.scope}</dt>
            <dd>{formatScope(course.scope, courseText)}</dd>
          </div>
        )}
        <div className="meta-start">
          <dt>{t.start}</dt>
          <dd>{course.startDate}</dd>
        </div>
        <div className="meta-end">
          <dt>{t.end}</dt>
          <dd>{course.endDate ?? courseText.openEndDate}</dd>
        </div>
        <div className="meta-days">
          <dt>{t.days}</dt>
          <dd>{courseText.days[course.daysKey]}</dd>
        </div>
        <div className="meta-time">
          <dt>{t.time}</dt>
          <dd>{course.time.replace(" Uhr", "")}</dd>
        </div>
        <div className="meta-room">
          <dt>{t.room}</dt>
          <dd>{formatRoom(course, courseText)}</dd>
        </div>
        {course.status ? (
          <div className="meta-status">
            <dt>{t.status}</dt>
            <dd>{courseText.statuses[course.status]}</dd>
          </div>
        ) : null}
      </dl>
      <a
        className="card-cta"
        href={`mailto:${CONTACTS[course.location].email}?subject=${encodeURIComponent(`${courseText.registrationSubject}: ${title}`)}`}
      >
        {t.register}
        <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}

const CONTACTS = {
  Oberhausen: {
    phones: ["0208 620 65 60"],
    email: "info@sfs-schulung.de",
    street: "Mülheimer Straße 6",
    city: "46049 Oberhausen",
  },
  Mülheim: {
    phones: ["0208 3864236", "0208 3864237"],
    email: "mh@sfs.nrw",
    street: "Leineweberstraße 21-25",
    city: "45468 Mülheim an der Ruhr",
  },
};

export default function App() {
  const [lang, setLang] = useState<Lang>("de");
  const [location, setLocation] = useState<"Oberhausen" | "Mülheim">(
    "Oberhausen",
  );
  const [filter, setFilter] = useState<Filter>("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const t = ui[lang];
  const courseText = courseTranslations[lang];
  const visible = useMemo(
    () =>
      courses.filter(
        (c) => c.location === location && matchesFilter(c, filter),
      ),
    [location, filter],
  );
  const count = visible.length;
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
            <div className="course-grid" key={lang}>
              {visible.map((c) => (
                <CourseCard
                  key={`${lang}-${c.id}`}
                  course={c}
                  t={t}
                  courseText={courseText}
                />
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
              {CONTACTS[location].phones.map((phone) => (
                <a key={phone} href={`tel:+49${phone.replace(/\D/g, "").slice(1)}`}>
                  {phone}
                </a>
              ))}
              <a href={`mailto:${CONTACTS[location].email}`}>
                {CONTACTS[location].email}
              </a>
              <p>
                {CONTACTS[location].street}<br />
                {CONTACTS[location].city}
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
