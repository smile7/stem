export type Locale = "bg" | "en";

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  tag: string;
  width: number;
  height: number;
  featured?: boolean;
}

export interface SiteDictionary {
  locale: Locale;
  otherLocale: Locale;
  otherLocaleHref: string;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    services: string;
    about: string;
    workshop: string;
    order: string;
    quote: string;
    contacts: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
    skipToContent: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    specs: { label: string; value: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    inquireCta: string;
    items: ServiceItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    sinceLabel: string;
    sinceValue: string;
    sinceText: string;
    pillars: { title: string; text: string }[];
    imageAlt: string;
    imageCaption: string;
  };
  workshop: {
    eyebrow: string;
    title: string;
    subtitle: string;
    zoomHint: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
    items: GalleryItem[];
  };
  order: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { num: string; title: string; text: string }[];
  };
  quote: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directTitle: string;
    hoursLabel: string;
    hoursValue: string;
    servicesLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    fileLabel: string;
    fileHint: string;
    fileChoose: string;
    fileRemove: string;
    submit: string;
    mailtoNotice: string;
    validationError: string;
    openedTitle: string;
    openedText: string;
    fileAttachReminder: string;
    reopenEmail: string;
    copyText: string;
    copied: string;
    emailSubjectPrefix: string;
    emailFieldName: string;
    emailFieldContact: string;
    emailFieldServices: string;
    emailFieldDescription: string;
    emailFieldFile: string;
  };
  contacts: {
    eyebrow: string;
    title: string;
    subtitle: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
    addressLabel: string;
    addressValue: string;
    copyEmail: string;
    copied: string;
    openGoogleMaps: string;
    openOsm: string;
    mapTitle: string;
  };
  footer: {
    tagline: string;
    navHeading: string;
    contactsHeading: string;
    copyright: string;
  };
  mobileBar: {
    call: string;
    quote: string;
  };
}

export const CONTACT = {
  phoneDisplay: "+359 888 464 581",
  phoneHref: "tel:+359888464581",
  email: "emiliobgg@abv.bg",
  lat: 43.83074490644911,
  lng: 25.936963972969913,
  osmEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=25.92896%2C43.82674%2C25.94496%2C43.83474&layer=mapnik&marker=43.83074490644911%2C25.936963972969913",
  osmLinkUrl:
    "https://www.openstreetmap.org/?mlat=43.83074490644911&mlon=25.936963972969913#map=16/43.83074/25.93696",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=43.83074490644911,25.936963972969913",
};

