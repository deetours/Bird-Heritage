import type { PlateId } from "./config";

export const NAV_LINKS = [
  { href: "#rooms", label: "ठहरना" },
  { href: "#experiences", label: "अनुभव" },
  { href: "#reach", label: "पहुँचना" },
  { href: "#faq", label: "सवाल" },
] as const;

export const NAV_CTA = "पूछें";

export const HERO_COPY = {
  eyebrow: "SAINJ VALLEY · KULLU · HIMACHAL",
  line1: "देवदारों के पार,",
  line2: "एक पहाड़ी घर।",
  sub: "बर्ड हेरिटेज होमस्टे — सैंज घाटी की धुंध, घर का बना खाना और Shangarh के जंगल-मैदान। यहाँ आप मेहमान नहीं, घर के सदस्य हैं।",
  ctaPrimary: "WhatsApp पर पूछें",
  ctaSecondary: "कमरे देखें",
} as const;

export const TRUST_STRIP = [
  { icon: "users" as const, label: "परिवार द्वारा संचालित" },
  { icon: "bed" as const, label: "4 कमरे" },
  { icon: "meal" as const, label: "घर का बना खाना" },
  { icon: "mountain" as const, label: "पहाड़-मुखी खिड़कियाँ" },
] as const;

export const ROOMS_COPY = {
  eyebrow: "THE STAY · ठहरना",
  title: "तीन कमरे, एक जैसा अपनापन",
  sub: "हर कमरे में असली लकड़ी, गर्म बिस्तर और खिड़की में पहाड़। दर में नाश्ता शामिल — बाकी बात WhatsApp पर, साफ़-साफ़।",
  sampleNote: "नमूना दरें — मालिक की असली दरें यहीं दिखेंगी। कोई छिपा शुल्क नहीं।",
  cta: "इस कमरे के लिए पूछें",
} as const;

export const ROOM_DECK_OVERRIDES: Record<
  "deodar" | "meadow" | "loft",
  {
    nameHi: string;
    nameEn: string;
    capacity: string;
    bed: string;
    perks: string[];
    captionHi: string;
  }
> = {
  deodar: {
    nameHi: "देवदार कक्ष",
    nameEn: "DEODAR ROOM",
    capacity: "2 मेहमान",
    bed: "डबल बेड",
    perks: ["घाटी-मुखी खिड़की", "गर्म पानी", "नाश्ता शामिल", "चाय-बैठक"],
    captionHi: "खिड़की में पहाड़",
  },
  meadow: {
    nameHi: "घास-मैदान कक्ष",
    nameEn: "MEADOW ROOM",
    capacity: "2–3 मेहमान",
    bed: "ट्विन बेड",
    perks: ["निजी बालकनी", "गर्म पानी", "नाश्ता शामिल", "धूप-भरी बैठक"],
    captionHi: "शाम की बालकनी",
  },
  loft: {
    nameHi: "परिवार मचान",
    nameEn: "FAMILY LOFT",
    capacity: "4–5 मेहमान",
    bed: "लकड़ी का मचान",
    perks: ["साझा बैठक-कक्ष", "गर्म पानी", "नाश्ता शामिल", "बच्चों के लिए खुला"],
    captionHi: "काष्ठ-कुणी घर",
  },
};

export interface ExperienceItem {
  id: string;
  tag: string;
  title: string;
  body: string;
  captionHi: string;
  plateId: PlateId;
  photoSlot: string;
  plateCode: string;
}

