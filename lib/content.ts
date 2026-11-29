export type Locale = "ar" | "en";

export const eventTypeValues = ["birthday", "school", "private"] as const;

export type EventType = (typeof eventTypeValues)[number];

export type Dictionary = {
  meta: { title: string; description: string };
  skip: string;
  brand: string;
  brandMark: string;
  nav: {
    home: string;
    gallery: string;
    how: string;
    contact: string;
    book: string;
    menu: string;
    close: string;
    language: string;
  };
  hero: {
    badge: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    book: string;
    demo: string;
    scroll: string;
  };
  gallery: { title: string; subtitle: string; city: string };
  places: Record<string, string>;
  how: {
    title: string;
    subtitle: string;
    cta: string;
    steps: { title: string; body: string }[];
  };
  booking: {
    eyebrow: string;
    title: string;
    intro: string;
    personal: string;
    details: string;
    name: string;
    email: string;
    phone: string;
    eventType: string;
    eventTypePlaceholder: string;
    date: string;
    time: string;
    location: string;
    message: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    locationPlaceholder: string;
    messagePlaceholder: string;
    eventTypes: Record<EventType, string>;
    submit: string;
    sending: string;
    secure: string;
    preferDirect: string;
    pending: string;
    whatsapp: string;
    successTitle: string;
    successBody: string;
    another: string;
    errors: {
      name: string;
      email: string;
      phone: string;
      eventType: string;
      date: string;
      time: string;
      location: string;
      generic: string;
    };
  };
  cta: {
    badge: string;
    titleLead: string;
    titleAccent: string;
    body: string;
    call: string;
    whatsapp: string;
    features: string[];
    shield: string;
  };
  footer: {
    blurb: string;
    links: string;
    contact: string;
    serviceArea: string;
    rights: string;
    origin: string;
    credits: string;
    pending: string;
  };
  notFound: { title: string; body: string; home: string };
};

const en: Dictionary = {
  meta: {
    title: "Syria Transformers | Live Entertainment",
    description:
      "Live character entertainment for birthdays, school events, and private events across Syria.",
  },
  skip: "Skip to main content",
  brand: "Syria Transformers",
  brandMark: "SYRIA TRANSFORMERS LOGO",
  nav: {
    home: "Home",
    gallery: "Gallery",
    how: "How It Works",
    contact: "Contact",
    book: "Book Now",
    menu: "Open menu",
    close: "Close menu",
    language: "Language",
  },
  hero: {
    badge: "Based in Syria",
    titleLead: "HEROES",
    titleAccent: "COME TO LIFE!",
    subtitle:
      "Live character entertainment for birthdays, school events, and private events across Syria.",
    book: "Book Your Event",
    demo: "Watch Demo",
    scroll: "Scroll to gallery",
  },
  gallery: {
    title: "Gallery",
    subtitle: "Glimpses of our experiences",
    city: "Damascus",
  },
  places: {
    umayyad: "Umayyad Mosque",
    oldcity: "Old Damascus",
    souq: "Al-Hamidiyah Souq",
    azem: "Azem Palace",
    citadel: "Damascus Citadel",
    babtouma: "Bab Touma",
    straight: "Straight Street",
    qasioun: "Mount Qasioun",
  },
  how: {
    title: "How It Works",
    subtitle: "Book your Heroes experience in 3 simple steps",
    cta: "Start Planning Your Event",
    steps: [
      {
        title: "Choose Date & Event",
        body: "Select your preferred date and tell us about your celebration",
      },
      {
        title: "Confirm Details",
        body: "Review and finalize your booking with our team",
      },
      {
        title: "Celebrate!",
        body: "Enjoy an unforgettable experience with live Heroes",
      },
    ],
  },
  booking: {
    eyebrow: "Book Your Heroes Experience",
    title: "Request a Booking",
    intro:
      "Fill out the form below and our team will contact you within 24 hours to make your event unforgettable!",
    personal: "Personal Information",
    details: "Event Details",
    name: "Full Name",
    email: "Email Address",
    phone: "Phone Number",
    eventType: "Event Type",
    eventTypePlaceholder: "Select event type",
    date: "Event Date",
    time: "Event Time",
    location: "Event Location",
    message: "Additional Details",
    namePlaceholder: "Enter your full name",
    emailPlaceholder: "your.email@example.com",
    phonePlaceholder: "Phone number",
    locationPlaceholder: "e.g., Damascus or venue name",
    messagePlaceholder:
      "Tell us more about your event: special requests, theme preferences, entertainment duration, or any questions you have...",
    eventTypes: {
      birthday: "Birthday",
      school: "School Event",
      private: "Private Event",
    },
    submit: "Send Booking Request",
    sending: "Sending...",
    secure:
      "Your information is secure and will only be used to respond to your booking request. We'll respond promptly to your inquiry.",
    preferDirect: "Prefer to contact us directly?",
    pending: "To be confirmed",
    whatsapp: "WhatsApp Us",
    successTitle: "Request received",
    successBody:
      "Thank you. Your booking request has been received. Our team will contact you within 24 hours.",
    another: "Send another request",
    errors: {
      name: "Please enter your full name.",
      email: "Please enter a valid email address.",
      phone: "Please enter a phone number.",
      eventType: "Please select an event type.",
      date: "Please choose a future event date.",
      time: "Please choose an event time.",
      location: "Please enter the event location.",
      generic: "We could not send your request. Please try again.",
    },
  },
  cta: {
    badge: "Limited Slots Available",
    titleLead: "Ready to Change",
    titleAccent: "Your Next Event?",
    body: "Book now and give your children an unforgettable experience with Syria's live character entertainment",
    call: "Call Us Now",
    whatsapp: "WhatsApp Us",
    features: ["Flexible Scheduling", "Professional Service", "Instant Response"],
    shield: "Professional entertainment for your special occasions",
  },
  footer: {
    blurb:
      "Syria's live character entertainment company, bringing joy and excitement to children's celebrations.",
    links: "Quick Links",
    contact: "Contact Us",
    serviceArea: "Service Area: Syria",
    rights: "All rights reserved.",
    origin: "Damascus · Syria",
    credits: "Damascus photographs",
    pending: "To be confirmed",
  },
  notFound: {
    title: "Page not found",
    body: "This page is not part of the Syria Transformers site.",
    home: "Back to home",
  },
};