export const DICTIONARIES: Record<Locale, SiteDictionary> = {
  bg: {
    locale: "bg",
    otherLocale: "en",
    otherLocaleHref: "/en",
    meta: {
      title: "STEM — Металообработка по поръчка | Русе",
      description:
        "Фрезоване, струговане, пробиване, заваряване и пресоване по поръчка от 1995 г. Малки и големи поръчки за фирми и частни клиенти. Доставка по куриер в цяла България.",
    },
    nav: {
      services: "Услуги",
      about: "За фирмата",
      workshop: "Работилница",
      order: "Как се поръчва",
      quote: "Запитване",
      contacts: "Контакти",
      cta: "Запитване",
      menuOpen: "Отвори менюто",
      menuClose: "Затвори менюто",
      skipToContent: "Към съдържанието",
    },
    hero: {
      badge: "От 1995 г. · Русе, България",
      titleLine1: "Металообработка",
      titleLine2: "по поръчка",
      subtitle:
        "Фрезоване, струговане, пробиване, заваряване и пресоване. Изработваме детайли качествено и в срок — за фирми и частни клиенти.",
      primaryCta: "Изпратете запитване",
      secondaryCta: "+359 888 464 581",
      specs: [
        { label: "Опит", value: "От 1995 г." },
        { label: "Дейности", value: "5 процеса" },
        { label: "Поръчки", value: "Малки и големи" },
        { label: "Доставка", value: "Цяла България" },
      ],
    },
    services: {
      eyebrow: "01 / Услуги",
      title: "Пет основни дейности",
      subtitle:
        "Изберете процес, за да видите част от работилницата, или преминете директно към запитване.",
      inquireCta: "Запитване за",
      items: [
        {
          id: "milling",
          num: "01",
          title: "Фрезоване",
          description:
            "Прецизно фрезоване на метални детайли по индивидуална поръчка.",
          image: "/images/workshop-office.png",
          imageAlt: "Фрезова машина и работно пространство в работилницата на STEM",
          caption: "Работилница STEM — фрезоване и механична обработка",
        },
        {
          id: "turning",
          num: "02",
          title: "Струговане",
          description:
            "Струговане на единични детайли и серии от разнообразни материали.",
          image: "/images/lathe-detail.png",
          imageAlt: "Детайл в патронника на струг в работилницата на STEM",
          caption: "Стругова обработка на метален детайл",
        },
        {
          id: "drilling",
          num: "03",
          title: "Пробиване",
          description:
            "Точно пробиване на отвори за метални елементи и конструкции.",
          image: "/images/drilling.png",
          imageAlt: "Ред колонни бормашини в работилницата на STEM",
          caption: "Колонни бормашини за прецизно пробиване",
        },
        {
          id: "welding",
          num: "04",
          title: "Заваряване",
          description:
            "Здраво и качествено заваряване на метални детайли по поръчка.",
          image: "/images/workshop-doors.png",
          imageAlt: "Общ изглед на работилницата на STEM",
          caption: "Работно пространство за заваряване и металообработка",
        },
        {
          id: "pressing",
          num: "05",
          title: "Пресоване",
          description:
            "Пресоване и оформяне на метални детайли според изискванията на клиента.",
          image: "/images/finished-parts.png",
          imageAlt: "Готови обработени метални детайли",
          caption: "Готови метални детайли, изработени по поръчка",
        },
      ],
    },
    about: {
      eyebrow: "02 / За фирмата",
      title: "Изработка с постоянство, качество и спазен срок",
      lead:
        "Стем (STEM) работи в сферата на металообработката от 1995 година. Изпълняваме всичко по поръчка и работим с всички материали.",
      sinceLabel: "Работим от",
      sinceValue: "1995",
      sinceText:
        "Дългогодишен практически опит в изработката на метални детайли — качествено и в договорения срок.",
      pillars: [
        {
          title: "Малки и големи поръчки",
          text: "Поемаме както единични детайли, така и по-големи серии без компромис в изпълнението.",
        },
        {
          title: "За фирми и частни клиенти",
          text: "Работим гъвкаво с производствени предприятия, сервизи и индивидуални клиенти.",
        },
        {
          title: "Всичко по поръчка",
          text: "Изработваме детайли според вашите нужди и работим с всички видове материали.",
        },
        {
          title: "Качествено и в срок",
          text: "Ясна комуникация, отговорно изпълнение и предвидими срокове за всяка задача.",
        },
      ],
      imageAlt: "Готови прецизно обработени метални детайли върху работна маса",
      imageCaption: "Готови детайли от работилницата на STEM",
    },
    workshop: {
      eyebrow: "03 / Работилницата",
      title: "Поглед отвътре",
      subtitle:
        "Реални кадри от работилницата, машините и готовите детайли. Кликнете върху снимка за цял екран.",
      zoomHint: "Увеличи",
      closeLabel: "Затвори галерията",
      prevLabel: "Предишна снимка",
      nextLabel: "Следваща снимка",
      items: [
        {
          src: "/images/workshop-doors.png",
          alt: "Изглед към работилницата на STEM и входа с френските врати",
          caption: "Основно хале на работилницата",
          tag: "Работилница",
          width: 1672,
          height: 941,
          featured: true,
        },
        {
          src: "/images/workshop-office.png",
          alt: "Изглед към работилницата на STEM в посока офиса и машините",
          caption: "Машинен парк и приемна зона",
          tag: "Работилница",
          width: 1670,
          height: 942,
          featured: true,
        },
        {
          src: "/images/lathes.png",
          alt: "Четири универсални струга, подредени в работилницата",
          caption: "Секция със стругове",
          tag: "Струговане",
          width: 1672,
          height: 941,
        },
        {
          src: "/images/drilling.png",
          alt: "Три колонни бормашини в работилницата",
          caption: "Секция с бормашини",
          tag: "Пробиване",
          width: 1671,
          height: 941,
        },
        {
          src: "/images/lathe-detail.png",
          alt: "Близък кадър на метален детайл в патронника на струг",
          caption: "Обработка на детайл на струг",
          tag: "Детайл",
          width: 1672,
          height: 941,
        },
        {
          src: "/images/finished-parts.png",
          alt: "Готови фланци, втулки и валове след обработка",
          caption: "Готови метални детайли",
          tag: "Продукция",
          width: 1671,
          height: 941,
        },
      ],
    },
    order: {
      eyebrow: "04 / Как се поръчва",
      title: "Удобно предаване и доставка в цяла България",
      subtitle:
        "Независимо дали сте в Русе или в друг град, процесът по поръчка е лесен и директен.",
      steps: [
        {
          num: "01",
          title: "Свържете се с нас",
          text: "Обадете се, пишете по имейл или попълнете формата за запитване с описание на желания детайл.",
        },
        {
          num: "02",
          title: "На място или по куриер",
          text: "Можете да предадете мостра, чертеж или материал на място в работилницата или да ги изпратите по куриер.",
        },
        {
          num: "03",
          title: "Изработка и доставка",
          text: "Изработваме поръчката качествено и в срок, а готовите детайли получавате на място или по куриер в цяла България.",
        },
      ],
    },
    quote: {
      eyebrow: "05 / Запитване",
      title: "Разкажете ни за вашата поръчка",
      subtitle:
        "Попълнете данните си и описание на детайла. Ще подготвим писмо до emiliobgg@abv.bg.",
      directTitle: "Предпочитате директен разговор?",
      hoursLabel: "Работно време",
      hoursValue: "Понеделник – петък, 09:00 – 17:00",
      servicesLabel: "Нужни дейности (по избор)",
      nameLabel: "Име",
      namePlaceholder: "Вашето име или фирма",
      contactLabel: "Телефон или имейл",
      contactPlaceholder: "+359 ... или имейл адрес",
      descriptionLabel: "Описание на поръчката",
      descriptionPlaceholder:
        "Опишете детайла, материала, количеството или каква обработка е необходима...",
      fileLabel: "Файл или чертеж (по избор)",
      fileHint: "Снимка, PDF, чертеж или друг файл",
      fileChoose: "Избери файл",
      fileRemove: "Премахни",
      submit: "Подготви имейл със запитването",
      mailtoNotice:
        "Забележка: Сайтът няма свързана сървърна поща — бутонът отваря вашата имейл програма с готово писмо до emiliobgg@abv.bg. Ако изберете файл, ще трябва да го прикачите ръчно в писмото.",
      validationError:
        "Моля, попълнете име, телефон или имейл и кратко описание на поръчката.",
      openedTitle: "Писмото е подготвено за изпращане",
      openedText:
        "Вашата имейл програма би трябвало да се е отворила с попълнено запитване до emiliobgg@abv.bg. Сайтът не изпраща писмото автоматично — изпратете го от пощенската си програма или копирайте текста по-долу.",
      fileAttachReminder:
        "Важно: Не забравяйте да прикачите ръчно избрания файл в имейла:",
      reopenEmail: "Отвори имейл програмата отново",
      copyText: "Копирай текста на запитването",
      copied: "Текстът е копиран",
      emailSubjectPrefix: "Запитване за металообработка от",
      emailFieldName: "Име",
      emailFieldContact: "Телефон / Имейл",
      emailFieldServices: "Дейности",
      emailFieldDescription: "Описание",
      emailFieldFile: "Избран файл (за ръчно прикачване)",
    },
    contacts: {
      eyebrow: "06 / Контакти",
      title: "Свържете се със STEM",
      subtitle:
        "Работилницата се намира в Западна промишлена зона, Русе. Очакваме ви в работно време или по телефона.",
      phoneLabel: "Телефон",
      emailLabel: "Имейл",
      hoursLabel: "Работно време",
      hoursValue: "Понеделник – петък, 09:00 – 17:00",
      addressLabel: "Адрес",
      addressValue: "Западна промишлена зона, бул. „3-ти март“ 38, 7000 Русе",
      copyEmail: "Копирай",
      copied: "Копирано",
      openGoogleMaps: "Отвори в Google Maps",
      openOsm: "OpenStreetMap",
      mapTitle: "Карта с местоположението на STEM в Русе",
    },
    footer: {
      tagline: "Металообработка по поръчка от 1995 г. · Русе, България",
      navHeading: "Навигация",
      contactsHeading: "Контакти",
      copyright: "STEM. Всички права запазени.",
    },
    mobileBar: {
      call: "Обади се",
      quote: "Запитване",
    },
  },
  en: {
    locale: "en",
    otherLocale: "bg",
    otherLocaleHref: "/",
    meta: {
      title: "STEM — Custom Metalworking | Ruse, Bulgaria",
      description:
        "Custom milling, turning, drilling, welding, and pressing since 1995. Small and large orders for businesses and private clients. Courier delivery across Bulgaria.",
    },
    nav: {
      services: "Services",
      about: "About",
      workshop: "Workshop",
      order: "How to order",
      quote: "Quote",
      contacts: "Contacts",
      cta: "Get a quote",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      skipToContent: "Skip to content",
    },
    hero: {
      badge: "Since 1995 · Ruse, Bulgaria",
      titleLine1: "Custom",
      titleLine2: "Metalworking",
      subtitle:
        "Milling, turning, drilling, welding, and pressing. Quality metal parts delivered on time for companies and private clients.",
      primaryCta: "Request a quote",
      secondaryCta: "+359 888 464 581",
      specs: [
        { label: "Established", value: "Since 1995" },
        { label: "Processes", value: "5 core services" },
        { label: "Volume", value: "Small & large orders" },
        { label: "Delivery", value: "Across Bulgaria" },
      ],
    },
    services: {
      eyebrow: "01 / Services",
      title: "Five core metalworking processes",
      subtitle:
        "Select a process to preview our workshop or jump straight to a quote request.",
      inquireCta: "Inquire about",
      items: [
        {
          id: "milling",
          num: "01",
          title: "Milling",
          description:
            "Precision milling of metal components made to your order.",
          image: "/images/workshop-office.png",
          imageAlt: "Milling machine and workspace inside the STEM workshop",
          caption: "STEM Workshop — milling and general machining",
        },
        {
          id: "turning",
          num: "02",
          title: "Turning",
          description:
            "Custom lathe turning for single pieces and batch orders across materials.",
          image: "/images/lathe-detail.png",
          imageAlt: "Metal workpiece mounted in a lathe chuck at STEM",
          caption: "Precision lathe turning in progress",
        },
        {
          id: "drilling",
          num: "03",
          title: "Drilling",
          description:
            "Accurate hole drilling for metal parts and structural components.",
          image: "/images/drilling.png",
          imageAlt: "Row of pillar drilling machines at the STEM workshop",
          caption: "Pillar drilling stations for accurate machining",
        },
        {
          id: "welding",
          num: "04",
          title: "Welding",
          description:
            "Strong, dependable welding of custom metal parts and assemblies.",
          image: "/images/workshop-doors.png",
          imageAlt: "Wide view of the STEM metalworking workshop",
          caption: "Main floor for welding and custom fabrication",
        },
        {
          id: "pressing",
          num: "05",
          title: "Pressing",
          description:
            "Metal pressing and forming tailored to your specific requirements.",
          image: "/images/finished-parts.png",
          imageAlt: "Finished custom-machined metal parts on a workbench",
          caption: "Finished metal components made to order",
        },
      ],
    },
    about: {
      eyebrow: "02 / About STEM",
      title: "Craftsmanship backed by consistency and on-time delivery",
      lead:
        "STEM has been providing custom metalworking since 1995. Everything is made to order, working with all materials.",
      sinceLabel: "Operating since",
      sinceValue: "1995",
      sinceText:
        "Decades of hands-on machining experience focused on dependable quality and meeting agreed deadlines.",
      pillars: [
        {
          title: "Small and large orders",
          text: "From one-off custom components to larger production runs, every order gets full attention.",
        },
        {
          title: "Companies & private clients",
          text: "We work flexibly with industrial businesses, repair shops, and individual customers alike.",
        },
        {
          title: "Everything to order",
          text: "Custom-made parts tailored to your needs, working with all types of materials.",
        },
        {
          title: "Quality & on time",
          text: "Clear communication, dependable workmanship, and reliable turnaround times.",
        },
      ],
      imageAlt: "Finished precision metal components arranged on a workbench",
      imageCaption: "Finished parts crafted in the STEM workshop",
    },
    workshop: {
      eyebrow: "03 / Workshop",
      title: "Inside the workshop",
      subtitle:
        "Real photographs of our workshop floor, machines, and finished parts. Click any image to view fullscreen.",
      zoomHint: "Expand",
      closeLabel: "Close gallery",
      prevLabel: "Previous photo",
      nextLabel: "Next photo",
      items: [
        {
          src: "/images/workshop-doors.png",
          alt: "Wide view of the STEM workshop looking toward the French doors",
          caption: "Main workshop hall",
          tag: "Workshop",
          width: 1672,
          height: 941,
          featured: true,
        },
        {
          src: "/images/workshop-office.png",
          alt: "Wide view of the STEM workshop looking toward the office area",
          caption: "Machine floor and reception office",
          tag: "Workshop",
          width: 1670,
          height: 942,
          featured: true,
        },
        {
          src: "/images/lathes.png",
          alt: "Four universal lathes lined up along the workshop wall",
          caption: "Turning section — universal lathes",
          tag: "Turning",
          width: 1672,
          height: 941,
        },
        {
          src: "/images/drilling.png",
          alt: "Three pillar drilling machines in the workshop",
          caption: "Drilling section",
          tag: "Drilling",
          width: 1671,
          height: 941,
        },
        {
          src: "/images/lathe-detail.png",
          alt: "Close-up of a metal workpiece in a lathe chuck",
          caption: "Lathe machining detail",
          tag: "Detail",
          width: 1672,
          height: 941,
        },
        {
          src: "/images/finished-parts.png",
          alt: "Finished machined metal flanges, bushings, and shafts",
          caption: "Finished metal parts",
          tag: "Output",
          width: 1671,
          height: 941,
        },
      ],
    },
    order: {
      eyebrow: "04 / How to order",
      title: "Drop off in person or ship by courier across Bulgaria",
      subtitle:
        "Whether you are in Ruse or anywhere else in Bulgaria, ordering is straightforward.",
      steps: [
        {
          num: "01",
          title: "Send your inquiry",
          text: "Call us, email us, or fill in the quote form with a description of the part you need.",
        },
        {
          num: "02",
          title: "On site or by courier",
          text: "Bring your sample, drawing, or material directly to our workshop in Ruse, or send it by courier.",
        },
        {
          num: "03",
          title: "Machining & nationwide delivery",
          text: "We manufacture your order with care and on schedule, then hand it over on site or ship by courier across Bulgaria.",
        },
      ],
    },
    quote: {
      eyebrow: "05 / Quote request",
      title: "Tell us about your order",
      subtitle:
        "Share your details and a short description of what you need. We will prepare an email to emiliobgg@abv.bg.",
      directTitle: "Prefer to speak directly?",
      hoursLabel: "Working hours",
      hoursValue: "Monday – Friday, 09:00 – 17:00",
      servicesLabel: "Processes needed (optional)",
      nameLabel: "Name",
      namePlaceholder: "Your name or company",
      contactLabel: "Phone or email",
      contactPlaceholder: "+359 ... or email address",
      descriptionLabel: "Order description",
      descriptionPlaceholder:
        "Describe the part, material, quantity, or machining needed...",
      fileLabel: "File or drawing (optional)",
      fileHint: "Photo, PDF, drawing, or other file",
      fileChoose: "Choose file",
      fileRemove: "Remove",
      submit: "Prepare inquiry email",
      mailtoNotice:
        "Note: No server email service is connected yet — submitting opens your email app with a pre-filled message to emiliobgg@abv.bg. If you select a file, please attach it manually in your email app.",
      validationError:
        "Please enter your name, a phone number or email, and a short description of your order.",
      openedTitle: "Your inquiry email is ready",
      openedText:
        "Your email client should now open with a pre-filled message to emiliobgg@abv.bg. This site does not send email from a server — please send it from your email app, or copy the text below for webmail.",
      fileAttachReminder:
        "Reminder: Please attach your selected file manually in your email app:",
      reopenEmail: "Open email app again",
      copyText: "Copy inquiry text",
      copied: "Copied to clipboard",
      emailSubjectPrefix: "Custom metalworking inquiry from",
      emailFieldName: "Name",
      emailFieldContact: "Phone / Email",
      emailFieldServices: "Processes",
      emailFieldDescription: "Description",
      emailFieldFile: "Selected file (attach manually)",
    },
    contacts: {
      eyebrow: "06 / Contacts",
      title: "Get in touch with STEM",
      subtitle:
        "Located in Western Industrial Zone, Ruse. Visit during working hours or reach us by phone or email.",
      phoneLabel: "Phone",
      emailLabel: "Email",
      hoursLabel: "Working hours",
      hoursValue: "Monday – Friday, 09:00 – 17:00",
      addressLabel: "Address",
      addressValue: 'Western Industrial Zone, bul. "3-ti Mart" 38, 7000 Ruse',
      copyEmail: "Copy",
      copied: "Copied",
      openGoogleMaps: "Open in Google Maps",
      openOsm: "OpenStreetMap",
      mapTitle: "Map showing STEM workshop location in Ruse",
    },
    footer: {
      tagline: "Custom metalworking since 1995 · Ruse, Bulgaria",
      navHeading: "Navigation",
      contactsHeading: "Contacts",
      copyright: "STEM. All rights reserved.",
    },
    mobileBar: {
      call: "Call",
      quote: "Get a quote",
    },
  },
};
