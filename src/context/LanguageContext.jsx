import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    app: {
      title: "Yusr Blood Platform",
      role: "User Role",
      donor: "Donor",
      hospital: "Hospital",
      bloodBank: "Blood Bank",
      guest: "Guest/Public",
      changeRole: "Switch View"
    },
    nav: {
      home: "Home",
      registerDonor: "Register as Donor",
      requestBlood: "Request Blood",
      donorDashboard: "Donor Dashboard",
      hospitalDashboard: "Hospital Dashboard",
      donorMatching: "Nearby Matching",
      appointmentBooking: "Book Appointment",
      bloodInventory: "Inventory View",
      notifications: "Notifications"
    },
    landing: {
      heroTitle: "Saving Lives Starts With You",
      heroSubtitle: "A smart platform bridging the gap between donors, hospitals, and blood banks. Real-time requests, intelligent matching, and seamless booking.",
      btnRegister: "Register as Donor",
      btnRequest: "Request Emergency Blood",
      statsTitle: "Our Impact in Numbers",
      statDonors: "Active Donors",
      statSaved: "Lives Saved",
      statHospitals: "Partner Hospitals",
      statInventory: "Units Available",
      urgentTitle: "Urgent Requests",
      urgentTicker: "Urgent: A- needed at Central Hospital. O- needed at Saint Mary Clinic. B+ needed at City Blood Bank.",
      whyTitle: "Why Choose Yusr?",
      why1Title: "Intelligent Matching",
      why1Desc: "Instantly alerts nearby compatible donors matching the requested blood type.",
      why2Title: "Real-time Tracking",
      why2Desc: "Hospitals can track donor responses and manage active requests in real-time.",
      why3Title: "Easy Scheduling",
      why3Desc: "Book, track, and get reminders for your blood donation appointments effortlessly."
    },
    register: {
      title: "Donor Registration Form",
      subtitle: "Join our network of heroes. Enter your details and answer the health eligibility questions.",
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      bloodType: "Blood Type",
      location: "Location / City",
      weight: "Weight (kg)",
      age: "Age (years)",
      lastDonation: "Last Donation Date",
      never: "Never donated before",
      healthTitle: "Eligibility Questionnaire",
      qTattoos: "Have you had a tattoo or body piercing in the past 6 months?",
      qTravel: "Have you traveled outside the country in the past 4 weeks?",
      qSurgery: "Have you undergone major surgery in the past 6 months?",
      qMedication: "Are you currently taking any prescription medications?",
      qFeelWell: "Do you feel well and healthy today?",
      consent: "I confirm that the information provided is accurate and I agree to be contacted for blood donations.",
      btnSubmit: "Register as Donor",
      successMsg: "Congratulations! You have successfully registered as a donor.",
      errorTitle: "Please correct the following errors:",
      errName: "Name is required",
      errEmail: "Please enter a valid email",
      errPhone: "Please enter a valid phone number",
      errBlood: "Please select a blood type",
      errLocation: "Location is required",
      errWeight: "Weight must be at least 50 kg to donate",
      errAge: "You must be between 18 and 65 years old to donate",
      errConsent: "You must agree to the consent terms"
    },
    request: {
      title: "Emergency Blood Request",
      subtitle: "Submit an urgent request. Compatible donors in the area will be alerted immediately.",
      patientName: "Patient Name (Optional)",
      hospitalName: "Hospital / Clinic Name",
      location: "Hospital Address / City",
      bloodType: "Blood Type Needed",
      urgency: "Urgency Level",
      urgImmediate: "Immediate (Critical)",
      urg24h: "Within 24 Hours",
      urgScheduled: "Scheduled / Post-Operative",
      contactPhone: "Contact Phone Number",
      notes: "Additional Instructions",
      btnSubmit: "Submit Emergency Request",
      successMsg: "Emergency request submitted successfully. Alert notifications sent to compatible donors."
    },
    donorDash: {
      title: "Donor Dashboard",
      welcome: "Welcome back, {name}!",
      statusEligible: "Eligible to Donate",
      statusNotEligible: "Next Eligible Date: {date}",
      donationStats: "Donation Impact",
      totalDonations: "Total Donations",
      savedLives: "Lives Impacted",
      rewards: "Badges & Achievements",
      badgeHero: "First Drop",
      badgeHeroDesc: "Completed your first donation.",
      badgeLife: "Life Saver",
      badgeLifeDesc: "Donated 5 or more times.",
      badgeGuardian: "Guardian Angel",
      badgeGuardianDesc: "Responded to an emergency request.",
      history: "Donation History",
      date: "Date",
      type: "Donation Type",
      units: "Volume",
      certificate: "Certificate",
      certDownload: "Download PDF"
    },
    hospitalDash: {
      title: "Hospital Dashboard",
      activeRequests: "Active Blood Requests",
      addRequest: "Create Emergency Request",
      fulfilled: "Fulfilled",
      pending: "Searching Donors...",
      markFulfilled: "Mark as Fulfilled",
      cancelRequest: "Cancel Request",
      noRequests: "No active blood requests at this time.",
      matchedDonors: "Matched Donor Responses",
      donorName: "Donor Name",
      compatibility: "Compatibility",
      status: "Status",
      contact: "Contact",
      btnCall: "Call",
      btnMap: "View on Map",
      responseAccepted: "Accepted & En Route",
      responseArrived: "Arrived / Donating"
    },
    matching: {
      title: "Nearby Donor Matching",
      subtitle: "Showing compatible donors within range of the active emergency request.",
      filterBlood: "Filter Blood Type Compatibility",
      filterDistance: "Radius (Distance): {dist} km",
      donorsFound: "Compatible Donors Found",
      mapPlaceholder: "Interactive Map View (Mock Component)",
      donorMarker: "{name} ({type}) - {dist}km away",
      alertStatus: "Send Urgent Alert to All Matched Donors",
      btnAlert: "Dispatch Notification Alerts",
      alertDispatched: "Alerts dispatched successfully!"
    },
    booking: {
      title: "Book Donation Appointment",
      subtitle: "Choose a convenient date, time slot, and location to donate.",
      selectCenter: "Select Donation Center",
      selectDate: "Select Date",
      selectSlot: "Select Available Time Slot",
      reminders: "Send me appointment reminders",
      btnBook: "Confirm Appointment",
      successMsg: "Appointment booked successfully! A confirmation has been sent to your email and SMS.",
      details: "Appointment Details:",
      date: "Date:",
      time: "Time:",
      center: "Center:"
    },
    inventory: {
      title: "Blood Bank Inventory",
      subtitle: "Current stock levels by blood type across central repositories.",
      bloodType: "Blood Type",
      stockLevel: "Stock Level",
      status: "Status",
      actions: "Actions",
      critical: "Critical Shortage",
      adequate: "Adequate",
      optimal: "Optimal",
      btnOrder: "Request Supply Shift",
      shortageAlert: "Attention: O- and A- stocks are below the 20% critical threshold. Emergency donations recommended."
    },
    notifications: {
      title: "Emergency Alerts",
      noNotifications: "No new notifications.",
      urgentAlert: "Urgent: A {type} request needs immediate assistance at {hospital}.",
      bookingConfirm: "Appointment confirmed for {date} at {time}.",
      markRead: "Mark all as read"
    }
  },
  fr: {
    app: {
      title: "Yusr Plateforme Sang",
      role: "Rôle Utilisateur",
      donor: "Donneur",
      hospital: "Hôpital",
      bloodBank: "Banque de Sang",
      guest: "Visiteur",
      changeRole: "Changer de Vue"
    },
    nav: {
      home: "Accueil",
      registerDonor: "Devenir Donneur",
      requestBlood: "Demande de Sang",
      donorDashboard: "Tableau de Bord Donneur",
      hospitalDashboard: "Tableau de Bord Hôpital",
      donorMatching: "Compatibilité Proche",
      appointmentBooking: "Prendre RDV",
      bloodInventory: "Vue des Stocks",
      notifications: "Notifications"
    },
    landing: {
      heroTitle: "Sauver des Vies Commence avec Vous",
      heroSubtitle: "Une plateforme intelligente reliant donneurs, hôpitaux et banques de sang. Demandes en temps réel, mise en correspondance intelligente et prise de rendez-vous fluide.",
      btnRegister: "Devenir Donneur",
      btnRequest: "Demander du Sang en Urgence",
      statsTitle: "Notre Impact en Chiffres",
      statDonors: "Donneurs Actifs",
      statSaved: "Vies Sauvées",
      statHospitals: "Hôpitaux Partenaires",
      statInventory: "Unités Disponibles",
      urgentTitle: "Demandes Urgentes",
      urgentTicker: "Urgence: A- requis à l'Hôpital Central. O- requis à la Clinique Sainte-Marie. B+ requis à la Banque de Sang Municipale.",
      whyTitle: "Pourquoi Choisir Yusr ?",
      why1Title: "Mise en Relation Intelligente",
      why1Desc: "Alerte instantanément les donneurs compatibles à proximité du groupe sanguin demandé.",
      why2Title: "Suivi en Temps Réel",
      why2Desc: "Les hôpitaux peuvent suivre les réponses des donneurs et gérer les demandes actives.",
      why3Title: "Planification Facile",
      why3Desc: "Réservez, suivez et recevez des rappels pour vos dons de sang sans effort."
    },
    register: {
      title: "Inscription du Donneur",
      subtitle: "Rejoignez notre réseau de héros. Saisissez vos coordonnées et répondez au questionnaire d'éligibilité.",
      fullName: "Nom Complet",
      email: "Adresse E-mail",
      phone: "Numéro de Téléphone",
      bloodType: "Groupe Sanguin",
      location: "Localisation / Ville",
      weight: "Poids (kg)",
      age: "Âge (ans)",
      lastDonation: "Date du Dernier Don",
      never: "Je n'ai jamais donné de sang",
      healthTitle: "Questionnaire d'Éligibilité",
      qTattoos: "Avez-vous fait un tatouage ou un piercing au cours des 6 derniers mois ?",
      qTravel: "Avez-vous voyagé à l'étranger au cours des 4 dernières semaines ?",
      qSurgery: "Avez-vous subi une intervention chirurgicale majeure au cours des 6 derniers mois ?",
      qMedication: "Prenez-vous actuellement des médicaments sur ordonnance ?",
      qFeelWell: "Vous sentez-vous en bonne santé et en forme aujourd'hui ?",
      consent: "Je confirme que les informations fournies sont exactes et j'accepte d'être contacté pour des dons de sang.",
      btnSubmit: "S'inscrire comme Donneur",
      successMsg: "Félicitations ! Votre inscription en tant que donneur a été enregistrée avec succès.",
      errorTitle: "Veuillez corriger les erreurs suivantes :",
      errName: "Le nom est obligatoire",
      errEmail: "Veuillez entrer une adresse e-mail valide",
      errPhone: "Veuillez entrer un numéro de téléphone valide",
      errBlood: "Veuillez sélectionner un groupe sanguin",
      errLocation: "La localisation est obligatoire",
      errWeight: "Le poids doit être d'au moins 50 kg pour donner",
      errAge: "Vous devez avoir entre 18 et 65 ans pour donner",
      errConsent: "Vous devez accepter les conditions de consentement"
    },
    request: {
      title: "Demande de Sang d'Urgence",
      subtitle: "Soumettez une demande urgente. Les donneurs compatibles de la région seront immédiatement alertés.",
      patientName: "Nom du Patient (Optionnel)",
      hospitalName: "Nom de l'Hôpital / de la Clinique",
      location: "Adresse de l'Hôpital / Ville",
      bloodType: "Groupe Sanguin Requis",
      urgency: "Niveau d'Urgence",
      urgImmediate: "Immédiat (Critique)",
      urg24h: "Dans les 24 heures",
      urgScheduled: "Programmé / Postopératoire",
      contactPhone: "Numéro de Téléphone de Contact",
      notes: "Instructions Supplémentaires",
      btnSubmit: "Envoyer la Demande d'Urgence",
      successMsg: "Demande d'urgence soumise. Les alertes ont été envoyées aux donneurs compatibles."
    },
    donorDash: {
      title: "Tableau de Bord Donneur",
      welcome: "Bon retour, {name} !",
      statusEligible: "Éligible pour un Don",
      statusNotEligible: "Prochaine Éligibilité : {date}",
      donationStats: "Impact des Dons",
      totalDonations: "Total des Dons",
      savedLives: "Vies Impactées",
      rewards: "Badges & Succès",
      badgeHero: "Première Goutte",
      badgeHeroDesc: "A effectué votre premier don.",
      badgeLife: "Sauveur de Vies",
      badgeLifeDesc: "A fait un don 5 fois ou plus.",
      badgeGuardian: "Ange Gardien",
      badgeGuardianDesc: "A répondu à une demande d'urgence.",
      history: "Historique des Dons",
      date: "Date",
      type: "Type de Don",
      units: "Volume",
      certificate: "Certificat",
      certDownload: "Télécharger PDF"
    },
    hospitalDash: {
      title: "Tableau de Bord Hôpital",
      activeRequests: "Demandes de Sang Actives",
      addRequest: "Créer une Demande d'Urgence",
      fulfilled: "Pourvu",
      pending: "Recherche de donneurs...",
      markFulfilled: "Marquer comme Pourvu",
      cancelRequest: "Annuler la Demande",
      noRequests: "Aucune demande de sang active pour le moment.",
      matchedDonors: "Réponses des Donneurs Compatibles",
      donorName: "Nom du Donneur",
      compatibility: "Compatibilité",
      status: "Statut",
      contact: "Contact",
      btnCall: "Appeler",
      btnMap: "Voir sur la Carte",
      responseAccepted: "Accepté & En Route",
      responseArrived: "Arrivé / En Cours de Don"
    },
    matching: {
      title: "Recherche de Donneurs Proches",
      subtitle: "Affichage des donneurs compatibles à proximité de la demande d'urgence active.",
      filterBlood: "Filtrer la compatibilité sanguine",
      filterDistance: "Rayon (Distance) : {dist} km",
      donorsFound: "Donneurs Compatibles Trouvés",
      mapPlaceholder: "Carte Interactive (Composant de Simulation)",
      donorMarker: "{name} ({type}) - à {dist}km",
      alertStatus: "Envoyer une alerte urgente à tous les donneurs compatibles",
      btnAlert: "Déclencher les Alertes",
      alertDispatched: "Alertes envoyées avec succès !"
    },
    booking: {
      title: "Réserver un Rendez-vous de Don",
      subtitle: "Choisissez un centre de don, une date et un créneau horaire.",
      selectCenter: "Sélectionner le Centre de Don",
      selectDate: "Sélectionner la Date",
      selectSlot: "Sélectionner le Créneau Horaire",
      reminders: "M'envoyer des rappels de rendez-vous",
      btnBook: "Confirmer le Rendez-vous",
      successMsg: "Rendez-vous réservé avec succès ! Une confirmation vous a été envoyée par e-mail et SMS.",
      details: "Détails du Rendez-vous :",
      date: "Date :",
      time: "Heure :",
      center: "Centre :"
    },
    inventory: {
      title: "Stocks de la Banque de Sang",
      subtitle: "Niveaux de stock actuels par groupe sanguin dans les dépôts centraux.",
      bloodType: "Groupe Sanguin",
      stockLevel: "Niveau de Stock",
      status: "Statut",
      actions: "Actions",
      critical: "Pénurie Critique",
      adequate: "Adéquat",
      optimal: "Optimal",
      btnOrder: "Demander un Transfert",
      shortageAlert: "Attention : Les stocks d'O- et d'A- sont inférieurs au seuil critique de 20%. Dons d'urgence recommandés."
    },
    notifications: {
      title: "Alertes d'Urgence",
      noNotifications: "Aucune nouvelle notification.",
      urgentAlert: "Urgent : Une demande {type} nécessite une assistance immédiate à {hospital}.",
      bookingConfirm: "Rendez-vous confirmé pour le {date} à {time}.",
      markRead: "Tout marquer comme lu"
    }
  },
  ar: {
    app: {
      title: "منصة يسر للتبرع بالدم",
      role: "دور المستخدم",
      donor: "متبرع",
      hospital: "مستشفى",
      bloodBank: "بنك الدم",
      guest: "زائر / عام",
      changeRole: "تغيير العرض"
    },
    nav: {
      home: "الرئيسية",
      registerDonor: "تسجيل كمتبرع",
      requestBlood: "طلب دم طارئ",
      donorDashboard: "لوحة المتبرع",
      hospitalDashboard: "لوحة المستشفى",
      donorMatching: "البحث عن متبرعين",
      appointmentBooking: "حجز موعد",
      bloodInventory: "مخزون بنك الدم",
      notifications: "الإشعارات"
    },
    landing: {
      heroTitle: "إنقاذ الأرواح يبدأ منك",
      heroSubtitle: "منصة ذكية تربط بين المتبرعين والمستشفيات وبنوك الدم. طلبات فورية، مطابقة ذكية، وجدولة مواعيد ميسرة.",
      btnRegister: "سجل الآن كمتبرع",
      btnRequest: "طلب دم طارئ فوري",
      statsTitle: "تأثيرنا بالأرقام",
      statDonors: "متبرع نشط",
      statSaved: "حياة تم إنقاذها",
      statHospitals: "مستشفى شريك",
      statInventory: "وحدة دم متوفرة",
      urgentTitle: "طلبات عاجلة",
      urgentTicker: "عاجل: فصيلة A- مطلوبة في المستشفى المركزي. فصيلة O- مطلوبة في عيادة مريم العذراء. فصيلة B+ مطلوبة في بنك الدم الرئيسي.",
      whyTitle: "لماذا تختار منصة يسر؟",
      why1Title: "مطابقة ذكية فورية",
      why1Desc: "تنبيه المتبرعين المتوافقين في المنطقة المجاورة بمجرد تقديم طلب التبرع.",
      why2Title: "متابعة فورية للطلبات",
      why2Desc: "يمكن للمستشفيات متابعة استجابات المتبرعين وإدارة الطلبات النشطة مباشرة.",
      why3Title: "جدولة مواعيد سهلة",
      why3Desc: "احجز موعداً، وتتبع سجل تبرعاتك، واحصل على تنبيهات تذكيرية بكل يسر."
    },
    register: {
      title: "استمارة تسجيل المتبرع",
      subtitle: "انضم إلى شبكة الأبطال. أدخل بياناتك وأجب عن أسئلة الأهلية الصحية.",
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      bloodType: "فصيلة الدم",
      location: "الموقع / المدينة",
      weight: "الوزن (كجم)",
      age: "العمر (بالسنوات)",
      lastDonation: "تاريخ آخر تبرع",
      never: "لم أتبرع بالدم من قبل",
      healthTitle: "استبيان الأهلية الصحية",
      qTattoos: "هل قمت بعمل وشم أو ثقب في الجسم خلال الـ 6 أشهر الماضية؟",
      qTravel: "هل سافرت خارج البلاد خلال الـ 4 أسابيع الماضية؟",
      qSurgery: "هل خضعت لعملية جراحية كبرى خلال الـ 6 أشهر الماضية؟",
      qMedication: "هل تتناول حالياً أي أدوية بوصفة طبية؟",
      qFeelWell: "هل تشعر بصحة جيدة ونشاط اليوم؟",
      consent: "أؤكد أن المعلومات المقدمة صحيحة وأوافق على الاتصال بي للتبرع بالدم.",
      btnSubmit: "تسجيل المتبرع",
      successMsg: "تهانينا! لقد تم تسجيلك كمتبرع بنجاح.",
      errorTitle: "يرجى تصحيح الأخطاء التالية:",
      errName: "الاسم الكامل مطلوب",
      errEmail: "يرجى إدخال بريد إلكتروني صحيح",
      errPhone: "يرجى إدخال رقم هاتف صحيح",
      errBlood: "يرجى اختيار فصيلة الدم",
      errLocation: "الموقع مطلوب",
      errWeight: "يجب أن يكون الوزن 50 كجم على الأقل للتبرع",
      errAge: "يجب أن يكون عمرك بين 18 و 65 عاماً للتبرع",
      errConsent: "يجب الموافقة على شروط الإقرار"
    },
    request: {
      title: "طلب دم طارئ",
      subtitle: "أرسل طلباً عاجلاً. سيتم إخطار جميع المتبرعين المتوافقين في منطقتك فوراً.",
      patientName: "اسم المريض (اختياري)",
      hospitalName: "اسم المستشفى / العيادة",
      location: "عنوان المستشفى / المدينة",
      bloodType: "فصيلة الدم المطلوبة",
      urgency: "مستوى الخطورة والاستعجال",
      urgImmediate: "فوري (حالة حرجة)",
      urg24h: "خلال 24 ساعة",
      urgScheduled: "مجدول / بعد الجراحة",
      contactPhone: "رقم هاتف للتواصل",
      notes: "تعليمات إضافية",
      btnSubmit: "إرسال طلب الطوارئ",
      successMsg: "تم تقديم طلب الطوارئ بنجاح. وجاري إرسال إشعارات للمتبرعين المتوافقين."
    },
    donorDash: {
      title: "لوحة تحكم المتتبرع",
      welcome: "مرحباً بعودتك، {name}!",
      statusEligible: "مؤهل للتبرع بالدم حالياً",
      statusNotEligible: "التاريخ القادم للمؤهلية: {date}",
      donationStats: "تأثير تبرعاتك",
      totalDonations: "إجمالي التبرعات",
      savedLives: "أرواح ساهمت في إنقاذها",
      rewards: "الأوسمة والإنجازات",
      badgeHero: "القطرة الأولى",
      badgeHeroDesc: "أكملت أول عملية تبرع لك.",
      badgeLife: "منقذ الأرواح",
      badgeLifeDesc: "تبرعت بالدم 5 مرات أو أكثر.",
      badgeGuardian: "الملاك الحارس",
      badgeGuardianDesc: "استجبت لطلب تبرع طارئ.",
      history: "سجل التبرعات",
      date: "التاريخ",
      type: "نوع التبرع",
      units: "الحجم",
      certificate: "الشهادة",
      certDownload: "تحميل PDF"
    },
    hospitalDash: {
      title: "لوحة تحكم المستشفى",
      activeRequests: "طلبات الدم النشطة",
      addRequest: "إنشاء طلب دم طارئ",
      fulfilled: "تم تلبيته",
      pending: "جاري البحث عن متبرعين...",
      markFulfilled: "تحديد كمكتمل",
      cancelRequest: "إلغاء الطلب",
      noRequests: "لا توجد طلبات دم نشطة حالياً.",
      matchedDonors: "استجابات المتبرعين المتطابقين",
      donorName: "اسم المتبرع",
      compatibility: "التوافق",
      status: "الحالة",
      contact: "الاتصال",
      btnCall: "اتصال",
      btnMap: "عرض على الخريطة",
      responseAccepted: "مقبول وفي الطريق",
      responseArrived: "وصل / قيد التبرع"
    },
    matching: {
      title: "مطابقة المتبرعين القريبين",
      subtitle: "عرض المتبرعين المتوافقين في محيط موقع طلب الطوارئ النشط.",
      filterBlood: "تصفية توافق فصائل الدم",
      filterDistance: "نطاق المسافة: {dist} كم",
      donorsFound: "متبرع متوافق تم العثور عليه",
      mapPlaceholder: "عرض الخريطة التفاعلية (مكون تجريبي)",
      donorMarker: "{name} ({type}) - على بعد {dist}كم",
      alertStatus: "إرسال تنبيه عاجل لجميع المتبرعين المطابقين",
      btnAlert: "إرسال إشعارات الاستدعاء",
      alertDispatched: "تم إرسال الإشعارات والتنبيهات بنجاح!"
    },
    booking: {
      title: "حجز موعد للتبرع بالدم",
      subtitle: "اختر مركز التبرع المناسب، التاريخ والوقت المفضل لديك.",
      selectCenter: "اختر مركز التبرع بالدم",
      selectDate: "اختر التاريخ",
      selectSlot: "اختر الفترة الزمنية المناسبة",
      reminders: "أرسل لي تذكيراً بالموعد",
      btnBook: "تأكيد حجز الموعد",
      successMsg: "تم حجز الموعد بنجاح! تم إرسال رسالة تأكيد لبريدك الإلكتروني ورقم هاتفك.",
      details: "تفاصيل الموعد:",
      date: "التاريخ:",
      time: "الوقت:",
      center: "المركز:"
    },
    inventory: {
      title: "مخزون بنك الدم الرئيسي",
      subtitle: "مستويات المخزون الحالية لفصائل الدم في المخازن المركزية.",
      bloodType: "فصيلة الدم",
      stockLevel: "مستوى المخزون",
      status: "حالة المخزون",
      actions: "الإجراءات",
      critical: "نقص حرج",
      adequate: "كافٍ",
      optimal: "مثالي",
      btnOrder: "طلب شحنة إمدادات",
      shortageAlert: "تنبيه: مخزون فصيلتي O- و A- أقل من المستوى الحرج 20%. ننصح بالتبرع العاجل."
    },
    notifications: {
      title: "تنبيهات الطوارئ",
      noNotifications: "لا توجد إشعارات جديدة.",
      urgentAlert: "عاجل: حالة تتطلب فصيلة {type} تحتاج إلى مساعدة فورية في {hospital}.",
      bookingConfirm: "تم تأكيد موعدك بتاريخ {date} في تمام الساعة {time}.",
      markRead: "تحديد الكل كمقروء"
    }
  }
};

export const LanguageProvider = ({ children }) => {
  // Try to read default language, fallback to English
  const [locale, setLocale] = useState(() => {
    return localStorage.getItem('yusr-locale') || 'en';
  });

  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
    localStorage.setItem('yusr-locale', locale);
  }, [locale, dir]);

  // Nested translation helper, e.g. t('nav.home')
  const t = (keyStr, placeholders = {}) => {
    const keys = keyStr.split('.');
    let value = translations[locale];
    
    for (const key of keys) {
      if (value && value[key] !== undefined) {
        value = value[key];
      } else {
        // Fallback to English if translation is missing
        let fallbackVal = translations['en'];
        for (const fKey of keys) {
          if (fallbackVal && fallbackVal[fKey] !== undefined) {
            fallbackVal = fallbackVal[fKey];
          } else {
            fallbackVal = null;
            break;
          }
        }
        return fallbackVal || keyStr;
      }
    }

    if (typeof value === 'string') {
      let result = value;
      Object.entries(placeholders).forEach(([k, v]) => {
        result = result.replace(`{${k}}`, v);
      });
      return result;
    }

    return value || keyStr;
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, dir, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