export const EXPERIENCES_HEAD = {
  eyebrow: "FIELD NOTES · अनुभव",
  title: "कमरे से बाहर जो मिलता है, वही असली ठहरना है",
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "mist",
    tag: "MORNING · चाय के साथ",
    title: "सुबह की धुंध",
    body: "खिड़की खुलती है तो सामने देवदार और घाटी पर चादर जैसी धुंध। चाय यहीं, बैठक में — अख़बार की जगह पहाड़।",
    captionHi: "सुबह, घाटी पर धुंध",
    plateId: "dawn-ridge",
    photoSlot: "/photos/hero.jpg",
    plateCode: "01",
  },
  {
    id: "food",
    tag: "रसोई · स्थानीय स्वाद",
    title: "घर का खाना",
    body: "सिद्दू, पतंदे, राजमा-चावल — जो घर में बनता है, वही मेज़ पर आता है। बस पहले बता दीजिए, तैयार मिलेगा।",
    captionHi: "सिद्दू और थाली",
    plateId: "thali",
    photoSlot: "/photos/food.jpg",
    plateCode: "06",
  },
  {
    id: "shangarh",
    tag: "दिन-भ्रमण",
    title: "Shangarh के मैदान",
    body: "घास के खुले मैदान, लकड़ी का पुराना मंदिर और देवदार की कतारें। गाड़ी से थोड़ी दूर, पैदल घूमने लायक।",
    captionHi: "देवदार की राह",
    plateId: "forest-path",
    photoSlot: "/photos/valley.jpg",
    plateCode: "05",
  },
  {
    id: "stars",
    tag: "रात · अलाव",
    title: "तारों वाली रात",
    body: "शहर की रोशनी से दूर, साफ़ रात में आकाशगंगा तक दिखती है। गरम कंबल, अलाव की जगह और धीमी बातचीत।",
    captionHi: "शाम की बालकनी",
    plateId: "terrace-dusk",
    photoSlot: "/photos/room-meadow.jpg",
    plateCode: "04",
  },
];

export const PULL_QUOTE = {
  prefix: "यहाँ आप मेहमान नहीं,",
  highlight: "घर के सदस्य",
  suffix: "हैं।",
} as const;

export const SKETCHBOOK_COPY = {
  eyebrow: "SKETCHBOOK · घाटी की झलकियाँ",
  hint: "→ खिसकाएँ",
} as const;

export const SKETCHBOOK_PLATES: {
  id: string;
  plateId: PlateId;
  photoSlot: string;
  captionHi: string;
  plateCode: string;
}[] = [
  { id: "sk-1", plateId: "dawn-ridge", photoSlot: "/photos/hero.jpg", captionHi: "सुबह, घाटी पर धुंध", plateCode: "01" },
  { id: "sk-2", plateId: "kath-kuni-house", photoSlot: "/photos/room-loft.jpg", captionHi: "काष्ठ-कुणी घर", plateCode: "02" },
  { id: "sk-3", plateId: "forest-path", photoSlot: "/photos/valley.jpg", captionHi: "देवदार की राह", plateCode: "05" },
  { id: "sk-4", plateId: "thali", photoSlot: "/photos/food.jpg", captionHi: "सिद्दू और थाली", plateCode: "06" },
  { id: "sk-5", plateId: "terrace-dusk", photoSlot: "/photos/room-meadow.jpg", captionHi: "शाम की बालकनी", plateCode: "04" },
  { id: "sk-6", plateId: "room-window", photoSlot: "/photos/room-deodar.jpg", captionHi: "खिड़की में पहाड़", plateCode: "03" },
];

export const REACH_COPY = {
  eyebrow: "GETTING HERE · पहुँचना",
  title: "रास्ता आसान है — आख़िरी मोड़ हम बता देंगे",
  stamp: "सांकेतिक · NOT TO SCALE",
  cta: "रास्ते की मदद चाहिए? WhatsApp करें",
  steps: [
    {
      step: "01",
      icon: "bus" as const,
      title: "दिल्ली / चंडीगढ़ → Aut",
      body: "रात की बस या अपनी कार — मंडी होते हुए Aut टनल तक।",
    },
    {
      step: "02",
      icon: "car" as const,
      title: "Aut → सैंज",
      body: "टनल के बाद सैंज मोड़। लोकल टैक्सी/बस से घाटी में प्रवेश।",
    },
    {
      step: "03",
      icon: "pin" as const,
      title: "सैंज → घर",
      body: "Shangarh मार्ग पर देवदारों के बीच। आख़िरी रास्ता हम फ़ोन पर बता देते हैं।",
    },
  ],
} as const;

export const GUESTBOOK_COPY = {
  eyebrow: "GUEST BOOK · मेहमानों की बात",
  title: "जो रुकते हैं, वही बताते हैं",
  note: "नमूना समीक्षाएँ — लाइव होने पर असली मेहमानों की Google समीक्षाएँ यहाँ जुड़ेंगी।",
} as const;