const ar: Dictionary = {
  meta: {
    title: "سوريا ترانسفورمرز | ترفيه حي",
    description:
      "ترفيه بالشخصيات الحية لأعياد الميلاد، والفعاليات المدرسية، والفعاليات الخاصة في أنحاء سوريا.",
  },
  skip: "تخطي إلى المحتوى",
  brand: "سوريا ترانسفورمرز",
  brandMark: "SYRIA TRANSFORMERS LOGO",
  nav: {
    home: "الرئيسية",
    gallery: "المعرض",
    how: "كيف يعمل",
    contact: "تواصل",
    book: "احجز الآن",
    menu: "فتح القائمة",
    close: "إغلاق القائمة",
    language: "اللغة",
  },
  hero: {
    badge: "مقرّنا سوريا",
    titleLead: "الأبطال",
    titleAccent: "ينبضون بالحياة!",
    subtitle:
      "ترفيه بالشخصيات الحية لأعياد الميلاد، والفعاليات المدرسية، والفعاليات الخاصة في أنحاء سوريا.",
    book: "احجزوا فعاليتكم",
    demo: "شاهدوا العرض",
    scroll: "الانتقال إلى المعرض",
  },
  gallery: {
    title: "المعرض",
    subtitle: "لمحات من تجاربنا",
    city: "دمشق",
  },
  places: {
    umayyad: "الجامع الأموي",
    oldcity: "دمشق القديمة",
    souq: "سوق الحميدية",
    azem: "قصر العظم",
    citadel: "قلعة دمشق",
    babtouma: "باب توما",
    straight: "الشارع المستقيم",
    qasioun: "جبل قاسيون",
  },
  how: {
    title: "كيف يعمل",
    subtitle: "احجزوا تجربة الأبطال في ثلاث خطوات بسيطة",
    cta: "ابدأوا التخطيط لفعاليتكم",
    steps: [
      {
        title: "اختاروا التاريخ والفعالية",
        body: "حدّدوا التاريخ المناسب وأخبرونا عن احتفالكم",
      },
      {
        title: "أكّدوا التفاصيل",
        body: "راجعوا الحجز وأكّدوه مع فريقنا",
      },
      {
        title: "احتفلوا!",
        body: "استمتعوا بتجربة لا تُنسى مع الأبطال الأحياء",
      },
    ],
  },
  booking: {
    eyebrow: "احجزوا تجربة الأبطال",
    title: "اطلبوا حجزاً",
    intro:
      "املأوا النموذج أدناه وسيتواصل فريقنا معكم خلال 24 ساعة لنجعل فعاليتكم لا تُنسى!",
    personal: "المعلومات الشخصية",
    details: "تفاصيل الفعالية",
    name: "الاسم الكامل",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    eventType: "نوع الفعالية",
    eventTypePlaceholder: "اختاروا نوع الفعالية",
    date: "تاريخ الفعالية",
    time: "وقت الفعالية",
    location: "موقع الفعالية",
    message: "تفاصيل إضافية",
    namePlaceholder: "اكتبوا الاسم الكامل",
    emailPlaceholder: "name@example.com",
    phonePlaceholder: "رقم الهاتف",
    locationPlaceholder: "مثال: دمشق أو اسم المكان",
    messagePlaceholder:
      "أخبرونا المزيد عن فعاليتكم: طلبات خاصة، تفضيلات العرض، مدة الترفيه، أو أي سؤال لديكم...",
    eventTypes: {
      birthday: "عيد ميلاد",
      school: "فعالية مدرسية",
      private: "فعالية خاصة",
    },
    submit: "أرسلوا طلب الحجز",
    sending: "جارٍ الإرسال...",
    secure:
      "معلوماتكم آمنة ولن تُستخدم إلا للرد على طلب الحجز. سنرد على استفساركم في أقرب وقت.",
    preferDirect: "تفضلون التواصل مباشرة؟",
    pending: "سيُضاف لاحقاً",
    whatsapp: "راسلونا على واتساب",
    successTitle: "وصل طلبكم",
    successBody: "شكراً لكم. استلمنا طلب الحجز، وسيتواصل فريقنا معكم خلال 24 ساعة.",
    another: "إرسال طلب آخر",
    errors: {
      name: "يرجى كتابة الاسم الكامل.",
      email: "يرجى إدخال بريد إلكتروني صالح.",
      phone: "يرجى إدخال رقم الهاتف.",
      eventType: "يرجى اختيار نوع الفعالية.",
      date: "يرجى اختيار تاريخ قادم للفعالية.",
      time: "يرجى اختيار وقت الفعالية.",
      location: "يرجى كتابة موقع الفعالية.",
      generic: "تعذّر إرسال الطلب. حاولوا مرة أخرى.",
    },
  },
  cta: {
    badge: "المواعيد المتاحة محدودة",
    titleLead: "هل أنتم مستعدون لتغيير",
    titleAccent: "فعاليتكم القادمة؟",
    body: "احجزوا الآن وامنحوا أطفالكم تجربة لا تُنسى مع ترفيه الشخصيات الحية في سوريا",
    call: "اتصلوا الآن",
    whatsapp: "واتساب",
    features: ["جدولة مرنة", "خدمة احترافية", "استجابة فورية"],
    shield: "ترفيه احترافي لمناسباتكم الخاصة",
  },
  footer: {
    blurb:
      "شركة سوريا ترانسفورمرز للترفيه بالشخصيات الحية، نمنح الفرح والحماس لاحتفالات الأطفال.",
    links: "روابط سريعة",
    contact: "تواصلوا معنا",
    serviceArea: "نطاق الخدمة: سوريا",
    rights: "جميع الحقوق محفوظة.",
    origin: "دمشق · سوريا",
    credits: "صور دمشق",
    pending: "سيُضاف لاحقاً",
  },
  notFound: {
    title: "الصفحة غير موجودة",
    body: "هذه الصفحة ليست جزءاً من موقع سوريا ترانسفورمرز.",
    home: "العودة إلى الرئيسية",
  },
};

export function getDictionary(locale: Locale) {
  return locale === "ar" ? ar : en;
}
