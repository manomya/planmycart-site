/* PlanMyCart — English / Hindi toggle.
   Translates the page in place from a fixed dictionary, so the HTML stays
   readable and English remains the source of truth. The choice is remembered
   across pages in localStorage. */
(() => {
  const STORAGE_KEY = "pmc-lang";
  const root = document.documentElement;

  // Every visible string on the five pages. Keys are the exact English text.
  const DICT = {
    "Skip to content": "सामग्री पर जाएँ",
    "For customers": "ग्राहकों के लिए",
    "For shops": "दुकानों के लिए",
    "How it works": "यह कैसे काम करता है",
    "Book a demo": "डेमो बुक करें",
    "Questions": "सवाल",
    "Privacy": "प्राइवेसी",
    "Terms": "शर्तें",
    "Contact": "संपर्क",
    "Sitemap": "साइटमैप",
    "Home": "होम",
    "The app": "ऐप",
    "Why shops join": "दुकानें क्यों जुड़ती हैं",
    "Email us": "हमें ईमेल करें",
    "Mon to Fri, 10am to 7pm": "सोम से शुक्र, सुबह 10 से शाम 7 बजे",
    "Back to top": "ऊपर जाएँ",
    "© 2026 PlanMyCart. All rights reserved.": "© 2026 PlanMyCart. सर्वाधिकार सुरक्षित।",

    /* ---------- home ---------- */
    "Shop local.": "लोकल से खरीदें।",
    "Sell local.": "लोकल में बेचें।",
    "Customers say what they need. Shops within 5 km reply with a price. It is the same app from both sides of the counter. Pick yours.":
      "ग्राहक बताते हैं कि उन्हें क्या चाहिए। 5 किमी के भीतर की दुकानें कीमत भेजती हैं। यह एक ही ऐप है, काउंटर के दोनों तरफ से। अपनी तरफ चुनें।",
    "Ask all the shops at once.": "सारी दुकानों से एक साथ पूछें।",
    "Write what you need, add a photo, and choose how far to ask. Shops that have it reply.":
      "जो चाहिए वह लिखें, फोटो जोड़ें, और तय करें कि कितनी दूर तक पूछना है। जिन दुकानों में वह सामान है, वे जवाब देती हैं।",
    "Open the customer page": "ग्राहक पेज खोलें",
    "See the request before the phone rings.": "फोन बजने से पहले रिक्वेस्ट देखें।",
    "Requests from your area show up right away. Send a price from your own stock. You keep the sale.":
      "आपके इलाके की रिक्वेस्ट तुरंत दिखती हैं। अपने स्टॉक से कीमत भेजें। बिक्री आपकी रहती है।",
    "Open the shop page": "दुकान पेज खोलें",
    "Kinds of shop": "दुकानों के प्रकार",
    "Normal distance": "आम दूरी",
    "5 km, up to 20 km": "5 किमी, 20 किमी तक",
    "App": "ऐप",
    "Android for now": "अभी सिर्फ Android",
    "Payment": "भुगतान",
    "Straight to the shop": "सीधे दुकान को",
    "How a request works": "रिक्वेस्ट कैसे चलती है",
    "Four steps. Both sides see the request at the same time.":
      "चार कदम। दोनों तरफ वालों को रिक्वेस्ट एक साथ दिखती है।",
    "A customer asks": "ग्राहक पूछता है",
    "The item, a photo, a category, how far to ask (1 to 20 km), and when it is needed: today or in two to three days.":
      "सामान, एक फोटो, कैटेगरी, कितनी दूर तक पूछना है (1 से 20 किमी), और कब चाहिए: आज या दो-तीन दिन में।",
    "Shops nearby see it": "आसपास की दुकानें देखती हैं",
    "It appears right away for every shop in that distance, with the distance and the category.":
      "उस दूरी की हर दुकान को यह तुरंत दिखती है, दूरी और कैटेगरी के साथ।",
    "A shop sends a price": "दुकान कीमत भेजती है",
    "The shopkeeper messages the customer on WhatsApp with the brand or a close match, how many, and the price.":
      "दुकानदार ग्राहक को व्हाट्सएप पर ब्रांड या उससे मिलता-जुलता सामान, कितने पीस, और कीमत भेजता है।",
    "The customer picks one": "ग्राहक एक चुनता है",
    "They reply to one shop and finish pickup or delivery with it. The other shops do not hear back.":
      "वह एक दुकान को जवाब देता है और उसी के साथ पिकअप या डिलीवरी पूरी करता है। बाकी दुकानों को जवाब नहीं जाता।",
    "Pick your side and see how it works.": "अपनी तरफ चुनें और देखें कि यह कैसे काम करता है।",
    "Tell us which side you are on and we will show you a live request.":
      "बताएँ आप किस तरफ हैं, हम आपको एक लाइव रिक्वेस्ट दिखाएँगे।",

    /* ---------- customers ---------- */
    "One request.": "एक रिक्वेस्ट।",
    "Every shop": "हर दुकान",
    "nearby.": "आसपास।",
    "Tell us what you need, add a photo (optional), and nearby shops message you on WhatsApp with their price and availability. Then choose the best option for you.":
      "जो चाहिए वह बताएँ, चाहें तो फोटो जोड़ें, और आसपास की दुकानें आपको व्हाट्सएप पर कीमत और उपलब्धता भेजेंगी। फिर अपने लिए सबसे अच्छा विकल्प चुनें।",
    "See how a request works": "देखें रिक्वेस्ट कैसे चलती है",
    "See how it works": "देखें यह कैसे काम करता है",
    "Four steps, and no calling five shops to ask who has it.":
      "चार कदम, और पाँच दुकानों को फोन करके पूछने की ज़रूरत नहीं कि किसके पास है।",
    "Say what you need": "बताएँ आपको क्या चाहिए",
    "Name the item. Add a photo of the packet or the model. Pick a category and how far to ask: 1 to 20 km. Say when you need it: today or in two to three days.":
      "सामान का नाम लिखें। पैकेट या मॉडल की फोटो जोड़ें। कैटेगरी चुनें और तय करें कि कितनी दूर तक पूछना है: 1 से 20 किमी। बताएँ कब चाहिए: आज या दो-तीन दिन में।",
    "It shows up right away for every shop in that distance, with your distance and the category.":
      "उस दूरी की हर दुकान को यह तुरंत दिखती है, आपकी दूरी और कैटेगरी के साथ।",
    "The shopkeeper messages you on WhatsApp": "दुकानदार आपको व्हाट्सएप पर मैसेज करता है",
    "The shopkeeper who has it sends you a message on WhatsApp with the brand or a close match, how many, and the price. Pickup or delivery is decided in the same chat, not in the app.":
      "जिस दुकानदार के पास सामान है, वह आपको व्हाट्सएप पर ब्रांड या उससे मिलता-जुलता सामान, कितने पीस, और कीमत लिखकर भेजता है। पिकअप या डिलीवरी उसी चैट में तय होती है, ऐप में नहीं।",
    "Pick one shop": "एक दुकान चुनें",
    "Reply to the shop you want and agree on pickup or delivery in that chat. The other shops do not hear back.":
      "जिस दुकान से लेना है उसे जवाब दें और उसी चैट में पिकअप या डिलीवरी तय करें। बाकी दुकानों को जवाब नहीं जाता।",
    "What you can ask for": "आप क्या माँग सकते हैं",
    "Shops list common items in a catalogue. Ask for anything else with a request. One rule: PlanMyCart does not list meat, fish or any kind of flesh.":
      "दुकानें आम सामान कैटलॉग में दिखाती हैं। बाकी कुछ भी रिक्वेस्ट से माँगें। एक नियम: PlanMyCart मीट, मछली या किसी भी तरह का मांस नहीं दिखाता।",
    "25 kinds of shop": "25 तरह की दुकानें",
    "Kirana and chemist shops, gyms, clinics, salons and repair shops, each showing how far it is.":
      "किराना और केमिस्ट की दुकानें, जिम, क्लिनिक, सैलून और रिपेयर की दुकानें, हर एक के साथ उसकी दूरी।",
    "Prices from the shop": "कीमत दुकान से",
    "Each shop's catalogue shows its own prices, pack sizes, stock, rating and usual delivery time.":
      "हर दुकान का कैटलॉग अपनी कीमत, पैक साइज़, स्टॉक, रेटिंग और आम डिलीवरी का समय दिखाता है।",
    "If the item is not listed": "अगर सामान लिस्ट में नहीं है",
    "Send a photo of the packet or the model. The shop replies with the exact item or the closest one it has.":
      "पैकेट या मॉडल की फोटो भेजें। दुकान वही सामान या उसके सबसे करीब वाला सामान बताकर जवाब देती है।",
    "Replies on WhatsApp": "जवाब व्हाट्सएप पर",
    "Each shop that has the item messages you its price and terms. Reply to one shop and keep the rest as backup.":
      "जिस दुकान के पास सामान है वह आपको अपनी कीमत और शर्तें भेजती है। एक दुकान को जवाब दें और बाकी को बैकअप रखें।",
    "Why this is easier than calling shops": "दुकानों को फोन करने से यह क्यों आसान है",
    "Four reasons, from the customer's side.": "चार वजहें, ग्राहक की तरफ से।",
    "One request, not five calls": "एक रिक्वेस्ट, पाँच फोन नहीं",
    "Your request reaches every shop in the distance at the same time.":
      "आपकी रिक्वेस्ट उस दूरी की हर दुकान तक एक साथ पहुँचती है।",
    "Answers from the shop": "जवाब दुकान से",
    "The price comes from the shop's own stock, with how many it has and its terms.":
      "कीमत दुकान के अपने स्टॉक से आती है, साथ में कितने पीस हैं और उसकी शर्तें।",
    "You choose": "चुनना आपका",
    "Reply to the shop you want on WhatsApp. The others stay as backup.":
      "जिस दुकान से लेना है उसे व्हाट्सएप पर जवाब दें। बाकी बैकअप रहती हैं।",
    "You deal with the shop": "लेन-देन दुकान से",
    "You agree on pickup or delivery with the shop and pay the shop directly. No payment app and no delivery company in between.":
      "पिकअप या डिलीवरी आप दुकान के साथ तय करते हैं और दुकान को सीधे पैसे देते हैं। बीच में कोई पेमेंट ऐप या डिलीवरी कंपनी नहीं।",

    /* ---------- questions shared by both sides ---------- */
    "Common questions": "आम सवाल",
    "Do I need to install an app?": "क्या मुझे ऐप इंस्टॉल करना होगा?",
    "Yes. The app is on the Play Store for Android. An iPhone version is coming once our Apple developer account is ready.":
      "हाँ। ऐप Android के लिए Play Store पर है। हमारा Apple डेवलपर अकाउंट तैयार होते ही iPhone वर्जन भी आएगा।",
    "How do I pay?": "पैसे कैसे दूँ?",
    "Pay the shop directly, at the counter or when you get the item. The app does not take payments.":
      "दुकान को सीधे दें, काउंटर पर या सामान मिलने पर। ऐप पैसे नहीं लेता।",
    "What if I do not know the exact brand?": "अगर सही ब्रांड न पता हो तो?",
    "Describe the item and add a photo of the packet or the model. The shop that has it replies on WhatsApp with the exact match or the closest one.":
      "सामान बताएँ और पैकेट या मॉडल की फोटो जोड़ें। जिस दुकान के पास वह है, वह व्हाट्सएप पर सही सामान या उसके सबसे करीब वाला बताती है।",
    "How far does a request travel?": "रिक्वेस्ट कितनी दूर तक जाती है?",
    "You choose 1, 3, 5, 10 or 20 km. The default is 5 km. Each shop's distance is shown on the request.":
      "आप 1, 3, 5, 10 या 20 किमी चुनते हैं। डिफ़ॉल्ट 5 किमी है। रिक्वेस्ट पर हर दुकान की दूरी दिखती है।",
    "Can I look at a shop without asking?": "क्या बिना पूछे दुकान देख सकते हैं?",
    "Yes. Shop pages show the catalogue, prices, stock, rating and delivery time. If the item is listed, message the shop on WhatsApp about it.":
      "हाँ। दुकान के पेज पर कैटलॉग, कीमत, स्टॉक, रेटिंग और डिलीवरी का समय दिखता है। अगर सामान लिस्ट में है, तो दुकान को व्हाट्सएप पर मैसेज करें।",
    "What happens after I pick a shop?": "दुकान चुनने के बाद क्या होता है?",
    "You and the shop finish the order together, in the app or on WhatsApp, including the address and the time.":
      "आप और दुकान मिलकर ऑर्डर पूरा करते हैं, ऐप में या व्हाट्सएप पर, पते और समय के साथ।",
    "Send your next request to every shop nearby.": "अगली रिक्वेस्ट आसपास की हर दुकान को भेजें।",
    "Tell us what you are looking for and we will show you a live request.":
      "बताएँ आपको क्या चाहिए, हम आपको एक लाइव रिक्वेस्ट दिखाएँगे।",

    /* ---------- shops ---------- */
    "Your shop.": "आपकी दुकान।",
    "Five kilometres.": "पाँच किलोमीटर।",
    "Every customer.": "हर ग्राहक।",
    "When a customer asks for something, every shop nearby sees it at the same time. You send a price from your own stock. The customer picks one shop and messages you on WhatsApp, so you agree on pickup or delivery there.":
      "जब कोई ग्राहक कुछ माँगता है, तो आसपास की हर दुकान को वह एक साथ दिखता है। आप अपने स्टॉक से कीमत भेजते हैं। ग्राहक एक दुकान चुनता है और आपको व्हाट्सएप पर मैसेज करता है, फिर पिकअप या डिलीवरी वहीं तय होती है।",
    "Search distance": "खोज की दूरी",
    "Price sent": "कीमत भेजी",
    "Right away": "तुरंत",
    "Customer pays": "पैसे देता है ग्राहक",
    "You, the shop": "आप, यानी दुकान",
    "Four steps from a customer's request to your sale. No catalogue to upload, no delivery company, no card machine in between.":
      "ग्राहक की रिक्वेस्ट से आपकी बिक्री तक चार कदम। कोई कैटलॉग अपलोड करने की ज़रूरत नहीं, कोई डिलीवरी कंपनी नहीं, बीच में कोई कार्ड मशीन नहीं।",
    "A customer asks for something": "कोई ग्राहक कुछ माँगता है",
    "A description, a photo if they have one, how far to ask (1 to 20 km), and when they need it: today or in two to three days.":
      "कुछ लिखा हुआ, फोटो हो तो फोटो, कितनी दूर तक पूछना है (1 से 20 किमी), और कब चाहिए: आज या दो-तीन दिन में।",
    "Shops nearby see it right away": "आसपास की दुकानें इसे तुरंत देखती हैं",
    "It appears for every shop in that distance, with the distance and the category shown on it.":
      "उस दूरी की हर दुकान को यह दिखती है, साथ में दूरी और कैटेगरी।",
    "You send a price": "आप कीमत भेजते हैं",
    "The exact brand or a close match, how many you have, pickup or delivery, and any warranty.":
      "वही ब्रांड या उससे मिलता-जुलता सामान, कितने पीस हैं, पिकअप या डिलीवरी, और वारंटी अगर है।",
    "The customer picks you": "ग्राहक आपको चुनता है",
    "Your price reaches the customer right away. Their number is on the request, so agree on pickup or delivery with them on WhatsApp.":
      "आपकी कीमत ग्राहक तक तुरंत पहुँचती है। ग्राहक का नंबर रिक्वेस्ट पर लिखा होता है, इसलिए पिकअप या डिलीवरी उससे व्हाट्सएप पर तय करें।",
    "Distance": "दूरी",
    "1 · 3 · 5 · 10 · 20 km": "1 · 3 · 5 · 10 · 20 किमी",
    "The customer decides how far the request goes.":
      "रिक्वेस्ट कितनी दूर जाएगी, यह ग्राहक तय करता है।",
    "A request is a customer at your counter": "रिक्वेस्ट यानी आपके काउंटर पर एक ग्राहक",
    "Someone in your area is asking for something you sell. You reply with a price.":
      "आपके इलाके में कोई वह सामान माँग रहा है जो आप बेचते हैं। आप कीमत भेजते हैं।",
    "Requests come in as they are posted": "रिक्वेस्ट पोस्ट होते ही आती हैं",
    "Each card shows the customer's distance, the category and the item.":
      "हर कार्ड पर ग्राहक की दूरी, कैटेगरी और सामान दिखता है।",
    "Quote from your own stock": "अपने स्टॉक से कीमत भेजें",
    "Pick an item from your stock list or type a price. Set how many you have and send it. You do not need a catalogue to start.":
      "अपनी स्टॉक लिस्ट से सामान चुनें या कीमत लिखें। कितने पीस हैं वह डालें और भेज दें। शुरू करने के लिए कैटलॉग की ज़रूरत नहीं।",
    "You set the terms": "शर्तें आप तय करते हैं",
    "Pickup, your own delivery and any warranty go on the price, so you only promise what you can do.":
      "पिकअप, अपनी डिलीवरी और वारंटी कीमत के साथ जाती है, ताकि आप वही वादा करें जो आप कर सकते हैं।",
    "Finish the order yourself": "ऑर्डर खुद पूरा करें",
    "The customer's number is on the request. Message them on WhatsApp and agree on the address and the time.":
      "ग्राहक का नंबर रिक्वेस्ट पर होता है। उसे व्हाट्सएप पर मैसेज करें और पता और समय तय करें।",
    "Requests": "रिक्वेस्ट",
    "Each price shows": "हर कीमत में दिखता है",
    "Price, stock, terms": "कीमत, स्टॉक, शर्तें",
    "Catalogue needed": "कैटलॉग चाहिए",
    "No": "नहीं",
    "Directly to you": "सीधे आपको",
    "Why a shop says yes": "दुकान हाँ क्यों कहती है",
    "Four things a local shop gets that a listing site does not.":
      "चार बातें जो लोकल दुकान को मिलती हैं, कोई लिस्टिंग साइट नहीं देती।",
    "Customers who want something": "ऐसे ग्राहक जिन्हें कुछ चाहिए",
    "Each request names the item, the distance and the time. You are answering a question a customer asked.":
      "हर रिक्वेस्ट में सामान, दूरी और समय लिखा होता है। आप उस सवाल का जवाब दे रहे हैं जो ग्राहक ने पूछा है।",
    "You price what you have": "जो आपके पास है उसी की कीमत",
    "The exact brand, a close one, two pieces or twenty. The price matches your shelf, not a warehouse photo.":
      "वही ब्रांड, उससे मिलता-जुलता, दो पीस या बीस। कीमत आपकी दुकान से मिलती है, किसी गोदाम की फोटो से नहीं।",
    "The sale is yours": "बिक्री आपकी",
    "Customers pay at the counter or on delivery, straight to you. No payment app in between.":
      "ग्राहक काउंटर पर या डिलीवरी पर सीधे आपको पैसे देते हैं। बीच में कोई पेमेंट ऐप नहीं।",
    "Delivery your way": "डिलीवरी आपके तरीके से",
    "Offer pickup, send it yourself, or give a time you can keep. No outside delivery company sets your schedule.":
      "पिकअप दें, खुद भेजें, या वह समय दें जो आप निभा सकें। कोई बाहरी डिलीवरी कंपनी आपका शेड्यूल तय नहीं करती।",
    "Do I need to upload a full catalogue?": "क्या पूरा कैटलॉग अपलोड करना होगा?",
    "No. You can answer a request with a price, how many you have and your terms. A catalogue helps customers browse your shop, and you can add it later.":
      "नहीं। आप कीमत, कितने पीस हैं और अपनी शर्तों के साथ रिक्वेस्ट का जवाब दे सकते हैं। कैटलॉग से ग्राहक आपकी दुकान देख पाते हैं, और आप इसे बाद में जोड़ सकते हैं।",
    "How do I get paid?": "पैसे कैसे मिलेंगे?",
    "The customer pays you at the counter or on delivery. The app does not take payments.":
      "ग्राहक आपको काउंटर पर या डिलीवरी पर पैसे देता है। ऐप पैसे नहीं लेता।",
    "What do I need to start?": "शुरू करने के लिए क्या चाहिए?",
    "Your shop's phone number, the shop name, address and the categories you sell. You sign in with a six-digit code sent to that number.":
      "आपकी दुकान का फोन नंबर, दुकान का नाम, पता और आप कौन-सी कैटेगरी बेचते हैं। उसी नंबर पर आए छह अंकों के कोड से साइन इन करें।",
    "How far do requests come from?": "रिक्वेस्ट कितनी दूर से आती हैं?",
    "The customer chooses 1, 3, 5, 10 or 20 km. Five km is the default. Each request shows the exact distance from your shop.":
      "ग्राहक 1, 3, 5, 10 या 20 किमी चुनता है। पाँच किमी डिफ़ॉल्ट है। हर रिक्वेस्ट पर आपकी दुकान से सही दूरी दिखती है।",
    "Which phones can use the app?": "किन फोन पर ऐप चलता है?",
    "Android for now, from the Play Store. An iPhone version is coming once our Apple developer account is ready.":
      "अभी Play Store से Android पर। हमारा Apple डेवलपर अकाउंट तैयार होते ही iPhone वर्जन भी आएगा।",
    "What happens when a request runs out of time?": "रिक्वेस्ट का समय खत्म होने पर क्या होता है?",
    "It leaves the list and stops taking prices. If the customer still needs the item, they can post it again in a few seconds.":
      "वह लिस्ट से हट जाती है और कीमत लेना बंद कर देती है। अगर ग्राहक को सामान अब भी चाहिए, तो वह कुछ सेकंड में फिर पोस्ट कर सकता है।",
    "See it work with your own stock.": "अपने स्टॉक के साथ इसे काम करते देखें।",
    "Tell us what you sell and we will show you a live request.":
      "बताएँ आप क्या बेचते हैं, हम आपको एक लाइव रिक्वेस्ट दिखाएँगे।",

    /* ---------- legal ---------- */
    "← Back to PlanMyCart": "← PlanMyCart पर वापस",
    "This page explains what PlanMyCart does with your data. It is a short summary, not a legal policy that a lawyer has reviewed.":
      "यह पेज बताता है कि PlanMyCart आपके डेटा का क्या करता है। यह एक छोटा सारांश है, कोई वकील द्वारा जाँची गई कानूनी पॉलिसी नहीं।",
    "What a customer shares": "ग्राहक क्या साझा करता है",
    "Your phone number (for the one-time code), a display name, your location, and the text and photo of each request. Shops in the distance you chose see the request, the distance and the item. They see your name only after you accept their price.":
      "आपका फोन नंबर (वन-टाइम कोड के लिए), दिखने वाला नाम, आपकी लोकेशन, और हर रिक्वेस्ट का टेक्स्ट और फोटो। आपकी चुनी दूरी की दुकानें रिक्वेस्ट, दूरी और सामान देखती हैं। आपका नाम उन्हें तभी दिखता है जब आप उनकी कीमत मान लेते हैं।",
    "What a shop shares": "दुकान क्या साझा करती है",
    "The shop name, owner name, phone number, business address, categories, catalogue and the prices it sends. A customer sees the prices and ratings they received.":
      "दुकान का नाम, मालिक का नाम, फोन नंबर, दुकान का पता, कैटेगरी, कैटलॉग और भेजी गई कीमतें। ग्राहक को मिली कीमतें और रेटिंग दिखती हैं।",
    "How long it stays": "डेटा कितने दिन रहता है",
    "Requests stop taking prices when they expire. Location, request photos and price records are kept only as long as PlanMyCart needs them to run and to sort out a dispute.":
      "समय खत्म होने पर रिक्वेस्ट कीमत लेना बंद कर देती हैं। लोकेशन, रिक्वेस्ट की फोटो और कीमत का रिकॉर्ड उतने ही समय रखा जाता है जितना PlanMyCart को चलाने और किसी विवाद को सुलझाने के लिए चाहिए।",
    "Who else sees it": "और कौन इसे देखता है",
    "Photos are stored on Cloudflare R2. The server runs on one hosted machine. Price messages can go through WhatsApp. We do not sell data.":
      "फोटो Cloudflare R2 पर रखी जाती हैं। सर्वर एक होस्टेड मशीन पर चलता है। कीमत के मैसेज व्हाट्सएप से जा सकते हैं। हम डेटा नहीं बेचते।",
    "Your choice": "आपका चुनाव",
    "To ask what we hold about you, or to have your account removed, write to ":
      "यह पूछने के लिए कि हमारे पास आपकी कौन-सी जानकारी है, या अपना अकाउंट हटवाने के लिए, यहाँ लिखें: ",
    "Write to ": "यहाँ लिखें: ",
    "These are the basic terms for using PlanMyCart today. This is a short summary, and a lawyer should review it before launch.":
      "ये आज PlanMyCart इस्तेमाल करने की बुनियादी शर्तें हैं। यह एक छोटा सारांश है, और लॉन्च से पहले वकील से इसे देखवाना चाहिए।",
    "PlanMyCart shows a customer's request to shops nearby. Each shop sets its own price, stock and delivery terms. The sale is between the customer and the shop. PlanMyCart does not take payment for the item.":
      "PlanMyCart ग्राहक की रिक्वेस्ट आसपास की दुकानों को दिखाता है। हर दुकान अपनी कीमत, स्टॉक और डिलीवरी की शर्तें खुद तय करती है। बिक्री ग्राहक और दुकान के बीच होती है। PlanMyCart सामान के पैसे नहीं लेता।",
    "What we do not list": "हम क्या नहीं दिखाते",
    "PlanMyCart does not list meat, fish or any kind of flesh. We do not add shops that sell them, we remove such listings, and we turn down requests for them.":
      "PlanMyCart मीट, मछली या किसी भी तरह का मांस नहीं दिखाता। हम ऐसी दुकानें नहीं जोड़ते जो ये बेचती हैं, ऐसी लिस्टिंग हटाते हैं, और ऐसी रिक्वेस्ट मंज़ूर नहीं करते।",
    "A shop's prices": "दुकान की कीमतें",
    "A price must describe what the shop can really supply, at the price and in the quantity it states. A shop may withdraw an item before the customer accepts. If it cannot keep a price, it should tell the customer directly.":
      "कीमत में वही लिखा होना चाहिए जो दुकान सच में दे सकती है, उसी कीमत पर और उसी मात्रा में। ग्राहक के हाँ कहने से पहले दुकान सामान वापस ले सकती है। अगर वह कीमत नहीं निभा सकती, तो उसे ग्राहक को सीधे बता देना चाहिए।",
    "Pickup and delivery": "पिकअप और डिलीवरी",
    "The customer and the shop arrange pickup and delivery between them, usually on WhatsApp. Times shown in the app are the shop's estimate, not a promise.":
      "ग्राहक और दुकान पिकअप और डिलीवरी आपस में तय करते हैं, आम तौर पर व्हाट्सएप पर। ऐप में दिखाया गया समय दुकान का अंदाज़ा है, वादा नहीं।",
    "Ratings and reviews": "रेटिंग और रिव्यू",
    "A customer can rate a shop after an order is completed. Reviews are tied to a real request. We may remove a review if it contains abuse or no longer describes a real sale.":
      "ऑर्डर पूरा होने के बाद ग्राहक दुकान को रेटिंग दे सकता है। रिव्यू किसी सच्ची रिक्वेस्ट से जुड़े होते हैं। अगर किसी रिव्यू में गाली-गलौज है या वह किसी सच्ची बिक्री को नहीं बताता, तो हम उसे हटा सकते हैं।",
    "Accounts": "अकाउंट",
    "One account per phone number. A shop must keep its number and stock information accurate. We can close accounts that spam requests or prices.":
      "एक फोन नंबर पर एक अकाउंट। दुकान को अपना नंबर और स्टॉक की जानकारी सही रखनी चाहिए। जो अकाउंट रिक्वेस्ट या कीमतों की स्पैम करते हैं, हम उन्हें बंद कर सकते हैं।"
  };

  // Page titles and meta descriptions live in <head>, outside the body walk.
  const TITLES = {
    "PlanMyCart: ask nearby shops, or answer them": "PlanMyCart: आसपास की दुकानों से पूछें, या जवाब दें",
    "PlanMyCart for customers: ask the shops near you": "PlanMyCart ग्राहकों के लिए: अपने आसपास की दुकानों से पूछें",
    "PlanMyCart for shops: get requests, send prices, keep the sale": "PlanMyCart दुकानों के लिए: रिक्वेस्ट पाएँ, कीमत भेजें, बिक्री अपनी रखें",
    "Privacy: PlanMyCart": "प्राइवेसी: PlanMyCart",
    "Terms: PlanMyCart": "शर्तें: PlanMyCart"
  };

  const DESCRIPTIONS = {
    "PlanMyCart is one app with two sides. Customers post one request and shops within 5 km reply with a price. Choose your side.":
      "PlanMyCart एक ऐप है जिसके दो पक्ष हैं। ग्राहक एक रिक्वेस्ट पोस्ट करते हैं और 5 किमी के भीतर की दुकानें कीमत भेजती हैं। अपना पक्ष चुनें।",
    "Write what you need once and choose how far to ask, up to 20 km. Shops nearby message you on WhatsApp with a price. You pick one and pay the shop.":
      "जो चाहिए वह एक बार लिखें और तय करें कि 20 किमी तक कितनी दूर पूछना है। आसपास की दुकानें व्हाट्सएप पर कीमत भेजती हैं। आप एक चुनें और दुकान को सीधे पैसे दें।",
    "See requests from customers near your shop, send a price from your own stock, and keep the sale, the payment and the delivery terms.":
      "अपनी दुकान के आसपास के ग्राहकों की रिक्वेस्ट देखें, अपने स्टॉक से कीमत भेजें, और बिक्री, भुगतान और डिलीवरी की शर्तें अपने पास रखें।",
    "What PlanMyCart collects from customers and shops, and what it does with it.":
      "PlanMyCart ग्राहकों और दुकानों से क्या लेता है, और उसका क्या करता है।",
    "The basic terms for customers and shops using PlanMyCart.":
      "PlanMyCart इस्तेमाल करने वाले ग्राहकों और दुकानों के लिए बुनियादी शर्तें।"
  };

  // Collect the English text once, so switching back is exact.
  const nodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const text = node.nodeValue;
    if (!text || !text.trim()) continue;
    if (node.parentElement.closest("script, style, .lang")) continue;
    nodes.push({ node, en: text });
  }

  const englishTitle = document.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  const englishDesc = metaDesc ? metaDesc.getAttribute("content") : null;
  const switches = document.querySelectorAll(".lang");
  const buttons = document.querySelectorAll("[data-set-lang]");
  const menuToggle = document.querySelector(".nav__toggle");

  const hindiFor = (text) => {
    if (Object.prototype.hasOwnProperty.call(DICT, text)) return DICT[text];
    // Fragments can carry indentation or spaces around the words.
    const parts = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (parts && Object.prototype.hasOwnProperty.call(DICT, parts[2])) {
      return parts[1] + DICT[parts[2]] + parts[3];
    }
    return null;
  };

  // The green thumb sits behind whichever side is active.
  const placeThumb = () => {
    switches.forEach((group) => {
      const active = group.querySelector(".lang__btn.is-on");
      const thumb = group.querySelector(".lang__thumb");
      if (!active || !thumb) return;
      const box = group.getBoundingClientRect();
      const side = active.getBoundingClientRect();
      thumb.style.width = `${side.width}px`;
      thumb.style.transform = `translateX(${side.left - box.left - group.clientLeft}px)`;
    });
  };

  const paintButtons = () => {
    const hindi = root.lang === "hi";
    switches.forEach((group) => group.setAttribute("aria-label", hindi ? "भाषा" : "Language"));
    buttons.forEach((btn) => {
      const on = btn.dataset.setLang === root.lang;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    placeThumb();
    // A new font can change the label widths a frame later.
    requestAnimationFrame(() => requestAnimationFrame(placeThumb));
  };

  const apply = (lang) => {
    root.lang = lang;
    nodes.forEach(({ node: textNode, en }) => {
      if (lang === "en") {
        textNode.nodeValue = en;
        return;
      }
      const hi = hindiFor(en);
      if (hi !== null) textNode.nodeValue = hi;
    });

    document.title = lang === "hi" ? (TITLES[englishTitle] || englishTitle) : englishTitle;
    if (metaDesc && englishDesc) {
      metaDesc.setAttribute("content", lang === "hi" ? (DESCRIPTIONS[englishDesc] || englishDesc) : englishDesc);
    }
    paintButtons();

    if (menuToggle) {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      const hindi = lang === "hi";
      const label = open
        ? (hindi ? "मेन्यू बंद करें" : "Close menu")
        : (hindi ? "मेन्यू खोलें" : "Open menu");
      menuToggle.setAttribute("aria-label", label);
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.setLang === "hi" ? "hi" : "en";
      if (next === root.lang) return;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (error) {
        /* Private mode: the toggle still works for this page. */
      }
      apply(next);
    });
  });

  let saved = "en";
  try {
    if (localStorage.getItem(STORAGE_KEY) === "hi") saved = "hi";
  } catch (error) {
    /* No storage available; stay in English. */
  }
  apply(saved);

  // Label widths change after the web font loads, and on resize.
  if (document.fonts) {
    if (document.fonts.ready) document.fonts.ready.then(placeThumb).catch(() => {});
    if (document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", placeThumb);
  }
  window.addEventListener("resize", placeThumb, { passive: true });
})();