export const GUESTBOOK_QUOTES = [
  {
    id: "gb-1",
    tag: "SAMPLE",
    quote: "सुबह खिड़की से देवदार और धुंध देखकर लगा कि सही जगह चुन ली। घर जैसा खाना और बिल्कुल शांत माहौल।",
    author: "अंकित · दिल्ली",
    stay: "देवदार कक्ष · 3 रातें",
  },
  {
    id: "gb-2",
    tag: "SAMPLE",
    quote: "कोई दिखावा नहीं, कोई होटल जैसी औपचारिकता नहीं। शंगड़ के मैदान और शाम की चाय बहुत याद आएँगे।",
    author: "श्रेया · पुणे",
    stay: "घास-मैदान कक्ष · 3 रातें",
  },
  {
    id: "gb-3",
    tag: "SAMPLE",
    quote: "सिर्फ़ दो दिन के लिए आए थे, पर बच्चों को आँगन और घर का खाना इतना भाया कि एक दिन और रुक गए।",
    author: "मेहरा परिवार · चंडीगढ़",
    stay: "परिवार मचान · 4 रातें",
  },
] as const;

export const FAQ_COPY = {
  eyebrow: "FAQ · सवाल-जवाब",
  title: "पूछने से पहले, जवाब यहीं",
  sideText: "और कुछ पूछना है? सीधे WhatsApp पर पूछिए — जवाब में दर, उपलब्धता और रास्ता, सब साफ़ मिलेगा।",
  sideCta: "अभी पूछें",
} as const;

export const FAQ_ITEMS = [
  {
    id: "faq-reach",
    q: "यहाँ पहुँचना कितना आसान है? क्या गाड़ी घर तक आती है?",
    a: "Aut टनल से सैंज होते हुए पक्की पहाड़ी सड़क है। सामान्य कार आराम से आती है। अगर आप बस से आ रहे हैं तो Aut या सैंज से स्थानीय टैक्सी का इंतज़ाम हम करवा देते हैं।",
  },
  {
    id: "faq-food",
    q: "खाने में क्या मिलता है? क्या बाहर जाना पड़ता है?",
    a: "घर की रसोई में ही ताज़ा और सादा खाना बनता है — सुबह का नाश्ता कमरे के किराए में शामिल है। दोपहर/रात के खाने के लिए पहले बता दें ताकि परिवार के साथ ताज़ा बन जाए।",
  },
  {
    id: "faq-kids",
    q: "क्या परिवार और छोटे बच्चों के लिए यह जगह ठीक है?",
    a: "हाँ, परिवार मचान विशेष रूप से परिवारों के लिए है। खुला आँगन, शांत वातावरण और घर का सादा खाना बच्चों के लिए बिल्कुल अनुकूल है।",
  },
  {
    id: "faq-network",
    q: "मोबाइल नेटवर्क और इंटरनेट कैसा चलता है?",
    a: "ईमानदार बात: घाटी में नेटवर्क मध्यम (medium) रहता है। मुख्य कंपनियों का 4G कॉल और सामान्य काम के लिए चल जाता है, लेकिन भारी वीडियो कॉल के लिए भरोसा न करें — यह जगह थोड़ा रुकने के लिए है।",
  },
  {
    id: "faq-booking",
    q: "बुकिंग कैसे पक्की होती है और कितना advance लगता है?",
    a: "कोई लंबा ऑनलाइन फॉर्म नहीं। WhatsApp पर तारीख़ और कमरा पूछें — उपलब्धता की पुष्टि होने पर 30% advance से कमरा पक्का होता है, शेष आगमन पर।",
  },
] as const;

export const FOOTER_COPY = {
  craftedBy: "CRAFTED BY GIRIVAH · हिमाचल में, हिमाचल के लिए",
  stickyFrom: "FROM ₹1,800/रात",
  stickyCta: "WhatsApp पर पूछें",
} as const;

