import type {
  CourseCategoryKey,
  CourseDaysKey,
  CourseFormatKey,
  CourseStatusKey,
  CourseTitleKey,
} from "./courses";

export type Lang = "de" | "en" | "uk" | "ru" | "tr" | "sr" | "ar";

export interface CourseTranslation {
  categories: Record<CourseCategoryKey, string>;
  formats: Record<CourseFormatKey, string>;
  titles: Record<CourseTitleKey, string>;
  days: Record<CourseDaysKey, string>;
  statuses: Record<CourseStatusKey, string>;
  room: string;
  virtualRoom: string;
  teachingUnits: string;
  openEndDate: string;
  registrationSubject: string;
}

export const courseTranslations: Record<Lang, CourseTranslation> = {
  de: {
    categories: {
      integration: "Integrationskurs",
      literacy: "Alphabetisierung",
      vocationalB1: "Berufssprachkurs B1",
      vocationalB2: "Berufssprachkurs B2",
    },
    formats: {
      inPerson: "Präsenz",
      online: "Online",
      hybrid: "Hybrid",
    },
    titles: {
      repeatAlpha: "Alpha-Wiederholerkurs",
      alpha: "Alpha",
      obB2Course: "OB B2-Kurs",
      integrationCourse: "Integrationskurs",
      mhB2Course: "MH B2-Kurs",
      generalIntegrationCourse: "Allgemeiner Integrationskurs",
      mhB2RepeatCourse: "MH B2-Wiederholerkurs",
      glkIntegrationCourse: "GLK-Integrationskurs",
      waAlpha: "WA-Alpha",
      mhB1Course: "MH B1-Kurs",
    },
    days: {
      weekdays: "Mo–Fr",
      monTueThuFri: "Mo+Di, Do+Fr (4 Tage)",
      weekdaysFiveDays: "Mo–Fr (5 Tage)",
      monToWed: "Mo–Mi (3 Tage)",
    },
    statuses: {
      available: "Verfügbar",
      ongoing: "Laufend",
      onRequest: "Auf Anfrage",
    },
    room: "Raum",
    virtualRoom: "Virtuell",
    teachingUnits: "UE",
    openEndDate: "Noch offen",
    registrationSubject: "Anmeldung",
  },
  en: {
    categories: {
      integration: "Integration course",
      literacy: "Literacy",
      vocationalB1: "Vocational language course B1",
      vocationalB2: "Vocational language course B2",
    },
    formats: {
      inPerson: "In person",
      online: "Online",
      hybrid: "Hybrid",
    },
    titles: {
      repeatAlpha: "Literacy Refresher Course",
      alpha: "Literacy Course",
      obB2Course: "OB B2 Course",
      integrationCourse: "Integration Course",
      mhB2Course: "MH B2 Course",
      generalIntegrationCourse: "General Integration Course",
      mhB2RepeatCourse: "MH B2 Refresher Course",
      glkIntegrationCourse: "GLK Integration Course",
      waAlpha: "WA Literacy Course",
      mhB1Course: "MH B1 Course",
    },
    days: {
      weekdays: "Mon–Fri",
      monTueThuFri: "Mon+Tue, Thu+Fri (4 days)",
      weekdaysFiveDays: "Mon–Fri (5 days)",
      monToWed: "Mon–Wed (3 days)",
    },
    statuses: {
      available: "Available",
      ongoing: "Ongoing",
      onRequest: "On request",
    },
    room: "Room",
    virtualRoom: "Virtual",
    teachingUnits: "teaching units",
    openEndDate: "To be confirmed",
    registrationSubject: "Registration",
  },
  uk: {
    categories: {
      integration: "Інтеграційний курс",
      literacy: "Курс грамотності",
      vocationalB1: "Професійний мовний курс B1",
      vocationalB2: "Професійний мовний курс B2",
    },
    formats: {
      inPerson: "Очно",
      online: "Онлайн",
      hybrid: "Гібридний формат",
    },
    titles: {
      repeatAlpha: "Повторний курс грамотності",
      alpha: "Курс грамотності",
      obB2Course: "Курс OB B2",
      integrationCourse: "Інтеграційний курс",
      mhB2Course: "Курс MH B2",
      generalIntegrationCourse: "Загальний інтеграційний курс",
      mhB2RepeatCourse: "Повторний курс MH B2",
      glkIntegrationCourse: "Інтеграційний курс GLK",
      waAlpha: "Курс грамотності WA",
      mhB1Course: "Курс MH B1",
    },
    days: {
      weekdays: "Пн–Пт",
      monTueThuFri: "Пн+Вт, Чт+Пт (4 дні)",
      weekdaysFiveDays: "Пн–Пт (5 днів)",
      monToWed: "Пн–Ср (3 дні)",
    },
    statuses: {
      available: "Є місця",
      ongoing: "Триває",
      onRequest: "За запитом",
    },
    room: "Аудиторія",
    virtualRoom: "Віртуально",
    teachingUnits: "навч. од.",
    openEndDate: "Ще не визначено",
    registrationSubject: "Реєстрація",
  },
  ru: {
    categories: {
      integration: "Интеграционный курс",
      literacy: "Курс грамотности",
      vocationalB1: "Профессиональный языковой курс B1",
      vocationalB2: "Профессиональный языковой курс B2",
    },
    formats: {
      inPerson: "Очно",
      online: "Онлайн",
      hybrid: "Гибридный формат",
    },
    titles: {
      repeatAlpha: "Повторный курс грамотности",
      alpha: "Курс грамотности",
      obB2Course: "Курс OB B2",
      integrationCourse: "Интеграционный курс",
      mhB2Course: "Курс MH B2",
      generalIntegrationCourse: "Общий интеграционный курс",
      mhB2RepeatCourse: "Повторный курс MH B2",
      glkIntegrationCourse: "Интеграционный курс GLK",
      waAlpha: "Курс грамотности WA",
      mhB1Course: "Курс MH B1",
    },
    days: {
      weekdays: "Пн–Пт",
      monTueThuFri: "Пн+Вт, Чт+Пт (4 дня)",
      weekdaysFiveDays: "Пн–Пт (5 дней)",
      monToWed: "Пн–Ср (3 дня)",
    },
    statuses: {
      available: "Есть места",
      ongoing: "Идёт",
      onRequest: "По запросу",
    },
    room: "Аудитория",
    virtualRoom: "Виртуально",
    teachingUnits: "уч. ед.",
    openEndDate: "Пока не определено",
    registrationSubject: "Регистрация",
  },
  tr: {
    categories: {
      integration: "Entegrasyon kursu",
      literacy: "Okuma yazma kursu",
      vocationalB1: "Mesleki dil kursu B1",
      vocationalB2: "Mesleki dil kursu B2",
    },
    formats: {
      inPerson: "Yüz yüze",
      online: "Çevrimiçi",
      hybrid: "Hibrit",
    },
    titles: {
      repeatAlpha: "Okuma Yazma Tekrar Kursu",
      alpha: "Okuma Yazma Kursu",
      obB2Course: "OB B2 Kursu",
      integrationCourse: "Entegrasyon Kursu",
      mhB2Course: "MH B2 Kursu",
      generalIntegrationCourse: "Genel Entegrasyon Kursu",
      mhB2RepeatCourse: "MH B2 Tekrar Kursu",
      glkIntegrationCourse: "GLK Entegrasyon Kursu",
      waAlpha: "WA Okuma Yazma Kursu",
      mhB1Course: "MH B1 Kursu",
    },
    days: {
      weekdays: "Pzt–Cum",
      monTueThuFri: "Pzt+Sal, Per+Cum (4 gün)",
      weekdaysFiveDays: "Pzt–Cum (5 gün)",
      monToWed: "Pzt–Çar (3 gün)",
    },
    statuses: {
      available: "Müsait",
      ongoing: "Devam ediyor",
      onRequest: "Talep üzerine",
    },
    room: "Sınıf",
    virtualRoom: "Sanal",
    teachingUnits: "ders birimi",
    openEndDate: "Henüz belirlenmedi",
    registrationSubject: "Kayıt",
  },
  sr: {
    categories: {
      integration: "Integracioni kurs",
      literacy: "Kurs opismenjavanja",
      vocationalB1: "Stručni jezički kurs B1",
      vocationalB2: "Stručni jezički kurs B2",
    },
    formats: {
      inPerson: "Uživo",
      online: "Onlajn",
      hybrid: "Hibridno",
    },
    titles: {
      repeatAlpha: "Ponovljeni kurs opismenjavanja",
      alpha: "Kurs opismenjavanja",
      obB2Course: "OB B2 kurs",
      integrationCourse: "Integracioni kurs",
      mhB2Course: "MH B2 kurs",
      generalIntegrationCourse: "Opšti integracioni kurs",
      mhB2RepeatCourse: "MH B2 ponovljeni kurs",
      glkIntegrationCourse: "GLK integracioni kurs",
      waAlpha: "WA kurs opismenjavanja",
      mhB1Course: "MH B1 kurs",
    },
    days: {
      weekdays: "Pon–Pet",
      monTueThuFri: "Pon+Uto, Čet+Pet (4 dana)",
      weekdaysFiveDays: "Pon–Pet (5 dana)",
      monToWed: "Pon–Sre (3 dana)",
    },
    statuses: {
      available: "Dostupno",
      ongoing: "U toku",
      onRequest: "Na upit",
    },
    room: "Učionica",
    virtualRoom: "Virtuelno",
    teachingUnits: "nastavnih jedinica",
    openEndDate: "Još nije određeno",
    registrationSubject: "Prijava",
  },
  ar: {
    categories: {
      integration: "دورة الاندماج",
      literacy: "دورة محو الأمية",
      vocationalB1: "دورة اللغة المهنية B1",
      vocationalB2: "دورة اللغة المهنية B2",
    },
    formats: {
      inPerson: "حضوري",
      online: "عبر الإنترنت",
      hybrid: "هجين",
    },
    titles: {
      repeatAlpha: "دورة محو الأمية التكرارية",
      alpha: "دورة محو الأمية",
      obB2Course: "دورة OB B2",
      integrationCourse: "دورة الاندماج",
      mhB2Course: "دورة MH B2",
      generalIntegrationCourse: "دورة الاندماج العامة",
      mhB2RepeatCourse: "دورة MH B2 التكرارية",
      glkIntegrationCourse: "دورة الاندماج GLK",
      waAlpha: "دورة محو الأمية WA",
      mhB1Course: "دورة MH B1",
    },
    days: {
      weekdays: "الاثنين–الجمعة",
      monTueThuFri: "الاثنين+الثلاثاء، الخميس+الجمعة (4 أيام)",
      weekdaysFiveDays: "الاثنين–الجمعة (5 أيام)",
      monToWed: "الاثنين–الأربعاء (3 أيام)",
    },
    statuses: {
      available: "متاح",
      ongoing: "جارٍ",
      onRequest: "عند الطلب",
    },
    room: "القاعة",
    virtualRoom: "افتراضي",
    teachingUnits: "وحدة تعليمية",
    openEndDate: "لم يُحدد بعد",
    registrationSubject: "التسجيل",
  },
};
