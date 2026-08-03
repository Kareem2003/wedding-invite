// ────────────────────────────────────────────────────────────────
// SITE CONFIG — this is the only file you usually need to edit
// to reuse this template for a new couple. Everything on the page
// is driven from here (both Arabic and English content).
// ────────────────────────────────────────────────────────────────

export const siteConfig = {
  // ISO date/time of the ceremony — used by the countdown.
  weddingDateISO: "2026-07-05T16:00:00",

  // Formspree (or any form-endpoint service) form ID.
  // Sign up free at https://formspree.io, create a form, paste the endpoint below.
  formEndpoint: "https://script.google.com/macros/s/AKfycbzEL2vee5hRM4aFQSUCYtAdOF39doxKTNpeL36IK6spcCF-7UcXgexAOdnrJSuHGgLotA/exec",

  DeploymentID: "AKfycbzEL2vee5hRM4aFQSUCYtAdOF39doxKTNpeL36IK6spcCF-7UcXgexAOdnrJSuHGgLotA",
  // Google Maps embed link (Share → Embed a map → copy the src="..." URL)
  mapEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d609.1409369661919!2d31.32177080063705!3d30.082278153866415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583fe5698c7cb9%3A0x66550542daa335e9!2sLe%20Ciel%20Hotel!5e1!3m2!1sen!2seg!4v1785712583233!5m2!1sen!2seg",

  // Direct Google Maps link for the "Get Directions" button
  mapLink:
    "https://www.google.com/maps/place/Le+Ciel+Hotel/@30.0822781,31.3217708,18z/data=!4m6!3m5!1s0x14583fe5698c7cb9:0x66550542daa335e9!8m2!3d30.0822781!4d31.3217708!16s%2Fg%2F11b6hx7jgy",

  // Palette shown in the Dress Code section (label is translated per-language below)
  dressColors: ["#5B6B3F", "#1C1C1E", "#3A3F4B", "#F4EEE2"],

  content: {
    ar: {
      dir: "rtl",
      lang: "ar",
      nav: { rsvp: "أكدي حضورك" },
      hero: {
        eyebrow: "يوم الزفاف",
        names: "فيكتور & باولا",
        dateLabel: "05.07.2026",
      },
      welcome: {
        title: "أعزاءنا الأهل والأصدقاء",
        body: [
          "ونحن نستعد لنقول \"نعم\"، نشعر بالامتنان للأشخاص الرائعين الذين أحاطوا بحياتنا.",
          "دعمكم يعني لنا الكثير، ويشرّفنا أن نحتفل ببداية حياتنا معًا بحضوركم.",
        ],
      },
      countdown: {
        title: "الاحتفال يبدأ خلال",
        days: "أيام",
        hours: "ساعات",
        minutes: "دقائق",
        seconds: "ثواني",
      },
      schedule: {
        title: "برنامج الحفل",
        items: [
          { time: "16:00", title: "مراسم الزفاف", subtitle: "القاعة الكبرى" },
          { time: "17:00", title: "حفل الكوكتيل", subtitle: "الحديقة الخارجية" },
          { time: "19:00", title: "حفل العشاء", subtitle: "القاعة المذهبة" },
          { time: "20:00", title: "الحفل الراقص", subtitle: "حتى منتصف الليل" },
        ],
      },
      dresscode: {
        title: "الإتيكيت",
        body: "يسعدنا دعوتكم لارتداء زي أنيق يعكس روح مناسبتنا الخاصة.",
        colorsLabel: "الألوان المقترحة",
        men: { title: "للسادة", body: "بدلة رسمية أنيقة مع حذاء كلاسيك." },
        women: { title: "للسيدات", body: "فستان سهرة أنيق بألوان راقية." },
      },
      details: {
        title: "التفاصيل",
        contactIntro: "لأي استفسار أو معلومة إضافية، يرجى التواصل مع منظم الحفل",
        giftNote:
          "حضوركم هو أغلى هدية بالنسبة لنا. ولكن إن أردتم تكريمنا بشيء لنبدأ به حياتنا الجديدة، فسيكون محل تقدير كبير.",
      },
      rsvp: {
        title: "تأكيد الحضور",
        subtitle: "يسعدنا معرفة إن كنتم ستشاركوننا هذه الليلة",
        name: "الاسم الكامل",
        attending: "هل ستحضرون؟",
        yes: "بكل سرور",
        no: "معذرة، لا يمكنني",
        guests: "عدد الحضور",
        message: "رسالة (اختياري)",
        submit: "إرسال التأكيد",
        sending: "جارٍ الإرسال…",
        success: "شكرًا لكم! تم استلام ردكم بنجاح.",
        error: "حدث خطأ أثناء الإرسال، برجاء المحاولة مرة أخرى.",
      },
      map: { title: "الموقع", button: "الحصول على الاتجاهات" },
      footer: {
        seal: "هذه الدعوة مُعدة خصيصًا لكم",
        credit: "بمحبة، فيكتور وباولا",
      },
      toggleLabel: "English",
    },

    en: {
      dir: "ltr",
      lang: "en",
      nav: { rsvp: "RSVP" },
      hero: {
        eyebrow: "Wedding Day",
        names: "Viktor & Paula",
        dateLabel: "05.07.2026",
      },
      welcome: {
        title: "Dear Friends and Family,",
        body: [
          "As we get ready to say \u201cI do,\u201d we feel grateful for the wonderful people in our lives.",
          "Your support means the world to us, and we would be honored to have you with us as we begin life together.",
        ],
      },
      countdown: {
        title: "The Celebration Begins In",
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",
      },
      schedule: {
        title: "Schedule of Events",
        items: [
          { time: "16:00", title: "Wedding Ceremony", subtitle: "Grand Hall" },
          { time: "17:00", title: "Cocktail Hour", subtitle: "Garden Terrace" },
          { time: "19:00", title: "Dinner", subtitle: "Gold Hall" },
          { time: "20:00", title: "Party", subtitle: "Until midnight" },
        ],
      },
      dresscode: {
        title: "Dress Code",
        body: "We kindly invite you to dress in elegant attire that reflects the style and spirit of our special day.",
        colorsLabel: "Suggested Palette",
        men: { title: "Gentlemen", body: "Well-tailored suits with classic dress shoes are preferred." },
        women: { title: "Ladies", body: "Formal dresses in elegant, polished styles are encouraged." },
      },
      details: {
        title: "Details",
        contactIntro: "For additional information or questions, please contact the wedding organizers",
        giftNote:
          "Your presence is the greatest gift to us. However, if you wish to honor us with a present, a contribution toward our future would be sincerely appreciated.",
      },
      rsvp: {
        title: "RSVP",
        subtitle: "We'd love to know if you'll be sharing this night with us",
        name: "Full Name",
        attending: "Will you attend?",
        yes: "Joyfully Accept",
        no: "Regretfully Decline",
        guests: "Number of Guests",
        message: "Message (optional)",
        submit: "Send RSVP",
        sending: "Sending\u2026",
        success: "Thank you! Your response has been received.",
        error: "Something went wrong, please try again.",
      },
      map: { title: "Location", button: "Get Directions" },
      footer: {
        seal: "This invitation is prepared especially for you",
        credit: "With love, Viktor & Paula",
      },
      toggleLabel: "\u0627\u0644\u0639\u0631\u0628\u064a\u0629",
    },
  },

  // Shared contact block (same for both languages — edit here once)
  contact: {
    name: "Amelia",
    phone: "+31 6 8459 6587",
  },
};