export const ENQUIRY_COPY = {
  title: "ठहरने की पूछताछ",
  sub: "यह डेमो है — आपका संदेश नीचे रजिस्टर में तुरंत दिखेगा।",
  previewLabel: "WhatsApp पर यही message जाएगा",
  submitBtn: "पूछताछ भेजें",
  successTitle: "पूछताछ दर्ज हो गई ✓",
  honestLine: "असली साइट पर यही message सीधे मालिक के WhatsApp पर जाएगा।",
  studioBtn: "Studio रजिस्टर में देखें →",
  copyBtn: "संदेश कॉपी करें",
} as const;

export const HISAB_COPY = {
  eyebrow: "HISAB · दलाल का हिसाब",
  title: "कमीशन बचाओ, सीधा कमरा भरो",
  breakevenTitle: "शुरुआती लागत की भरपाई",
  breakevenSub: "सीधी बुकिंग से इतनी रातों में सिस्टम की कीमत निकल आती है",
  chartTitle: "12 महीने की संचयी तस्वीर",
  chartMaintLabel: "देखरेख घटाकर",
  disclaimer: "यह समझाने का उदाहरण है, बुकिंग की गारंटी नहीं।",
  zeroHint: "दर लागत से कम या बराबर है",
  zeroBookingsHint: "महीने की बुकिंग शून्य है",
  milestonesTitle: "भुगतान के 3 चरण (50% / 30% / 20%)",
  milestoneLabels: [
    "शुरुआत पर (50%)",
    "साइट व Google तैयार होने पर (30%)",
    "लाइव और ट्रेनिंग के बाद (20%)",
  ],
} as const;

export const GOOGLE_CHECKLIST_ITEMS = [
  { id: "gbp-1", label: "Bird Heritage Homestay नाम से नया Google Business Profile बनाना" },
  { id: "gbp-2", label: "मालिक के फ़ोन नंबर पर OTP / वीडियो से सत्यापन" },
  { id: "gbp-3", label: "सटीक पिन (Sainj Valley · Shangarh रोड) मैप पर लगाना" },
  { id: "gbp-4", label: "सही श्रेणी चुनना: Homestay / Bed & Breakfast" },
  { id: "gbp-5", label: "6 असली और साफ़ फ़ोटो अपलोड करना (कमरे, खाना, बाहर का दृश्य)" },
  { id: "gbp-6", label: "चेक-इन / चेक-आउट समय और संपर्क नंबर जोड़ना" },
  { id: "gbp-7", label: "सीधी वेबसाइट लिंक (birdheritage...) जोड़ना ताकि कमीशन न कटे" },
  { id: "gbp-8", label: "पहले 5 मेहमानों से ईमानदार Google रिव्यू लेने का आसान लिंक" },
  { id: "gbp-9", label: "हर रिव्यू का विनम्र जवाब देने का तरीका सिखाना" },
  { id: "gbp-10", label: "पूरे खाते का पूर्ण स्वामित्व मालिक के Google खाते में सौंपना" },
] as const;

export const GOOGLE_HONESTY = {
  title: "Google रैंक की सच्चाई (कोई झूठा वादा नहीं)",
  body: "कोई भी व्यक्ति Google पर #1 रैंक की गारंटी नहीं दे सकता। Google तीन बातों पर दिखाता है: प्रासंगिकता (सही जानकारी), दूरी (खोजने वाले से नज़दीकी), और साख (असली फ़ोटो व रिव्यू)। हमारा काम आपकी प्रोफ़ाइल को साफ़, पूरा और भरोसेमंद बनाना है।",
  sampleReviews: [
    {
      author: "संदीप ठाकुर",
      rating: "5.0 ★",
      tag: "SAMPLE",
      text: "सैंज घाटी में बिल्कुल घर जैसा अनुभव। खाना और साफ़ कमरे बहुत अच्छे थे।",
    },
    {
      author: "मेघा जोशी",
      rating: "4.8 ★",
      tag: "SAMPLE",
      text: "शोर-शराबे से दूर शांत जगह। खिड़की से सुबह का नज़ारा यादगार रहा।",
    },
  ],
} as const;

export interface PlaybookStep {
  id: string;
  stepNum: string;
  title: string;
  goal: string;
  talkLine: string;
}

