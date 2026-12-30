/* ==========================================================================
   Word Pilot – Bangla Vocabulary | Interactive Preview, Track Explorer & i18n
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_LANG_KEY = "wordpilot_lang";
  const STORAGE_SAVED_KEY = "wordpilot_saved_words";

  /* ------------------------------------------------------------------------
     1. Curated Specimen Vocabulary Dataset (18 words across 5 exam tracks)
     ------------------------------------------------------------------------ */
  const WORD_DECK = [
    // BCS (4)
    {
      id: "ubiquitous",
      track: "bcs",
      trackLabel: { en: "BCS", bn: "বিসিএস" },
      word: "Ubiquitous",
      ipa: "/juːˈbɪk.wɪ.təs/",
      pos: "adjective",
      bangla: "সর্বব্যাপী",
      definition: "Present, appearing, or found everywhere at the same time.",
      example: "Smartphones have become ubiquitous across both cities and villages in Bangladesh.",
      distractors: ["ক্ষণস্থায়ী", "দ্ব্যর্থবোধক", "অব্যক্ত"]
    },
    {
      id: "ephemeral",
      track: "bcs",
      trackLabel: { en: "BCS", bn: "বিসিএস" },
      word: "Ephemeral",
      ipa: "/ɪˈfem.ər.əl/",
      pos: "adjective",
      bangla: "ক্ষণস্থায়ী",
      definition: "Lasting for a very short time; fleeting.",
      example: "The morning mist over the river was beautiful but ephemeral.",
      distractors: ["চিরস্থায়ী", "দৃঢ়চেতা", "পরিশ্রমী"]
    },
    {
      id: "pragmatic",
      track: "bcs",
      trackLabel: { en: "BCS", bn: "বিসিএস" },
      word: "Pragmatic",
      ipa: "/præɡˈmæt.ɪk/",
      pos: "adjective",
      bangla: "বাস্তববাদী",
      definition: "Dealing with things sensibly and realistically based on practical considerations.",
      example: "The committee adopted a pragmatic plan to reduce traffic congestion.",
      distractors: ["কাল্পনিক", "স্বল্পভাষী", "দায়সারা"]
    },
    {
      id: "benevolent",
      track: "bcs",
      trackLabel: { en: "BCS", bn: "বিসিএস" },
      word: "Benevolent",
      ipa: "/bəˈnev.ə.lənt/",
      pos: "adjective",
      bangla: "পরোপকারী",
      definition: "Well-meaning, kind, and generous toward others.",
      example: "A benevolent donor funded scholarships for rural college students.",
      distractors: ["স্বার্থপর", "উদাসীন", "অস্থির"]
    },

    // Bank Job (4)
    {
      id: "lucrative",
      track: "bank",
      trackLabel: { en: "Bank Job", bn: "ব্যাংক জব" },
      word: "Lucrative",
      ipa: "/ˈluː.krə.tɪv/",
      pos: "adjective",
      bangla: "লাভজনক",
      definition: "Producing a great deal of profit or financial reward.",
      example: "Exporting software services has grown into a lucrative sector.",
      distractors: ["ব্যয়বহুল", "ক্ষতিগ্রস্ত", "জটিল"]
    },
    {
      id: "austerity",
      track: "bank",
      trackLabel: { en: "Bank Job", bn: "ব্যাংক জব" },
      word: "Austerity",
      ipa: "/ɔːˈster.ə.ti/",
      pos: "noun",
      bangla: "মিতব্যয়িতা / কঠোরতা",
      definition: "Strict economy in spending and simple, restrained living conditions.",
      example: "During inflation, central policies often emphasize fiscal austerity.",
      distractors: ["বিলাসিতা", "উদারতা", "প্রশংসা"]
    },
    {
      id: "volatile",
      track: "bank",
      trackLabel: { en: "Bank Job", bn: "ব্যাংক জব" },
      word: "Volatile",
      ipa: "/ˈvɒl.ə.taɪl/",
      pos: "adjective",
      bangla: "অস্থির / পরিবর্তনশীল",
      definition: "Liable to change rapidly and unpredictably, especially for the worse.",
      example: "Commodity prices remained volatile throughout the quarter.",
      distractors: ["স্থিতিশীল", "সুস্পষ্ট", "সর্বব্যাপী"]
    },
    {
      id: "mitigate",
      track: "bank",
      trackLabel: { en: "Bank Job", bn: "ব্যাংক জব" },
      word: "Mitigate",
      ipa: "/ˈmɪt.ɪ.ɡeɪt/",
      pos: "verb",
      bangla: "প্রশমিত করা",
      definition: "To make something less severe, serious, or painful.",
      example: "Banks diversify lending portfolios to mitigate credit risk.",
      distractors: ["বৃদ্ধি করা", "অবহেলা করা", "বাতিল করা"]
    },

    // GRE (4)
    {
      id: "laconic",
      track: "gre",
      trackLabel: { en: "GRE", bn: "জিআরই" },
      word: "Laconic",
      ipa: "/ləˈkɒn.ɪk/",
      pos: "adjective",
      bangla: "স্বল্পভাষী",
      definition: "Using very few words; concise to the point of seeming blunt.",
      example: "Her laconic reply conveyed complete confidence without extra praise.",
      distractors: ["বাগ্মী", "অতিভোজী", "সহজলভ্য"]
    },
    {
      id: "equivocal",
      track: "gre",
      trackLabel: { en: "GRE", bn: "জিআরই" },
      word: "Equivocal",
      ipa: "/ɪˈkwɪv.ə.kəl/",
      pos: "adjective",
      bangla: "দ্ব্যর্থবোধক",
      definition: "Open to more than one interpretation; deliberately ambiguous.",
      example: "The spokesperson gave an equivocal answer to the reporter's question.",
      distractors: ["সুনির্দিষ্ট", "সাহসী", "অধ্যবসায়ী"]
    },
    {
      id: "magnanimous",
      track: "gre",
      trackLabel: { en: "GRE", bn: "জিআরই" },
      word: "Magnanimous",
      ipa: "/mæɡˈnæn.ɪ.məs/",
      pos: "adjective",
      bangla: "উদারহৃদয়",
      definition: "Generous or forgiving, especially toward a rival or less powerful person.",
      example: "In a magnanimous gesture, the winner praised his opponent's effort.",
      distractors: ["সংকীর্ণমনা", "সংশয়ী", "অসতর্ক"]
    },
    {
      id: "perfunctory",
      track: "gre",
      trackLabel: { en: "GRE", bn: "জিআরই" },
      word: "Perfunctory",
      ipa: "/pəˈfʌŋk.tər.i/",
      pos: "adjective",
      bangla: "দায়সারা",
      definition: "Carried out with minimum effort, care, or genuine interest.",
      example: "He gave the draft only a perfunctory glance before approving it.",
      distractors: ["মনোযোগী", "সুসংগত", "অমূল্য"]
    },

    // IELTS (3)
    {
      id: "coherent",
      track: "ielts",
      trackLabel: { en: "IELTS", bn: "আইইএলটিএস" },
      word: "Coherent",
      ipa: "/kəʊˈhɪə.rənt/",
      pos: "adjective",
      bangla: "সুসংগত",
      definition: "Logical, consistent, and clearly connected so it is easy to follow.",
      example: "A strong IELTS essay presents coherent arguments across every paragraph.",
      distractors: ["বিশৃঙ্খল", "অস্পষ্ট", "অস্থায়ী"]
    },
    {
      id: "resilient",
      track: "ielts",
      trackLabel: { en: "IELTS", bn: "আইইএলটিএস" },
      word: "Resilient",
      ipa: "/rɪˈzɪl.jənt/",
      pos: "adjective",
      bangla: "স্থিতিস্থাপক / দৃঢ়চেতা",
      definition: "Able to withstand or recover quickly from difficult conditions.",
      example: "Coastal communities are building more resilient infrastructure.",
      distractors: ["ভঙ্গুর", "ক্ষণস্থায়ী", "নিষ্ক্রিয়"]
    },
    {
      id: "alleviate",
      track: "ielts",
      trackLabel: { en: "IELTS", bn: "আইইএলটিএস" },
      word: "Alleviate",
      ipa: "/əˈliː.vi.eɪt/",
      pos: "verb",
      bangla: "উপশম করা",
      definition: "To make suffering, deficiency, or a problem less severe.",
      example: "Expanding public transit can alleviate urban air pollution.",
      distractors: ["বাড়িয়ে দেওয়া", "অনুকরণ করা", "বিতর্ক করা"]
    },

    // Admission / HSC–SSC (3)
    {
      id: "diligent",
      track: "academic",
      trackLabel: { en: "HSC / SSC", bn: "এইচএসসি / এসএসসি" },
      word: "Diligent",
      ipa: "/ˈdɪl.ɪ.dʒənt/",
      pos: "adjective",
      bangla: "পরিশ্রমী",
      definition: "Having or showing care and steady effort in one's work or studies.",
      example: "Diligent revision over several weeks improves exam confidence.",
      distractors: ["অলস", "স্বল্পভাষী", "অনিশ্চিত"]
    },
    {
      id: "eloquent",
      track: "academic",
      trackLabel: { en: "HSC / SSC", bn: "এইচএসসি / এসএসসি" },
      word: "Eloquent",
      ipa: "/ˈel.ə.kwənt/",
      pos: "adjective",
      bangla: "বাগ্মী",
      definition: "Fluent, expressive, and persuasive in speaking or writing.",
      example: "The student delivered an eloquent speech at the debate finale.",
      distractors: ["নিশ্চুপ", "কঠোর", "অপ্রাসঙ্গিক"]
    },
    {
      id: "persevere",
      track: "academic",
      trackLabel: { en: "HSC / SSC", bn: "এইচএসসি / এসএসসি" },
      word: "Persevere",
      ipa: "/ˌpɜː.sɪˈvɪər/",
      pos: "verb",
      bangla: "অধ্যবসায় করা",
      definition: "To continue doing something steadily despite difficulty or delay.",
      example: "Candidates who persevere with daily practice build lasting vocabulary.",
      distractors: ["হাল ছেড়ে দেওয়া", "উপেক্ষা করা", "সংকোচ করা"]
    }
  ];

  /* ------------------------------------------------------------------------
     2. Exam Track Explorer Metadata
     ------------------------------------------------------------------------ */
  const TRACK_INFO = {
    bcs: {
      title: {
        en: "BCS Preliminary & Written",
        bn: "বিসিএস প্রিলিমিনারি ও লিখিত"
      },
      desc: {
        en: "High-frequency English vocabulary with crisp Bangla meanings, synonyms context, and clear usage sentences tailored for BCS exam readiness.",
        bn: "বিসিএস পরীক্ষার প্রস্তুতির জন্য স্পষ্ট বাংলা অর্থ, সঠিক সংজ্ঞা ও ব্যবহারিক উদাহরণসহ গুরুত্বপূর্ণ ইংরেজি শব্দভাণ্ডার।"
      },
      badge: {
        en: "Exam-Focused Deck",
        bn: "পরীক্ষাকেন্দ্রিক তালিকা"
      },
      wordIds: ["ubiquitous", "ephemeral", "pragmatic"]
    },
    bank: {
      title: {
        en: "Bank Job Preparation",
        bn: "ব্যাংক জব প্রস্তুতি"
      },
      desc: {
        en: "Essential analytical, economic, and comprehension vocabulary commonly tested in public and private bank recruitment exams.",
        bn: "সরকারি ও বেসরকারি ব্যাংক নিয়োগ পরীক্ষায় প্রায়ই আসা অর্থনৈতিক, বিশ্লেষণধর্মী ও কম্প্রিহেনশনভিত্তিক শব্দভাণ্ডার।"
      },
      badge: {
        en: "Banking & Finance",
        bn: "ব্যাংকিং ও অর্থনীতি"
      },
      wordIds: ["lucrative", "austerity", "mitigate"]
    },
    "gre-ielts": {
      title: {
        en: "GRE & IELTS Academic",
        bn: "জিআরই ও আইইএলটিএস একাডেমিক"
      },
      desc: {
        en: "Nuanced academic and high-register words that strengthen reading comprehension, precise writing, and speaking clarity.",
        bn: "রিডিং কম্প্রিহেনশন, রাইটিং ও স্পিকিংয়ের মান বাড়াতে উচ্চতর একাডেমিক ও সূক্ষ্ম অর্থবহ ইংরেজি শব্দ।"
      },
      badge: {
        en: "Higher Study Prep",
        bn: "উচ্চশিক্ষা প্রস্তুতি"
      },
      wordIds: ["laconic", "equivocal", "coherent"]
    },
    admission: {
      title: {
        en: "University Admission",
        bn: "বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি"
      },
      desc: {
        en: "Carefully organized vocabulary lists helping admission candidates master core words quickly with daily streaks and instant quizzes.",
        bn: "বিশ্ববিদ্যালয় ভর্তি পরীক্ষার্থীদের জন্য দ্রুত শব্দ আয়ত্তে আনার সুসংগঠিত তালিকা, ডেইলি স্ট্রিক ও তাৎক্ষণিক কুইজ।"
      },
      badge: {
        en: "Fast Revision",
        bn: "দ্রুত রিভিশন"
      },
      wordIds: ["resilient", "alleviate", "magnanimous"]
    },
    school: {
      title: {
        en: "Class 6–12 (Class Eight, SSC & HSC)",
        bn: "৬ষ্ঠ–১২শ শ্রেণি (অষ্টম, এসএসসি ও এইচএসসি)"
      },
      desc: {
        en: "Accessible everyday and textbook-aligned vocabulary with simple English definitions, pronunciation, and Bangla meanings for school learners.",
        bn: "স্কুল ও কলেজ শিক্ষার্থীদের জন্য সহজ ইংরেজি সংজ্ঞা, উচ্চারণ ও বাংলা অর্থসহ দৈনন্দিন ও পাঠ্যবই-সহায়ক শব্দভাণ্ডার।"
      },
      badge: {
        en: "Student Friendly",
        bn: "শিক্ষার্থীদের উপযোগী"
      },
      wordIds: ["diligent", "eloquent", "persevere"]
    }
  };

  /* ------------------------------------------------------------------------
     3. Complete Bilingual Dictionary (EN / বাংলা)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      page_title: "Word Pilot – BCS & Bank Job English Vocabulary with Bangla Meaning",
      brand_sub: "by Shikhor Labs",
      nav_vocab: "Job Word List",
      nav_bcs: "BCS Guide",
      nav_bank: "Bank Job Guide",
      nav_tracks: "Exam Tracks",
      nav_features: "Features",
      nav_workflow: "How It Works",
      nav_faq: "FAQ",
      nav_privacy: "Privacy",
      cta_play: "Get on Google Play",
      hero_eyebrow: "Independent Android App · Shikhor Labs",
      hero_title: "BCS & Bank Job English Vocabulary with Clear Bangla Meanings.",
      hero_lead: "Word Pilot helps Bangladeshi students, job seekers, and exam candidates master 5,200+ English words with Bangla meanings, pronunciation, synonyms, example sentences, and smart quizzes—online or completely offline.",
      hero_secondary: "Browse Job Word List",
      fact_words_val: "5,200+",
      fact_words_lbl: "English words",
      fact_tracks_val: "8",
      fact_tracks_lbl: "Exam categories",
      fact_offline_val: "Offline",
      fact_offline_lbl: "Ready anytime",
      phone_saved: "Saved",
      tab_word: "Word Card",
      tab_quiz: "Quick Quiz",
      filter_all: "All",
      filter_bcs: "BCS",
      filter_bank: "Bank",
      filter_gre: "GRE",
      filter_ielts: "IELTS",
      filter_hsc: "HSC",
      label_bangla: "Bangla Meaning",
      btn_prev: "Previous",
      btn_next: "Next",
      quiz_tag: "Choose the Bangla meaning",
      quiz_word_label: "English Word",
      quiz_score_label: "Score",
      quiz_next: "Next Question",
      quiz_correct: "Correct!",
      quiz_wrong_prefix: "Correct answer: ",
      tts_speaking: "Speaking pronunciation…",
      tts_unavailable: "Audio pronunciation isn't available in this browser.",
      showcase_caption: "Interactive web sample — 18 curated words from the app's 5,200+ vocabulary focus areas.",
      tracks_eyebrow: "Exam-Focused Categories",
      tracks_title: "Structured for the exams you actually prepare for.",
      tracks_lead: "Switch categories to explore sample entries across BCS, Bank Job, GRE, IELTS, University Admission, and Class 6–12.",
      track_tab_bcs: "BCS",
      track_tab_bank: "Bank Job",
      track_tab_gre_ielts: "GRE & IELTS",
      track_tab_admission: "University Admission",
      track_tab_school: "Class 6–12 (SSC & HSC)",
      vocab_eyebrow: "Job Vocabulary Reference · BCS, Bank & Govt Exams",
      vocab_title: "Essential BCS & Bank Job Vocabulary List with Bangla Meaning",
      vocab_lead: "Search 24 high-frequency competitive exam words by English term, Bangla meaning, or synonym—then dive into our full BCS and Bank Job guides.",
      vocab_search_ph: "Search English, বাংলা অর্থ, or synonym…",
      vocab_filter_academic: "HSC / Admission",
      th_word: "English Word & IPA",
      th_bangla: "Bangla Meaning",
      th_synonyms: "Synonyms",
      th_exam: "Exam Track",
      guide_bcs_eye: "BCS Exam Preparation",
      guide_bcs_title: "BCS English Vocabulary Guide (32 Words)",
      guide_bcs_desc: "High-frequency BCS Preliminary and Written words with Bangla meanings, IPA pronunciation, synonyms, example sentences, and study strategy.",
      guide_bcs_cta: "Open BCS Guide →",
      guide_bank_eye: "Bank Recruitment Exams",
      guide_bank_title: "Bank Job Vocabulary Guide (32 Words)",
      guide_bank_desc: "Banking, economic, and analytical comprehension words with Bangla meanings, synonyms, finance examples, and Bank Job FAQs.",
      guide_bank_cta: "Open Bank Job Guide →",
      features_eyebrow: "Core Features",
      features_title: "Everything needed for consistent daily practice.",
      features_lead: "Focused tools designed to make learning, revising, and retaining English vocabulary simple and distraction-free.",
      f1_title: "5,200+ Words with Bangla Meanings",
      f1_desc: "Clear English definitions, accurate Bangla meanings, pronunciation support, and realistic example sentences for everyday understanding.",
      f2_title: "Smart Practice & Quizzes",
      f2_desc: "Reinforce memory through exam-focused vocabulary practice and interactive quizzes that turn passive reading into active recall.",
      f3_title: "Fast Instant Search",
      f3_desc: "Find any word immediately across the vocabulary database whenever you are revising notes or reading an article.",
      f4_title: "Favorites & Custom Word Lists",
      f4_desc: "Bookmark tricky words and organize your own personal study lists around upcoming tests or weak areas.",
      f5_title: "Daily Streak & Reminders",
      f5_desc: "Stay consistent with daily streak tracking and optional reminder notifications that keep your vocabulary habit on schedule.",
      f6_title: "Offline Learning, Cloud Sync & Backup",
      f6_desc: "Study anywhere without internet access, export and restore local backups, or sign in to sync progress securely across devices.",
      workflow_eyebrow: "How It Works",
      workflow_title: "A simple routine built for long-term retention.",
      workflow_lead: "Three straightforward steps to turn scattered word lists into a daily study habit.",
      s1_title: "Pick Your Exam Track",
      s1_desc: "Start with BCS, Bank Job, GRE, IELTS, University Admission, SSC, HSC, or Class Eight—so every session matches your goal.",
      s2_title: "Learn, Hear & Quiz Daily",
      s2_desc: "Review English words alongside Bangla meanings, hear pronunciations, read examples, and save difficult words to custom lists.",
      s3_title: "Study Offline & Sync Across Devices",
      s3_desc: "Practice uninterrupted offline with local backup & restore, and optionally use Google Sign-In to sync progress across Android devices.",
      faq_eyebrow: "Frequently Asked Questions",
      faq_title: "Practical answers before you install.",
      faq_lead: "Details on offline usage, data sync, privacy, and how Word Pilot handles account controls.",
      faq1_q: "Can I use Word Pilot without an internet connection?",
      faq1_a: "Yes. Word Pilot supports offline learning so you can browse words and study without an active internet connection. Your learning progress is also saved locally on your device.",
      faq2_q: "Which platforms is Word Pilot available on?",
      faq2_a: "Word Pilot – Bangla Vocabulary is an Android application published by Shikhor Labs on Google Play. This website provides an interactive sample preview and searchable job vocabulary guides in your browser.",
      faq3_q: "How do Cloud Sync and Backup & Restore work?",
      faq3_a: "Signing in with Google Sign-In (Firebase Authentication) securely syncs your progress, favorites, and custom lists across devices via Cloud Firestore. You can also export and restore local backups whenever needed.",
      faq4_q: "How can I delete my account or data?",
      faq4_a_html: "You can permanently delete your account and associated data directly from the Settings menu inside the Word Pilot app, or send a deletion request to <a href=\"mailto:monir.xcd@gmail.com\">monir.xcd@gmail.com</a>. Read the full <a href=\"./privacy.html\">Privacy Policy</a> for details.",
      faq5_q: "Is Word Pilot affiliated with any government agency?",
      faq5_a: "No. Word Pilot is an independent educational application developed by Shikhor Labs. It is not affiliated with, endorsed by, sponsored by, or representing the Government of Bangladesh, BPSC, NCTB, Bangladesh Bank, or any other government authority.",
      faq6_q: "How should I prepare English vocabulary for BCS and Bank Job exams?",
      faq6_a_html: "Focus on high-frequency words with accurate Bangla meanings, close synonyms, and real sentence usage rather than random dictionaries. Start with our <a href=\"./bcs-vocabulary.html\">BCS Vocabulary Guide</a> and <a href=\"./bank-job-vocabulary.html\">Bank Job Vocabulary Guide</a>, then practice 15–20 words daily with quizzes and offline revision in Word Pilot.",
      cta_eyebrow: "Ready to Practice",
      cta_title: "Start building your vocabulary on Android today.",
      cta_desc: "Install Word Pilot – Bangla Vocabulary from Google Play for structured exam preparation, offline access, and daily streak tracking.",
      cta_privacy: "Read Privacy Policy",
      play_meta_cat: "Education · Android",
      play_meta_rating: "Rated Everyone",
      play_meta_encrypt: "Data encrypted in transit",
      play_meta_noshare: "No third-party data sharing",
      footer_about: "An independent Android vocabulary learning app crafted in Bangladesh for BCS, Bank Job, GRE, IELTS, University Admission, SSC, HSC, and Class Eight learners.",
      footer_support: "Support:",
      footer_nav_head: "Vocabulary Guides",
      footer_res_head: "Resources",
      footer_play: "Google Play Store",
      footer_dev: "Shikhor Labs on Play",
      footer_privacy: "Privacy Policy",
      footer_github: "GitHub Repository",
      disc_title: "Government Information Disclaimer",
      disc_text: "Word Pilot is an independent educational application developed for vocabulary learning and exam preparation. It is not affiliated with, endorsed by, sponsored by, or representing the Government of Bangladesh, Bangladesh Public Service Commission (BPSC), National Curriculum and Textbook Board (NCTB), Bangladesh Bank, or any other government authority or organization. Exam-related educational content is compiled from publicly available resources for learning purposes only. For official and authoritative information, always refer to the respective government websites:",
      footer_copy: "© 2026 Shikhor Labs. All rights reserved.",
      footer_made: "MD. Monir Hossain · Bangladesh",
      aria_speak: "Listen to pronunciation",
      aria_fav: "Save word to favorites",
      aria_menu: "Toggle navigation menu"
    },
    bn: {
      page_title: "Word Pilot – বিসিএস ও ব্যাংক জব ইংরেজি ভোকাবুলারি বাংলা অর্থসহ",
      brand_sub: "Shikhor Labs নির্মিত",
      nav_vocab: "জব শব্দ তালিকা",
      nav_bcs: "বিসিএস গাইড",
      nav_bank: "ব্যাংক জব গাইড",
      nav_tracks: "পরীক্ষার বিভাগ",
      nav_features: "ফিচারসমূহ",
      nav_workflow: "কীভাবে কাজ করে",
      nav_faq: "প্রশ্নোত্তর",
      nav_privacy: "প্রাইভেসি",
      cta_play: "Google Play-তে পান",
      hero_eyebrow: "স্বতন্ত্র অ্যান্ড্রয়েড অ্যাপ · Shikhor Labs",
      hero_title: "বাংলা অর্থসহ বিসিএস ও ব্যাংক জব ইংরেজি ভোকাবুলারি।",
      hero_lead: "বাংলাদেশের শিক্ষার্থী, চাকরিপ্রার্থী ও ভর্তি পরীক্ষার্থীদের জন্য Word Pilot নিয়ে এসেছে ৫,২০০+ ইংরেজি শব্দ—বাংলা অর্থ, উচ্চারণ, সমার্থক শব্দ, উদাহরণ বাক্য ও স্মার্ট কুইজসহ, অনলাইনে কিংবা সম্পূর্ণ অফলাইনে।",
      hero_secondary: "জব শব্দ তালিকা দেখুন",
      fact_words_val: "৫,২০০+",
      fact_words_lbl: "ইংরেজি শব্দ",
      fact_tracks_val: "৮টি",
      fact_tracks_lbl: "পরীক্ষার ক্যাটাগরি",
      fact_offline_val: "অফলাইন",
      fact_offline_lbl: "যে কোনো সময় পড়ুন",
      phone_saved: "সংরক্ষিত",
      tab_word: "শব্দ কার্ড",
      tab_quiz: "কুইজ খেলুন",
      filter_all: "সব",
      filter_bcs: "বিসিএস",
      filter_bank: "ব্যাংক",
      filter_gre: "জিআরই",
      filter_ielts: "আইইএলটিএস",
      filter_hsc: "এইচএসসি",
      label_bangla: "বাংলা অর্থ",
      btn_prev: "পূর্ববর্তী",
      btn_next: "পরবর্তী",
      quiz_tag: "সঠিক বাংলা অর্থটি বেছে নিন",
      quiz_word_label: "ইংরেজি শব্দ",
      quiz_score_label: "স্কোর",
      quiz_next: "পরবর্তী প্রশ্ন",
      quiz_correct: "সঠিক উত্তর!",
      quiz_wrong_prefix: "সঠিক উত্তর: ",
      tts_speaking: "উচ্চারণ শোনা হচ্ছে…",
      tts_unavailable: "এই ব্রাউজারে অডিও উচ্চারণ সুবিধা নেই।",
      showcase_caption: "ওয়েব প্রিভিউ নমুনা — অ্যাপের ৫,২০০+ শব্দভাণ্ডারের বিভিন্ন বিভাগ থেকে বাছাইকৃত ১৮টি শব্দ।",
      tracks_eyebrow: "পরীক্ষাকেন্দ্রিক ক্যাটাগরি",
      tracks_title: "আপনার পরীক্ষার প্রস্তুতি অনুযায়ী সাজানো।",
      tracks_lead: "বিসিএস, ব্যাংক জব, জিআরই, আইইএলটিএস, বিশ্ববিদ্যালয় ভর্তি এবং ৬ষ্ঠ–১২শ শ্রেণির নমুনা শব্দ দেখতে বিভাগ পরিবর্তন করুন।",
      track_tab_bcs: "বিসিএস",
      track_tab_bank: "ব্যাংক জব",
      track_tab_gre_ielts: "জিআরই ও আইইএলটিএস",
      track_tab_admission: "বিশ্ববিদ্যালয় ভর্তি",
      track_tab_school: "৬ষ্ঠ–১২শ শ্রেণি (SSC ও HSC)",
      vocab_eyebrow: "জব ভোকাবুলারি রেফারেন্স · বিসিএস, ব্যাংক ও সরকারি চাকরি",
      vocab_title: "বাংলা অর্থসহ গুরুত্বপূর্ণ বিসিএস ও ব্যাংক জব শব্দ তালিকা",
      vocab_lead: "ইংরেজি শব্দ, বাংলা অর্থ বা সমার্থক শব্দ দিয়ে ২৪টি গুরুত্বপূর্ণ পরীক্ষার শব্দ সার্চ করুন—এবং বিস্তারিত পড়ুন বিসিএস ও ব্যাংক জব গাইডে।",
      vocab_search_ph: "ইংরেজি, বাংলা অর্থ বা সমার্থক শব্দ লিখুন…",
      vocab_filter_academic: "এইচএসসি / ভর্তি",
      th_word: "ইংরেজি শব্দ ও উচ্চারণ",
      th_bangla: "বাংলা অর্থ",
      th_synonyms: "সমার্থক শব্দ",
      th_exam: "পরীক্ষার বিভাগ",
      guide_bcs_eye: "বিসিএস পরীক্ষার প্রস্তুতি",
      guide_bcs_title: "বিসিএস ইংরেজি ভোকাবুলারি গাইড (৩২টি শব্দ)",
      guide_bcs_desc: "বিসিএস প্রিলিমিনারি ও লিখিত পরীক্ষার গুরুত্বপূর্ণ শব্দ—বাংলা অর্থ, উচ্চারণ, সমার্থক শব্দ, উদাহরণ বাক্য ও প্রস্তুতির কৌশলসহ।",
      guide_bcs_cta: "বিসিএস গাইড দেখুন →",
      guide_bank_eye: "ব্যাংক নিয়োগ পরীক্ষা",
      guide_bank_title: "ব্যাংক জব ভোকাবুলারি গাইড (৩২টি শব্দ)",
      guide_bank_desc: "ব্যাংকিং, অর্থনীতি ও বিশ্লেষণধর্মী কম্প্রিহেনশন শব্দ—বাংলা অর্থ, সমার্থক শব্দ, উদাহরণ ও ব্যাংক জব প্রশ্নোত্তরসহ।",
      guide_bank_cta: "ব্যাংক জব গাইড দেখুন →",
      features_eyebrow: "মূল ফিচারসমূহ",
      features_title: "প্রতিদিনের ধারাবাহিক অনুশীলনের সব উপকরণ।",
      features_lead: "শব্দ শেখা, রিভিশন ও দীর্ঘদিন মনে রাখার প্রক্রিয়াকে সহজ এবং মনোযোগপূর্ণ রাখতে তৈরি প্রয়োজনীয় টুলস।",
      f1_title: "বাংলা অর্থসহ ৫,২০০+ শব্দ",
      f1_desc: "সহজ ইংরেজি সংজ্ঞা, নির্ভুল বাংলা অর্থ, উচ্চারণ সুবিধা এবং দৈনন্দিন ব্যবহারের উপযোগী উদাহরণ বাক্য।",
      f2_title: "স্মার্ট প্র্যাকটিস ও কুইজ",
      f2_desc: "পরীক্ষাকেন্দ্রিক শব্দ অনুশীলন ও ইন্টারঅ্যাক্টিভ কুইজের মাধ্যমে শুধু পড়ার বদলে সক্রিয়ভাবে মনে রাখার অভ্যাস গড়ুন।",
      f3_title: "দ্রুত সার্চ সুবিধা",
      f3_desc: "নোট রিভিশন বা আর্টিকেল পড়ার সময় শব্দভাণ্ডার থেকে যে কোনো শব্দ মুহূর্তেই খুঁজে নিন।",
      f4_title: "ফেভারিট ও কাস্টম লিস্ট",
      f4_desc: "কঠিন ও গুরুত্বপূর্ণ শব্দ বুকমার্ক করুন এবং আসন্ন পরীক্ষার জন্য নিজের পছন্দমতো পড়ার তালিকা তৈরি করুন।",
      f5_title: "ডেইলি স্ট্রিক ও রিমাইন্ডার",
      f5_desc: "প্রতিদিনের শেখার ধারাবাহিকতা বজায় রাখতে স্ট্রিক ট্র্যাকিং ও ঐচ্ছিক রিমাইন্ডার নোটিফিকেশন ব্যবহার করুন।",
      f6_title: "অফলাইন পড়া, ক্লাউড সিঙ্ক ও ব্যাকআপ",
      f6_desc: "ইন্টারনেট ছাড়াই পড়ুন, প্রয়োজনে লোকাল ব্যাকআপ এক্সপোর্ট-রিস্টোর করুন, অথবা সাইন-ইন করে একাধিক ডিভাইসে অগ্রগতি সিঙ্ক করুন।",
      workflow_eyebrow: "কীভাবে কাজ করে",
      workflow_title: "দীর্ঘস্থায়ী প্রস্তুতির জন্য সহজ তিনটি ধাপ।",
      workflow_lead: "এলোমেলো শব্দ তালিকার বদলে প্রতিদিনের একটি গোছানো পড়ার অভ্যাস গড়ে তুলুন।",
      s1_title: "পরীক্ষার বিভাগ বেছে নিন",
      s1_desc: "বিসিএস, ব্যাংক জব, জিআরই, আইইএলটিএস, বিশ্ববিদ্যালয় ভর্তি, এসএসসি, এইচএসসি বা অষ্টম শ্রেণি—লক্ষ্য অনুযায়ী শুরু করুন।",
      s2_title: "প্রতিদিন পড়ুন, শুনুন ও কুইজ দিন",
      s2_desc: "বাংলা অর্থ ও উদাহরণসহ শব্দ শিখুন, উচ্চারণ শুনুন এবং কঠিন শব্দগুলো কাস্টম তালিকায় সংরক্ষণ করুন।",
      s3_title: "অফলাইনে পড়ুন ও সিঙ্ক করুন",
      s3_desc: "লোকাল ব্যাকআপ ও রিস্টোর সুবিধাসহ অফলাইনে নির্বিঘ্নে পড়ুন এবং চাইলে Google Sign-In দিয়ে ডেটা সিঙ্ক করুন।",
      faq_eyebrow: "সচরাচর জিজ্ঞাসা",
      faq_title: "ইনস্টল করার আগে প্রয়োজনীয় তথ্য।",
      faq_lead: "অফলাইন ব্যবহার, ক্লাউড সিঙ্ক, প্রাইভেসি ও অ্যাকাউন্ট নিয়ন্ত্রণের বিস্তারিত জানুন।",
      faq1_q: "ইন্টারনেট সংযোগ ছাড়া কি Word Pilot ব্যবহার করা যাবে?",
      faq1_a: "হ্যাঁ। Word Pilot অফলাইন লার্নিং সাপোর্ট করে, তাই ইন্টারনেট ছাড়াই আপনি শব্দ দেখতে ও পড়তে পারবেন এবং আপনার অগ্রগতি ডিভাইসেই সংরক্ষিত থাকবে।",
      faq2_q: "Word Pilot কোন প্ল্যাটফর্মে পাওয়া যায়?",
      faq2_a: "Word Pilot – Bangla Vocabulary হলো Shikhor Labs নির্মিত একটি অ্যান্ড্রয়েড অ্যাপ, যা Google Play Store-এ রয়েছে। এই ওয়েবসাইটটি ব্রাউজারে ইন্টারঅ্যাক্টিভ প্রিভিউ ও সার্চযোগ্য জব ভোকাবুলারি গাইড দেয়।",
      faq3_q: "ক্লাউড সিঙ্ক এবং ব্যাকআপ ও রিস্টোর কীভাবে কাজ করে?",
      faq3_a: "Google Sign-In (Firebase Authentication) ব্যবহার করলে আপনার অগ্রগতি, ফেভারিট ও কাস্টম তালিকা Cloud Firestore-এ নিরাপদে সিঙ্ক থাকে। এছাড়া যে কোনো সময় লোকাল ব্যাকআপ এক্সপোর্ট ও রিস্টোর করতে পারবেন।",
      faq4_q: "আমার অ্যাকাউন্ট বা ডেটা কীভাবে মুছে ফেলব?",
      faq4_a_html: "Word Pilot অ্যাপের Settings মেনু থেকে যে কোনো সময় আপনার অ্যাকাউন্ট ও সকল ডেটা স্থায়ীভাবে মুছে ফেলতে পারবেন, অথবা <a href=\"mailto:monir.xcd@gmail.com\">monir.xcd@gmail.com</a> ঠিকানায় অনুরোধ পাঠাতে পারেন। বিস্তারিত জানতে <a href=\"./privacy.html\">Privacy Policy</a> পড়ুন।",
      faq5_q: "Word Pilot কি কোনো সরকারি প্রতিষ্ঠানের সাথে যুক্ত?",
      faq5_a: "না। Word Pilot হলো Shikhor Labs নির্মিত একটি স্বতন্ত্র শিক্ষামূলক অ্যাপ। এটি বাংলাদেশ সরকার, BPSC, NCTB, বাংলাদেশ ব্যাংক বা অন্য কোনো সরকারি সংস্থার সাথে যুক্ত, অনুমোদিত বা প্রতিনিধিত্বকারী নয়।",
      faq6_q: "বিসিএস ও ব্যাংক জব পরীক্ষার জন্য ইংরেজি ভোকাবুলারি কীভাবে পড়ব?",
      faq6_a_html: "এলোমেলো ডিকশনারি মুখস্থ না করে বাংলা অর্থ, সমার্থক শব্দ ও বাস্তব বাক্য ব্যবহারসহ গুরুত্বপূর্ণ শব্দ পড়ুন। শুরু করুন আমাদের <a href=\"./bcs-vocabulary.html\">বিসিএস ভোকাবুলারি গাইড</a> ও <a href=\"./bank-job-vocabulary.html\">ব্যাংক জব ভোকাবুলারি গাইড</a> দিয়ে, এবং প্রতিদিন ১৫–২০টি শব্দ Word Pilot-এ কুইজসহ রিভিশন দিন।",
      cta_eyebrow: "শুরু করতে প্রস্তুত?",
      cta_title: "আজই অ্যান্ড্রয়েডে আপনার শব্দভাণ্ডার সমৃদ্ধ করা শুরু করুন।",
      cta_desc: "সুসংগঠিত পরীক্ষার প্রস্তুতি, অফলাইন ব্যবহার ও ডেইলি স্ট্রিক ট্র্যাকিংয়ের জন্য Google Play থেকে Word Pilot – Bangla Vocabulary ইনস্টল করুন।",
      cta_privacy: "প্রাইভেসি পলিসি পড়ুন",
      play_meta_cat: "শিক্ষা · অ্যান্ড্রয়েড",
      play_meta_rating: "সবার জন্য উপযোগী",
      play_meta_encrypt: "ডেটা এনক্রিপ্টেড",
      play_meta_noshare: "তৃতীয় পক্ষের সাথে ডেটা শেয়ার নয়",
      footer_about: "বিসিএস, ব্যাংক জব, জিআরই, আইইএলটিএস, বিশ্ববিদ্যালয় ভর্তি, এসএসসি, এইচএসসি ও অষ্টম শ্রেণির শিক্ষার্থীদের জন্য বাংলাদেশে তৈরি একটি স্বতন্ত্র অ্যান্ড্রয়েড ভোকাবুলারি অ্যাপ।",
      footer_support: "সাপোর্ট:",
      footer_nav_head: "ভোকাবুলারি গাইড",
      footer_res_head: "রিসোর্স",
      footer_play: "Google Play Store",
      footer_dev: "Play Store-এ Shikhor Labs",
      footer_privacy: "Privacy Policy",
      footer_github: "GitHub Repository",
      disc_title: "সরকারি তথ্য সংক্রান্ত ডিসক্লেইমার",
      disc_text: "Word Pilot শব্দভাণ্ডার শেখা ও পরীক্ষার প্রস্তুতির জন্য তৈরি একটি স্বতন্ত্র শিক্ষামূলক অ্যাপ্লিকেশন। এটি বাংলাদেশ সরকার, বাংলাদেশ সরকারি কর্ম কমিশন (BPSC), জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB), বাংলাদেশ ব্যাংক বা অন্য কোনো সরকারি কর্তৃপক্ষ বা সংস্থার সাথে যুক্ত, অনুমোদিত, পৃষ্ঠপোষকতাপ্রাপ্ত বা প্রতিনিধিত্বকারী নয়। পরীক্ষাসংশ্লিষ্ট শিক্ষামূলক তথ্য কেবল শেখার উদ্দেশ্যে উন্মুক্ত উৎস থেকে সংকলিত। সর্বশেষ ও সরকারি তথ্যের জন্য সর্বদা সংশ্লিষ্ট সরকারি ওয়েবসাইট দেখুন:",
      footer_copy: "© 2026 Shikhor Labs. সর্বস্বত্ব সংরক্ষিত।",
      footer_made: "MD. Monir Hossain · বাংলাদেশ",
      aria_speak: "উচ্চারণ শুনুন",
      aria_fav: "ফেভারিট তালিকায় সংরক্ষণ করুন",
      aria_menu: "নেভিগেশন মেনু খুলুন বা বন্ধ করুন"
    }
  };

  /* ------------------------------------------------------------------------
     4. State Management
     ------------------------------------------------------------------------ */
  let currentLang = loadSavedLang();
  let savedIds = loadSavedWords();
  let activeFilter = "all";
  let cardIndex = 0;
  let activePhoneMode = "word";
  let activeTrackKey = "bcs";

  let quizOrder = [];
  let quizCursor = 0;
  let quizScore = 0;
  let quizAnsweredCount = 0;
  let quizCurrentAnswered = false;

  function loadSavedLang() {
    try {
      const stored = localStorage.getItem(STORAGE_LANG_KEY);
      return stored === "bn" ? "bn" : "en";
    } catch {
      return "en";
    }
  }

  function persistLang(lang) {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors in private browsing
    }
  }

  function loadSavedWords() {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function persistSavedWords() {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify([...savedIds]));
    } catch {
      // Ignore storage errors
    }
  }

  function getFilteredDeck() {
    if (activeFilter === "all") return WORD_DECK;
    return WORD_DECK.filter((entry) => entry.track === activeFilter);
  }

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function resetQuizDeck() {
    quizOrder = shuffleArray(getFilteredDeck());
    quizCursor = 0;
    quizCurrentAnswered = false;
  }

  /* ------------------------------------------------------------------------
     5. DOM References
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const menuToggleBtn = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const langButtons = document.querySelectorAll("[data-lang-switch]");

  const savedCountEl = document.getElementById("phone-saved-count");
  const modeTabs = document.querySelectorAll("[data-phone-mode]");
  const wordPanel = document.getElementById("panel-word-card");
  const quizPanel = document.getElementById("panel-quick-quiz");
  const filterChips = document.querySelectorAll("[data-filter]");

  const cardTrackTag = document.getElementById("card-track-tag");
  const cardTerm = document.getElementById("card-term");
  const cardPos = document.getElementById("card-pos");
  const cardIpa = document.getElementById("card-ipa");
  const cardBangla = document.getElementById("card-bangla");
  const cardDef = document.getElementById("card-definition");
  const cardExample = document.getElementById("card-example");
  const cardSpeakBtn = document.getElementById("card-speak-btn");
  const cardFavBtn = document.getElementById("card-fav-btn");
  const cardSpeakStatus = document.getElementById("card-speak-status");
  const deckPrevBtn = document.getElementById("deck-prev-btn");
  const deckNextBtn = document.getElementById("deck-next-btn");
  const deckCounter = document.getElementById("deck-counter");

  const quizScoreEl = document.getElementById("quiz-score");
  const quizWordEl = document.getElementById("quiz-word");
  const quizOptionsEl = document.getElementById("quiz-options");
  const quizFeedbackEl = document.getElementById("quiz-feedback");
  const quizNextBtn = document.getElementById("quiz-next-btn");

  const trackTabs = document.querySelectorAll("[data-track-key]");
  const trackTitleEl = document.getElementById("track-title");
  const trackDescEl = document.getElementById("track-desc");
  const trackBadgeEl = document.getElementById("track-badge");
  const sampleGridEl = document.getElementById("sample-grid");

  /* ------------------------------------------------------------------------
     6. Speech Synthesis Pronunciation Helper
     ------------------------------------------------------------------------ */
  let statusTimer = null;

  function speakWord(text, triggerBtn, statusTarget) {
    const dict = I18N[currentLang];
    if (statusTimer) {
      clearTimeout(statusTimer);
      statusTimer = null;
    }

    document.querySelectorAll(".icon-btn.is-speaking, .table-speak-btn.is-speaking").forEach((el) => {
      el.classList.remove("is-speaking");
    });

    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      if (statusTarget) {
        statusTarget.textContent = dict.tts_unavailable;
        statusTimer = setTimeout(() => {
          statusTarget.textContent = "";
        }, 3200);
      }
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.92;

      if (triggerBtn) triggerBtn.classList.add("is-speaking");
      if (statusTarget) statusTarget.textContent = dict.tts_speaking;

      const clearState = () => {
        if (triggerBtn) triggerBtn.classList.remove("is-speaking");
        if (statusTarget) statusTarget.textContent = "";
      };

      utterance.onend = clearState;
      utterance.onerror = clearState;
      window.speechSynthesis.speak(utterance);

      // Fallback clear in case browser doesn't fire onend reliably
      statusTimer = setTimeout(clearState, 3200);
    } catch {
      if (triggerBtn) triggerBtn.classList.remove("is-speaking");
      if (statusTarget) statusTarget.textContent = dict.tts_unavailable;
    }
  }

  /* ------------------------------------------------------------------------
     7. Render Functions
     ------------------------------------------------------------------------ */
  function updateSavedBadge() {
    if (savedCountEl) {
      savedCountEl.textContent = String(savedIds.size);
    }
  }

  function renderWordCard() {
    const deck = getFilteredDeck();
    if (!deck.length) return;
    if (cardIndex >= deck.length) cardIndex = 0;
    if (cardIndex < 0) cardIndex = deck.length - 1;

    const entry = deck[cardIndex];
    const isSaved = savedIds.has(entry.id);

    cardTrackTag.textContent = entry.trackLabel[currentLang];
    cardTerm.textContent = entry.word;
    cardPos.textContent = entry.pos;
    cardIpa.textContent = entry.ipa;
    cardBangla.textContent = entry.bangla;
    cardDef.textContent = entry.definition;
    cardExample.textContent = entry.example;
    deckCounter.textContent = `${cardIndex + 1} / ${deck.length}`;
    cardSpeakStatus.textContent = "";

    cardFavBtn.classList.toggle("is-saved", isSaved);
    cardFavBtn.setAttribute("aria-pressed", String(isSaved));
    cardFavBtn.setAttribute(
      "aria-label",
      isSaved
        ? currentLang === "bn"
          ? `${entry.word} ফেভারিট থেকে সরান`
          : `Remove ${entry.word} from favorites`
        : currentLang === "bn"
          ? `${entry.word} ফেভারিটে সংরক্ষণ করুন`
          : `Save ${entry.word} to favorites`
    );

    const starPath = cardFavBtn.querySelector("path");
    if (starPath) {
      starPath.setAttribute("fill", isSaved ? "currentColor" : "none");
    }

    updateSavedBadge();
  }

  function renderQuizScore() {
    const label = I18N[currentLang].quiz_score_label;
    quizScoreEl.textContent = `${label}: ${quizScore}/${quizAnsweredCount}`;
  }

  function renderQuizQuestion() {
    if (!quizOrder.length) {
      resetQuizDeck();
    }
    if (quizCursor >= quizOrder.length) {
      quizOrder = shuffleArray(getFilteredDeck());
      quizCursor = 0;
    }

    const entry = quizOrder[quizCursor];
    const options = shuffleArray([entry.bangla, ...entry.distractors]);

    quizCurrentAnswered = false;
    quizWordEl.textContent = entry.word;
    quizFeedbackEl.textContent = "";
    quizFeedbackEl.className = "quiz-feedback";
    quizOptionsEl.innerHTML = "";

    renderQuizScore();

    options.forEach((choiceText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = `quiz-option-${idx + 1}`;
      btn.className = "quiz-option";
      btn.textContent = choiceText;
      btn.dataset.correct = String(choiceText === entry.bangla);

      btn.addEventListener("click", () => {
        if (quizCurrentAnswered) return;
        quizCurrentAnswered = true;
        quizAnsweredCount += 1;

        const isCorrect = choiceText === entry.bangla;
        const allButtons = quizOptionsEl.querySelectorAll(".quiz-option");
        allButtons.forEach((optionBtn) => {
          optionBtn.disabled = true;
          if (optionBtn.dataset.correct === "true") {
            optionBtn.classList.add("is-correct");
          }
        });

        if (isCorrect) {
          quizScore += 1;
          btn.classList.add("is-correct");
          quizFeedbackEl.textContent = I18N[currentLang].quiz_correct;
          quizFeedbackEl.className = "quiz-feedback is-correct";
        } else {
          btn.classList.add("is-wrong");
          quizFeedbackEl.textContent = `${I18N[currentLang].quiz_wrong_prefix}${entry.bangla}`;
          quizFeedbackEl.className = "quiz-feedback is-wrong";
        }

        renderQuizScore();
      });

      quizOptionsEl.appendChild(btn);
    });
  }

  function buildSpeakSvg() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const p1 = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    p1.setAttribute("points", "11 5 6 9 2 9 2 15 6 15 11 19 11 5");
    const p2 = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p2.setAttribute("d", "M15.54 8.46a5 5 0 0 1 0 7.07");
    const p3 = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p3.setAttribute("d", "M19.07 4.93a10 10 0 0 1 0 14.14");

    svg.append(p1, p2, p3);
    return svg;
  }

  function renderTrackExplorer() {
    const info = TRACK_INFO[activeTrackKey];
    if (!info) return;

    trackTitleEl.textContent = info.title[currentLang];
    trackDescEl.textContent = info.desc[currentLang];
    trackBadgeEl.textContent = info.badge[currentLang];

    sampleGridEl.innerHTML = "";
    info.wordIds.forEach((id) => {
      const entry = WORD_DECK.find((w) => w.id === id);
      if (!entry) return;

      const article = document.createElement("article");
      article.className = "specimen-card";

      const top = document.createElement("div");
      top.className = "specimen-top";

      const titleWrap = document.createElement("div");
      const wordEl = document.createElement("h4");
      wordEl.className = "specimen-word";
      wordEl.textContent = entry.word;

      const ipaEl = document.createElement("div");
      ipaEl.className = "specimen-ipa";
      ipaEl.textContent = `${entry.pos} · ${entry.ipa}`;
      titleWrap.append(wordEl, ipaEl);

      const speakBtn = document.createElement("button");
      speakBtn.type = "button";
      speakBtn.className = "icon-btn";
      speakBtn.setAttribute(
        "aria-label",
        `${I18N[currentLang].aria_speak}: ${entry.word}`
      );
      speakBtn.appendChild(buildSpeakSvg());
      speakBtn.addEventListener("click", () => {
        speakWord(entry.word, speakBtn, null);
      });

      top.append(titleWrap, speakBtn);

      const banglaEl = document.createElement("p");
      banglaEl.className = "specimen-bangla";
      banglaEl.textContent = entry.bangla;

      const defEl = document.createElement("p");
      defEl.className = "specimen-def";
      defEl.textContent = entry.definition;

      const exEl = document.createElement("p");
      exEl.className = "specimen-example";
      exEl.textContent = `“${entry.example}”`;

      article.append(top, banglaEl, defEl, exEl);
      sampleGridEl.appendChild(article);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === "bn" ? "bn" : "en";
    persistLang(currentLang);
    const dict = I18N[currentLang];

    document.documentElement.lang = currentLang;
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    langButtons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang-switch") === currentLang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    renderWordCard();
    renderQuizScore();
    if (quizCurrentAnswered && quizFeedbackEl.textContent) {
      const entry = quizOrder[quizCursor];
      if (entry) {
        quizFeedbackEl.textContent = quizFeedbackEl.classList.contains("is-correct")
          ? dict.quiz_correct
          : `${dict.quiz_wrong_prefix}${entry.bangla}`;
      }
    }
    renderTrackExplorer();
  }

  /* ------------------------------------------------------------------------
     8. Event Bindings
     ------------------------------------------------------------------------ */
  // Language switcher
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-switch"));
    });
  });

  // Phone mode switcher (Word Card / Quick Quiz)
  modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.getAttribute("data-phone-mode");
      activePhoneMode = mode;

      modeTabs.forEach((t) => {
        const isActive = t.getAttribute("data-phone-mode") === mode;
        t.classList.toggle("is-active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });

      const showWord = mode === "word";
      wordPanel.hidden = !showWord;
      quizPanel.hidden = showWord;

      if (!showWord && !quizOptionsEl.children.length) {
        renderQuizQuestion();
      }
    });
  });

  // Deck filter chips
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.getAttribute("data-filter") || "all";
      cardIndex = 0;

      filterChips.forEach((c) => {
        const isActive = c.getAttribute("data-filter") === activeFilter;
        c.classList.toggle("is-active", isActive);
        c.setAttribute("aria-pressed", String(isActive));
      });

      renderWordCard();
      resetQuizDeck();
      renderQuizQuestion();
    });
  });

  // Word card navigation
  deckPrevBtn.addEventListener("click", () => {
    cardIndex -= 1;
    renderWordCard();
  });

  deckNextBtn.addEventListener("click", () => {
    cardIndex += 1;
    renderWordCard();
  });

  // Speak pronunciation on main card
  cardSpeakBtn.addEventListener("click", () => {
    const deck = getFilteredDeck();
    const entry = deck[cardIndex];
    if (entry) {
      speakWord(entry.word, cardSpeakBtn, cardSpeakStatus);
    }
  });

  // Favorite toggle on main card
  cardFavBtn.addEventListener("click", () => {
    const deck = getFilteredDeck();
    const entry = deck[cardIndex];
    if (!entry) return;

    if (savedIds.has(entry.id)) {
      savedIds.delete(entry.id);
    } else {
      savedIds.add(entry.id);
    }
    persistSavedWords();
    renderWordCard();
  });

  // Next quiz question
  quizNextBtn.addEventListener("click", () => {
    quizCursor += 1;
    renderQuizQuestion();
  });

  // Exam Track Explorer tabs
  trackTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeTrackKey = tab.getAttribute("data-track-key") || "bcs";
      trackTabs.forEach((t) => {
        const isActive = t.getAttribute("data-track-key") === activeTrackKey;
        t.classList.toggle("is-active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });
      renderTrackExplorer();
    });
  });

  // Mobile navigation drawer
  function closeMobileDrawer() {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.hidden = true;
    menuToggleBtn.setAttribute("aria-expanded", "false");
  }

  menuToggleBtn.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("is-open");
    mobileDrawer.hidden = !isOpen;
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileDrawer);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
      closeMobileDrawer();
      menuToggleBtn.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860 && mobileDrawer.classList.contains("is-open")) {
      closeMobileDrawer();
    }
  });

  // Subtle sticky header elevation on scroll
  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     8b. Static Job Vocabulary Table (Live Search, Filter & Speech)
     ------------------------------------------------------------------------ */
  const tableSearchInput = document.getElementById("vocab-search-input");
  const tableFilterBtns = document.querySelectorAll("[data-table-filter]");
  const tableBody = document.getElementById("job-vocab-tbody");
  const tableCountEl = document.getElementById("vocab-count");
  const tableEmptyRow = document.getElementById("job-vocab-empty");
  let activeTableTrack = "all";

  function filterJobVocabTable() {
    if (!tableBody) return;
    const rows = Array.from(tableBody.querySelectorAll("tr[data-search]"));
    const query = tableSearchInput ? tableSearchInput.value.trim().toLowerCase() : "";
    let visible = 0;

    rows.forEach((row) => {
      const track = row.getAttribute("data-track") || "";
      const haystack = (row.getAttribute("data-search") || "").toLowerCase();
      const trackMatch = activeTableTrack === "all" || track === activeTableTrack;
      const queryMatch = !query || haystack.includes(query);
      const show = trackMatch && queryMatch;
      row.hidden = !show;
      if (show) visible += 1;
    });

    if (tableCountEl) {
      if (currentLang === "bn") {
        tableCountEl.textContent =
          query || activeTableTrack !== "all"
            ? `${rows.length}টি শব্দের মধ্যে ${visible}টি দেখানো হচ্ছে`
            : `${rows.length}টি গুরুত্বপূর্ণ পরীক্ষার শব্দ`;
      } else {
        tableCountEl.textContent =
          query || activeTableTrack !== "all"
            ? `Showing ${visible} of ${rows.length} words`
            : `${rows.length} high-frequency exam words`;
      }
    }

    if (tableEmptyRow) {
      tableEmptyRow.hidden = visible > 0;
    }
  }

  if (tableSearchInput) {
    tableSearchInput.addEventListener("input", filterJobVocabTable);
  }

  tableFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTableTrack = btn.getAttribute("data-table-filter") || "all";
      tableFilterBtns.forEach((b) => {
        const isActive = b.getAttribute("data-table-filter") === activeTableTrack;
        b.classList.toggle("is-active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });
      filterJobVocabTable();
    });
  });

  document.querySelectorAll(".table-speak-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const word = btn.getAttribute("data-speak-word");
      if (word) {
        speakWord(word, btn, null);
      }
    });
  });

  // Refresh table count whenever language switches
  langButtons.forEach((btn) => {
    btn.addEventListener("click", filterJobVocabTable);
  });

  /* ------------------------------------------------------------------------
     9. Initialize
     ------------------------------------------------------------------------ */
  resetQuizDeck();
  applyLanguage(currentLang);
  renderQuizQuestion();
  filterJobVocabTable();
})();