export const PLAYBOOK_STEPS_SEED: PlaybookStep[] = [
  {
    id: "pb-1",
    stepNum: "01",
    title: "चाय और दलाल की बात (बिना PDF)",
    goal: "सहानुभूति बनाना — वेबसाइट नहीं, अपनी दुकान और कमीशन की बात।",
    talkLine:
      "“भाई जी, अभी कमरा ₹2,200 में जाता है तो Booking.com या एजेंट ₹400 सीधे काट लेता है। साल में हज़ारों रुपये बाहर जाते हैं। यह सिस्टम आपकी अपनी दुकान है — खाते, domain, डेटा सब आपके नाम।”",
  },
  {
    id: "pb-2",
    stepNum: "02",
    title: "लाइव प्रमाण दिखाएँ (Off The Trail)",
    goal: "भरोसा दिलाना कि यह हवा में बात नहीं, पहले से चलता हुआ काम है।",
    talkLine:
      "“यह देखिए Off The Trail (girivah.com) — यहीं पास का लाइव काम है। इसी तरह आपका Bird Heritage भी साफ़ और असली दिखेगा।”",
  },
  {
    id: "pb-3",
    stepNum: "03",
    title: "फ़ोन उनके हाथ में दें — कमरा दिखाएँ",
    goal: "उन्हें मेहमान की नज़र से अपनी साइट महसूस कराना।",
    talkLine:
      "“आप खुद मेहमान बनकर देखिए — क्या कोई बाहर से आने वाला इसे आसानी से समझ पाएगा? बस कमरा देखा, और नीचे WhatsApp पर पूछ लिया।”",
  },
  {
    id: "pb-4",
    stepNum: "04",
    title: "जादुई पल: उनसे खुद पूछताछ भरवाएँ",
    goal: "अमूर्त को ठोस बनाना — उनका अपना नाम रजिस्टर में दिखना।",
    talkLine:
      "“यहाँ अपना नाम डालकर भेजें… अब ऊपर Studio बटन दबाएँ। देखिए, आपका संदेश सबसे ऊपर आ गया। जवाब देने के लिए लिखना भी नहीं — बस कॉपी दबाएँ, हाँ या ना बोलें।”",
  },
  {
    id: "pb-5",
    stepNum: "05",
    title: "Google + दलाल का हिसाब (उनके अपने दाम पर)",
    goal: "उन्हें खुद अपने मुँह से '12 रातें' पढ़ने देना।",
    talkLine:
      "“आप अपने कमरे का असली रेट यहाँ खिसकाएँ… देखिए, 12 रातों की सीधी बुकिंग में पूरा खर्च निकल आता है। और साल भर का कमीशन लगभग इसी सिस्टम की कीमत के बराबर है।”",
  },
  {
    id: "pb-6",
    stepNum: "06",
    title: "आसान शुरुआत: 50/30/20 और फ़ोटो लेना",
    goal: "पैसा या फ़ोटो — आज एक ठोस कदम तय करना।",
    talkLine:
      "“पूरा पैसा एक साथ नहीं — शुरुआत ₹10,000 (50%) से, काम दिखने पर 30%, और लाइव होने के बाद 20%। आज अगर आप सिर्फ़ 6 फ़ोटो और पक्की दरें दे दें, तो हम कल से काम शुरू कर सकते हैं।”",
  },
];

export const PLAYBOOK_OBJECTIONS = [
  {
    id: "obj-price",
    q: "“₹20,000 अभी ज़्यादा लग रहे हैं / इतना बजट नहीं है।”",
    a: "“सही बात है, एक बार में बड़ा लगता है। पर हिसाब देखिए — ₹2,200 की दर से सिर्फ़ 12 रातों की सीधी बुकिंग में यह पूरा पैसा वापस आ जाता है। और साल में जो ₹19,000 के आसपास कमीशन बाहर जाता, वह आपके पास बचता है। चाहें तो ₹15,000 वाले बेसिक से भी शुरू कर सकते हैं।”",
  },
  {
    id: "obj-nephew",
    q: "“मेरा भतीजा / जानने वाला सस्ते में वेबसाइट बना देगा।”",
    a: "“बिलकुल, पेज तो कोई भी बना सकता है। लेकिन यहाँ सिर्फ़ पेज नहीं — आपकी Google प्रोफ़ाइल, सीधा WhatsApp संदेश, यह पूछताछ रजिस्टर, और आपका पूरा नियंत्रण एक साथ जुड़ा है। पेज बनाकर छोड़ देना अलग है, बुकिंग का रास्ता बनाना अलग।”",
  },
  {
    id: "obj-guarantee",
    q: "“इसकी क्या गारंटी है कि इससे बुकिंग आएँगी ही?”",
    a: "“कोई भी ईमानदार आदमी बुकिंग की झूठी गारंटी नहीं दे सकता — यह आपके इलाके, मौसम और सेवा पर भी निर्भर है। मैं मैकेनिक हूँ, गाड़ी आपकी है: इंजन, सड़क और चाबी सब आपके नाम दूँगा ताकि बाहर से आने वाला मेहमान सीधे आप तक पहुँच सके।”",
  },
] as const;

export const COLLECT_LIST_ITEMS = [
  { id: "col-1", label: "6 असली फ़ोटो (बाहर का घर, 3 कमरे, खाना, घाटी)" },
  { id: "col-2", label: "हर कमरे की पक्की दरें (सीज़न / ऑफ-सीज़न)" },
  { id: "col-3", label: "WhatsApp नंबर (जिस पर बुकिंग संदेश आएँगे)" },
  { id: "col-4", label: "चेक-इन / चेक-आउट समय व घर के नियम" },
  { id: "col-5", label: "30% advance लेने का UPI / बैंक विवरण" },
  { id: "col-6", label: "Google खाते का ईमेल (स्वामित्व ट्रांसफर के लिए)" },
] as const;

export const DIRECTION_DATA = {
  conceptTitle: "काष्ठ-कुणी Field Journal",
  conceptSub: "“आपके घर की अपनी, छपी हुई किताब — इंटरनेट पर।”",
  palette: [
    { name: "Paper (Canvas)", token: "paper", hex: "#F6F1E6", role: "मुख्य पृष्ठभूमि (~60%)" },
    { name: "Paper Light", token: "paper-light", hex: "#FBF8F0", role: "कार्ड और इनपुट" },
    { name: "Pine 800", token: "pine-800", hex: "#1F3D2B", role: "मुख्य बटन और पहचान (~30%)" },
    { name: "Pine 950", token: "pine-950", hex: "#10231A", role: "Studio हेडर और फ़ुटर" },
    { name: "Terra 600", token: "terra-600", hex: "#B34E22", role: "एकमात्र आकर्षण रंग (~10%)" },
    { name: "Terra 700", token: "terra-700", hex: "#9C431D", role: "कीमतें और टेक्स्ट ज़ोर" },
    { name: "Gold 400", token: "gold-400", hex: "#E7BC63", role: "केवल गहरे रंग पर चमक" },
    { name: "Ink", token: "ink", hex: "#20261F", role: "देवदार-काला मुख्य टेक्स्ट" },
  ],
  principles: [
    "प्रदर्शन नहीं, अवलोकन — हर सेक्शन शांत और वास्तविक दिखे।",
    "एक समय में एक ही चमकता रंग (Terracotta) — बाकी कागज़ और देवदार।",
    "कमज़ोर फ़ोटो को खींचने के बजाय हाथ से बनी प्लेट (Plate) दिखाएँ।",
    "100% ईमानदारी — हर नमूना डेटा पर SAMPLE टैग और डेमो पट्टी।",
    "स्थिरता नियम है — पढ़ते समय कुछ भी न हिले; गति केवल दिशा या पुष्टि दे।",
    "आवाज़ (Audio) बिल्कुल नहीं — मीटिंग के कमरे में शालीनता।",
    "हर खाता, डोमेन और डेटा हमेशा मालिक के नाम।",
  ],
  antiRefs: [
    "केंद्रित हीरो + तीन बराबर आइकन कार्ड (AI टेम्पलेट ढाँचा)",
    "बैंगनी/नीला ग्रेडिएंट, ग्लासमॉर्फ़िज़्म या नियॉन रंग",
    "स्टॉक होटल फ़ोटो या नकली लक्ज़री दावे",
    "नकली काउंटडाउन, झूठी तात्कालिकता या मनगढ़ंत समीक्षाएँ",
    "आइकन की जगह इमोजी का इस्तेमाल",
  ],
} as const;
