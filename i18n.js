/**
 * Excursions Marrakech Everyday — multilingual support (EN / FR / AR)
 * Translates text nodes, attributes, meta tags and WhatsApp messages.
 */
(function () {
  'use strict';

  const I18N_TEXT = {
  "Marrakech, Morocco • Departures every day": {
    "fr": "Marrakech, Maroc • Départs tous les jours",
    "ar": "مراكش، المغرب • انطلاق يومي"
  },
  "WhatsApp:": {
    "fr": "WhatsApp :",
    "ar": "واتساب:"
  },
  "Excursions": {
    "fr": "Excursions",
    "ar": "الرحلات"
  },
  "The Experience": {
    "fr": "L'expérience",
    "ar": "التجربة"
  },
  "Why Us": {
    "fr": "Pourquoi nous",
    "ar": "لماذا نحن"
  },
  "Reviews": {
    "fr": "Avis",
    "ar": "التقييمات"
  },
  "FAQ": {
    "fr": "FAQ",
    "ar": "الأسئلة الشائعة"
  },
  "Book on WhatsApp": {
    "fr": "Réserver sur WhatsApp",
    "ar": "احجز عبر واتساب"
  },
  "From Marrakech, with heart": {
    "fr": "Depuis Marrakech, avec le cœur",
    "ar": "من مراكش، بكل حب"
  },
  "Discover the real Morocco": {
    "fr": "Découvrez le vrai Maroc",
    "ar": "اكتشف المغرب الحقيقي"
  },
  "one": {
    "fr": "un",
    "ar": "يومًا"
  },
  "unforgettable": {
    "fr": "inoubliable",
    "ar": "لا يُنسى"
  },
  "day at a time.": {
    "fr": "jour après jour.",
    "ar": "تلو الآخر."
  },
  "Handpicked day excursions from Marrakech — mountains, waterfalls, desert sunsets, and ancient kasbahs. \n        Departures": {
    "fr": "Excursions d'une journée sélectionnées au départ de Marrakech — montagnes, cascades, couchers de soleil dans le désert et anciennes kasbahs. \n        Départs",
    "ar": "رحلات يومية مختارة بعناية من مراكش — جبال وشلالات وغروب في الصحراء وقصور قديمة. \n        انطلاق"
  },
  "every single day": {
    "fr": "chaque jour",
    "ar": "كل يوم"
  },
  ", with friendly local guides and honest prices.": {
    "fr": ", avec des guides locaux sympathiques et des prix honnêtes.",
    "ar": "، مع مرشدين محليين ودودين وأسعار صادقة."
  },
  "Explore excursions": {
    "fr": "Découvrir les excursions",
    "ar": "تصفح الرحلات"
  },
  "Reserve on WhatsApp": {
    "fr": "Réserver sur WhatsApp",
    "ar": "احجز عبر واتساب"
  },
  "departures": {
    "fr": "départs",
    "ar": "انطلاق"
  },
  "100%": {
    "fr": "100 %",
    "ar": "100%"
  },
  "local guides": {
    "fr": "guides locaux",
    "ar": "مرشدون محليون"
  },
  "Free": {
    "fr": "Gratuit",
    "ar": "مجاني"
  },
  "hotel pickup": {
    "fr": "prise en charge à l'hôtel",
    "ar": "استلام من الفندق"
  },
  "Direct": {
    "fr": "Direct",
    "ar": "مباشر"
  },
  "WhatsApp booking": {
    "fr": "réservation WhatsApp",
    "ar": "حجز عبر واتساب"
  },
  "Scroll": {
    "fr": "Défiler",
    "ar": "مرّر"
  },
  "Daily departures": {
    "fr": "Départs quotidiens",
    "ar": "انطلاق يومي"
  },
  "Every day, all year": {
    "fr": "Tous les jours, toute l'année",
    "ar": "كل يوم، على مدار السنة"
  },
  "Hotel pickup": {
    "fr": "Prise en charge à l'hôtel",
    "ar": "الاستلام من الفندق"
  },
  "From your riad or hotel": {
    "fr": "Depuis votre riad ou hôtel",
    "ar": "من رياضك أو فندقك"
  },
  "Local experts": {
    "fr": "Experts locaux",
    "ar": "خبراء محليون"
  },
  "Friendly Berber guides": {
    "fr": "Guides berbères sympathiques",
    "ar": "مرشدون أمازيغ ودودون"
  },
  "Honest prices": {
    "fr": "Prix honnêtes",
    "ar": "أسعار صادقة"
  },
  "No hidden fees": {
    "fr": "Aucun frais caché",
    "ar": "لا رسوم مخفية"
  },
  "Excursions in motion": {
    "fr": "Excursions en mouvement",
    "ar": "رحلات في الحركة"
  },
  "Real moments from": {
    "fr": "Des moments réels des",
    "ar": "لحظات حقيقية من"
  },
  "Marrakech activities": {
    "fr": "activités à Marrakech",
    "ar": "أنشطة مراكش"
  },
  "Short clips from the places you’ll actually visit — tap a thumbnail to watch each adventure.": {
    "fr": "De courtes vidéos des lieux que vous visiterez vraiment — touchez une vignette pour voir chaque aventure.",
    "ar": "مقاطع قصيرة من الأماكن التي ستزورها فعلياً — اضغط على صورة مصغّرة لمشاهدة كل مغامرة."
  },
  "9 short clips": {
    "fr": "9 courtes vidéos",
    "ar": "9 مقاطع قصيرة"
  },
  "• real places, real activities": {
    "fr": "• lieux réels, activités réelles",
    "ar": "• أماكن حقيقية وأنشطة واقعية"
  },
  "Our excursions": {
    "fr": "Nos excursions",
    "ar": "رحلاتنا"
  },
  "Pick your next": {
    "fr": "Choisissez votre prochaine",
    "ar": "اختر مغامرتك"
  },
  "adventure": {
    "fr": "aventure",
    "ar": "القادمة"
  },
  "From the peaks of the Atlas to the shores of the Atlantic — each trip is a different side of Morocco, waiting for you.": {
    "fr": "Des sommets de l'Atlas aux rives de l'Atlantique — chaque voyage révèle un autre visage du Maroc, qui vous attend.",
    "ar": "من قمم الأطلس إلى شواطئ الأطلسي — كل رحلة تكشف وجهًا مختلفًا للمغرب ينتظرك."
  },
  "All excursions available": {
    "fr": "Toutes les excursions disponibles",
    "ar": "جميع الرحلات متاحة"
  },
  "every day": {
    "fr": "tous les jours",
    "ar": "كل يوم"
  },
  "All excursions": {
    "fr": "Toutes les excursions",
    "ar": "كل الرحلات"
  },
  "Nature & Mountains": {
    "fr": "Nature & Montagnes",
    "ar": "الطبيعة والجبال"
  },
  "Desert & Adventure": {
    "fr": "Désert & Aventure",
    "ar": "الصحراء والمغامرة"
  },
  "Culture & Coast": {
    "fr": "Culture & Côte",
    "ar": "الثقافة والساحل"
  },
  "Bestseller": {
    "fr": "Meilleure vente",
    "ar": "الأكثر طلبًا"
  },
  "1 Day": {
    "fr": "1 jour",
    "ar": "يوم واحد"
  },
  "Ourika Valley & Atlas Mountains": {
    "fr": "Vallée de l'Ourika & montagnes de l'Atlas",
    "ar": "وادي أوريكا وجبال الأطلس"
  },
  "Escape the city into lush valleys, traditional Berber villages, and the refreshing Setti Fatma waterfalls. A perfect breath of mountain air.": {
    "fr": "Échappez à la ville vers des vallées verdoyantes, des villages berbères traditionnels et les rafraîchissantes cascades de Setti Fatma. Un vrai bol d'air de montagne.",
    "ar": "اهرب من المدينة إلى وديان خضراء وقرى أمازيغية تقليدية وشلالات ستي فاطمة المنعشة. نسمَة جبلية مثالية."
  },
  "Berber village visit": {
    "fr": "Visite d'un village berbère",
    "ar": "زيارة قرية أمازيغية"
  },
  "Setti Fatma waterfalls": {
    "fr": "Cascades de Setti Fatma",
    "ar": "شلالات ستي فاطمة"
  },
  "Argan cooperative stop": {
    "fr": "Arrêt à une coopérative d'argan",
    "ar": "توقف عند تعاونية الأركان"
  },
  "From": {
    "fr": "À partir de",
    "ar": "ابتداءً من"
  },
  "/ person": {
    "fr": "/ personne",
    "ar": "/ للشخص"
  },
  "Reserve": {
    "fr": "Réserver",
    "ar": "احجز"
  },
  "Nature's wonder": {
    "fr": "Merveille de la nature",
    "ar": "عجيبة الطبيعة"
  },
  "Ouzoud Waterfalls": {
    "fr": "Cascades d'Ouzoud",
    "ar": "شلالات أوزود"
  },
  "Witness the highest waterfalls in North Africa, plunging 110 meters into a lush canyon. Meet playful Barbary monkeys and enjoy a rainbow-lit view.": {
    "fr": "Découvrez les plus hautes cascades d'Afrique du Nord, plongeant de 110 mètres dans un canyon verdoyant. Rencontrez les singes magots espiègles et profitez d'une vue irisée.",
    "ar": "شاهد أعلى شلالات في شمال إفريقيا، تتدفق 110 أمتار في وادٍ أخضر. تعرّف على قرود المكاك المرحة واستمتنع بمشهد قوس قزح."
  },
  "110m waterfalls": {
    "fr": "Cascades de 110 m",
    "ar": "شلالات 110م"
  },
  "Wild monkeys": {
    "fr": "Singes sauvages",
    "ar": "قرود بريّة"
  },
  "Boat ride at the bottom": {
    "fr": "Balade en bateau au pied des cascades",
    "ar": "رحلة قارب عند أسفل الشلالات"
  },
  "Sunset favorite": {
    "fr": "Le préféré au coucher du soleil",
    "ar": "المفضل عند الغروب"
  },
  "Half Day": {
    "fr": "Demi-journée",
    "ar": "نصف يوم"
  },
  "Agafay Desert, Camel Ride & Sunset": {
    "fr": "Désert d'Agafay, balade à chameau & coucher de soleil",
    "ar": "صحراء أكفاي، رحلة جمل وغروب الشمس"
  },
  "The magic of the desert just 40 minutes from Marrakech. Ride a camel across rocky dunes and watch the sun melt behind the Atlas Mountains.": {
    "fr": "La magie du désert à seulement 40 minutes de Marrakech. Montez à chameau sur les dunes rocheuses et regardez le soleil disparaître derrière les montagnes de l'Atlas.",
    "ar": "سحر الصحراء على بُعد 40 دقيقة فقط من مراكش. امتطِ الجمل عبر الكثبان الصخرية وشاهد الشمس تذوب خلف جبال الأطلس."
  },
  "Camel ride at sunset": {
    "fr": "Balade à chameau au coucher du soleil",
    "ar": "رحلة جمل عند الغروب"
  },
  "Mint tea in a desert camp": {
    "fr": "Thé à la menthe dans un campement",
    "ar": "شاي بالنعناع في مخيم صحراوي"
  },
  "Stunning Atlas views": {
    "fr": "Vues époustouflantes sur l'Atlas",
    "ar": "إطلالات مذهلة على الأطلس"
  },
  "Coastal escape": {
    "fr": "Évasion côtière",
    "ar": "هروب إلى الساحل"
  },
  "Essaouira – The Windy City": {
    "fr": "Essaouira – la ville des vents",
    "ar": "الصويرة – مدينة الرياح"
  },
  "A breezy Atlantic escape to the charming blue-and-white port city. Wander the medina, taste fresh seafood at the harbor, and feel the ocean breeze.": {
    "fr": "Une escapade atlantique vers la charmante cité portuaire bleue et blanche. Flânez dans la médina, goûtez aux fruits de mer frais au port et sentez la brise océanique.",
    "ar": "هروب إلى المحيط الأطلسي نحو المدينة الساحرة ذات اللونين الأزرق والأبيض. تجوّل في المدينة القديمة، تذوق المأكولات البحرية الطازجة في الميناء، واستمتع بنسيم المحيط."
  },
  "UNESCO medina & ramparts": {
    "fr": "Médina & remparts UNESCO",
    "ar": "المدينة القديمة والأسوار (يونسكو)"
  },
  "Fresh harbour seafood": {
    "fr": "Fruits de mer frais au port",
    "ar": "مأكولات بحرية طازجة في الميناء"
  },
  "Argan trees & goats on the way": {
    "fr": "Arganiers et chèvres en chemin",
    "ar": "أشجار الأركان والماعز في الطريق"
  },
  "UNESCO site": {
    "fr": "Site UNESCO",
    "ar": "موقع يونسكو"
  },
  "Ait Ben Haddou & Ouarzazate": {
    "fr": "Aït Ben Haddou & Ouarzazate",
    "ar": "آيت بن حدو وورزازات"
  },
  "Cross the High Atlas via the spectacular Tizi n'Tichka pass to the legendary fortified village of Ait Ben Haddou, a UNESCO World Heritage gem.": {
    "fr": "Traversez le Haut-Atlas par le spectaculaire col du Tizi n'Tichka jusqu'au légendaire village fortifié d'Aït Ben Haddou, un joyau du patrimoine mondial de l'UNESCO.",
    "ar": "اعبر الأطلس العالي عبر ممر تيزي ن'tichka المذهل إلى قرية آيت بن حدو المحصّنة الأسطورية، جوهرة التراث العالمي لليونسكو."
  },
  "Tizi n'Tichka pass (2,260m)": {
    "fr": "Col du Tizi n'Tichka (2 260 m)",
    "ar": "ممر تيزي نتيشكا (2260م)"
  },
  "UNESCO kasbah village": {
    "fr": "Village kasbah UNESCO",
    "ar": "قرية قصبة يونسكو"
  },
  "Atlas Studios & Ouarzazate": {
    "fr": "Studios d'Atlas & Ouarzazate",
    "ar": "استوديوهات الأطلس وورزازات"
  },
  "Unforgettable": {
    "fr": "Inoubliable",
    "ar": "لا يُنسى"
  },
  "Palmeraie Quad & Camel Adventure": {
    "fr": "Quad & aventure à chameau dans la palmeraie",
    "ar": "مغامرة quad وجمل في بستان النخيل"
  },
  "Double the thrill: ride a quad through the palm groves of Marrakech, then slow down with a peaceful camel trek and traditional mint tea.": {
    "fr": "Doublez les sensations : roulez en quad dans la palmeraie de Marrakech, puis ralentissez avec une paisible balade à chameau et un thé à la menthe traditionnel.",
    "ar": "ضعف الإثارة: قُد دراجة رباعية عبر بساتين نخيل مراكش، ثم الهدأ مع رحلة جمل هادئة وشاي بالنعناع تقليدي."
  },
  "Quad biking in the Palmeraie": {
    "fr": "Quad dans la palmeraie",
    "ar": "قيادة quad في بستان النخيل"
  },
  "Camel ride & mint tea": {
    "fr": "Balade à chameau & thé à la menthe",
    "ar": "رحلة جمل وشاي بالنعناع"
  },
  "Safety gear included": {
    "fr": "Équipement de sécurité inclus",
    "ar": "معدات السلامة مشمولة"
  },
  "Looking for something else?": {
    "fr": "Vous cherchez autre chose ?",
    "ar": "تبحث عن شيء آخر؟"
  },
  "We also arrange private tours, 3 Valleys trips, Fes desert extensions, and custom itineraries. Just tell us your dream day — we’ll make it happen.": {
    "fr": "Nous organisons aussi des visites privées, les 3 Vallées, des extensions désert vers Fès et des itinéraires sur mesure. Dites-nous votre journée idéale — nous la réaliserons.",
    "ar": "ننظّم أيضًا جولات خاصة ورحلات الوديان الثلاثة وامتدادات صحراوية إلى فاس وبرامج مخصصة. أخبرنا بيومك المثالي — سنحققه لك."
  },
  "Ask on WhatsApp": {
    "fr": "Demander sur WhatsApp",
    "ar": "اسأل عبر واتساب"
  },
  "The experience": {
    "fr": "L'expérience",
    "ar": "التجربة"
  },
  "More than a trip.": {
    "fr": "Plus qu'un voyage.",
    "ar": "أكثر من مجرد رحلة."
  },
  "A real memory.": {
    "fr": "Un vrai souvenir.",
    "ar": "ذكرى حقيقية."
  },
  "We believe the best journeys are simple, human, and full of small moments you’ll talk about for years.": {
    "fr": "Nous pensons que les plus beaux voyages sont simples, humains et pleins de petits moments dont vous parlerez pendant des années.",
    "ar": "نؤمن أن أجمل الرحلات بسيطة وإنسانية ومليئة بلحظات صغيرة ستحكي عنها لسنوات."
  },
  "Since": {
    "fr": "Depuis",
    "ar": "منذ"
  },
  "Marrakech • Morocco": {
    "fr": "Marrakech • Maroc",
    "ar": "مراكش • المغرب"
  },
  "Choose your escape": {
    "fr": "Choisissez votre évasion",
    "ar": "اختر هروبك"
  },
  "Browse our handpicked excursions and pick the one that calls to you — mountains, desert, waterfalls, or the sea.": {
    "fr": "Parcourez nos excursions sélectionnées et choisissez celle qui vous appelle — montagnes, désert, cascades ou mer.",
    "ar": "تصفح رحلاتنا المختارة واختر ما يناديك — جبال أو صحراء أو شلالات أو بحر."
  },
  "Reserve in one message": {
    "fr": "Réservez en un seul message",
    "ar": "احجز برسالة واحدة"
  },
  "Tap the WhatsApp button, tell us the date and number of people. We confirm quickly, personally — no complicated forms.": {
    "fr": "Touchez le bouton WhatsApp, indiquez la date et le nombre de personnes. Nous confirmons rapidement et personnellement — pas de formulaire compliqué.",
    "ar": "اضغط على زر واتساب، أخبرنا بالتاريخ وعدد الأشخاص. نؤكد بسرعة وبشكل شخصي — لا نماذج معقدة."
  },
  "We pick you up": {
    "fr": "Nous venons vous chercher",
    "ar": "نأتي لاستلامك"
  },
  "Relax. We collect you from your hotel or riad in Marrakech and take care of everything for the day.": {
    "fr": "Détendez-vous. Nous vous récupérons à votre hôtel ou riad à Marrakech et nous occupons de tout pour la journée.",
    "ar": "استرخِ. نستلمك من فندقك أو رياضك في مراكش ونتكفل بكل شيء طوال اليوم."
  },
  "Live the moment": {
    "fr": "Vivez l'instant",
    "ar": "عش اللحظة"
  },
  "Soak in the views, taste the food, meet the people. Come back with stories — and maybe a little Sahara sand in your shoes.": {
    "fr": "Profitez des paysages, goûtez aux plats, rencontrez les habitants. Revenez avec des histoires — et peut-être un peu de sable du Sahara dans vos chaussures.",
    "ar": "استمتع بالمناظر، تذوق الطعام، والتقِ بالناس. عد بقصص — وربما قليل من رمال الصحراء في حذائك."
  },
  "Book your excursion": {
    "fr": "Réserver votre excursion",
    "ar": "احجز رحلتك"
  },
  "Fast reply on WhatsApp": {
    "fr": "Réponse rapide sur WhatsApp",
    "ar": "رد سريع عبر واتساب"
  },
  "Why travel with us": {
    "fr": "Pourquoi voyager avec nous",
    "ar": "لماذا تسافر معنا"
  },
  "Born in Marrakech.": {
    "fr": "Nés à Marrakech.",
    "ar": "وُلدنا في مراكش."
  },
  "Made for travelers.": {
    "fr": "Faits pour les voyageurs.",
    "ar": "صُنعنا للمسافرين."
  },
  "Excursions Marrakech Everyday is a local team passionate about sharing the beauty, culture, and warmth of our home. We don’t just show you places — we welcome you into them.": {
    "fr": "Excursions Marrakech Everyday est une équipe locale passionnée, qui aime partager la beauté, la culture et la chaleur de sa terre. Nous ne vous montrons pas seulement des lieux — nous vous y accueillons.",
    "ar": "«إكستكرشنز مراكش إفري داي» فريق محلي شغوف بمشاركة جمال وطننا وثقافته ودفئه. لا نكتفي بإريتك الأماكن — بل نرحّب بك فيها."
  },
  "Whether it’s your first time in Morocco or your tenth, we craft each day with care: comfortable transport, authentic stops, and the kind of local knowledge you won’t find in a guidebook.": {
    "fr": "Que ce soit votre premier séjour au Maroc ou le dixième, nous préparons chaque journée avec soin : transport confortable, étapes authentiques et ces conseils locaux introuvables dans un guide.",
    "ar": "سواء كانت أول مرة لك في المغرب أو العاشرة، نُعدّ كل يوم بعناية: مواصلات مريحة، محطات أصيلة، ومعرفة محلية لن تجدها في أي دليل سياحي."
  },
  "Small groups, big feeling": {
    "fr": "Petits groupes, grandes émotions",
    "ar": "مجموعات صغيرة، مشاعر كبيرة"
  },
  "A friendly atmosphere where you’re never just a number.": {
    "fr": "Une ambiance conviviale où vous n'êtes jamais un simple numéro.",
    "ar": "أجواء ودية لا تكون فيها مجرد رقم."
  },
  "Picked up at your door": {
    "fr": "Prise en charge à votre porte",
    "ar": "نأتيك إلى بابك"
  },
  "Free pickup & drop-off from your hotel or riad in Marrakech.": {
    "fr": "Prise en charge et retour gratuits depuis votre hôtel ou riad à Marrakech.",
    "ar": "استلام وإعادة مجانية من فندقك أو رياضك في مراكش."
  },
  "Direct & personal": {
    "fr": "Direct et personnel",
    "ar": "مباشر وشخصي"
  },
  "Talk to us on WhatsApp — real answers, real people, fast.": {
    "fr": "Parlez-nous sur WhatsApp — de vraies réponses, de vraies personnes, rapidement.",
    "ar": "تحدث معنا عبر واتساب — إجابات حقيقية، أشخاص حقيقيون، بسرعة."
  },
  "Available every day": {
    "fr": "Disponible tous les jours",
    "ar": "متاح كل يوم"
  },
  "Spontaneous plan? We run excursions every single day of the week.": {
    "fr": "Une envie spontanée ? Nous proposons des excursions tous les jours de la semaine.",
    "ar": "خطة عفوية؟ ننظّم رحلات كل يوم من أيام الأسبوع."
  },
  "Chat with us on WhatsApp": {
    "fr": "Discutez avec nous sur WhatsApp",
    "ar": "تحدث معنا عبر واتساب"
  },
  "Ourika Valley, one hour from Marrakech": {
    "fr": "Vallée de l'Ourika, à une heure de Marrakech",
    "ar": "وادي أوريكا، على بُعد ساعة من مراكش"
  },
  "“The best way to know Morocco is to feel it — the mountains, the mint tea, the laughter.”": {
    "fr": "« La meilleure façon de connaître le Maroc, c'est de le ressentir — les montagnes, le thé à la menthe, les rires. »",
    "ar": "« أفضل طريقة لتعرف المغرب أن تشعر به — الجبال، شاي النعناع، والضحك. »"
  },
  "— Your local team": {
    "fr": "— Votre équipe locale",
    "ar": "— فريقك المحلي"
  },
  "Morocco is calling": {
    "fr": "Le Maroc vous appelle",
    "ar": "المغرب يناديك"
  },
  "Sunrise in the mountains.": {
    "fr": "Lever du soleil dans les montagnes.",
    "ar": "شروق الشمس في الجبال."
  },
  "Sunset in the desert.": {
    "fr": "Coucher du soleil dans le désert.",
    "ar": "غروب الشمس في الصحراء."
  },
  "All in one day, from Marrakech. Your next story starts here.": {
    "fr": "Tout en une journée, depuis Marrakech. Votre prochaine histoire commence ici.",
    "ar": "كل ذلك في يوم واحد، من مراكش. قصتك التالية تبدأ هنا."
  },
  "Plan my day on WhatsApp": {
    "fr": "Organisez ma journée sur WhatsApp",
    "ar": "خطّط ليومي عبر واتساب"
  },
  "Happy travelers": {
    "fr": "Voyageurs satisfaits",
    "ar": "مسافرون سعداء"
  },
  "Memories our guests": {
    "fr": "Les souvenirs de nos voyageurs",
    "ar": "ذكريات ضيوفنا"
  },
  "love to share": {
    "fr": "qu'ils aiment partager",
    "ar": "التي يحبون مشاركتها"
  },
  "Real words from travelers who explored Morocco with us.": {
    "fr": "Des mots authentiques de voyageurs qui ont exploré le Maroc avec nous.",
    "ar": "كلمات حقيقية من مسافرين استكشفوا المغرب معنا."
  },
  "“The Ourika Valley trip was the highlight of our stay in Marrakech. Our guide was so kind and knowledgeable, and the waterfalls were beautiful. Booking on WhatsApp was super easy!”": {
    "fr": "« L'excursion dans la vallée de l'Ourika a été le moment fort de notre séjour à Marrakech. Notre guide était adorable et très compétent, et les cascades étaient magnifiques. Réserver sur WhatsApp a été super facile ! »",
    "ar": "« كانت رحلة وادي أوريكا أجمل لحظات إقامتنا في مراكش. كان مرشدنا لطيفًا وعارفًا جدًا، والشلالات جميلة. كان الحجز عبر واتساب سهلاً جدًا! »"
  },
  "Sarah M.": {
    "fr": "Sarah M.",
    "ar": "سارة م."
  },
  "Ourika Valley excursion": {
    "fr": "Excursion vallée de l'Ourika",
    "ar": "رحلة وادي أوريكا"
  },
  "“We did the Agafay desert sunset with camel ride — absolutely magical. Everything was well organized, pickup was on time, and the team was so friendly. Highly recommended!”": {
    "fr": "« Nous avons fait le coucher de soleil dans le désert d'Agafay avec balade à chameau — absolument magique. Tout était bien organisé, la prise en charge à l'heure et l'équipe très sympa. Je recommande vivement ! »",
    "ar": "« قمنا بغروب صحراء أكفاي مع رحلة جمل — كان سحريًا تمامًا. كل شيء كان منظمًا، والاستلام في الوقت المحدد، والفريق ودود جدًا. نوصي به بشدة! »"
  },
  "Luca & Anna": {
    "fr": "Luca & Anna",
    "ar": "لوكا وآنا"
  },
  "Agafay Desert sunset": {
    "fr": "Coucher de soleil dans le désert d'Agafay",
    "ar": "غروب صحراء أكفاي"
  },
  "“A perfect day in Essaouira! The driver was punctual, the car was comfortable, and we had plenty of time to explore. Great price for such a nice experience. Thank you!”": {
    "fr": "« Une journée parfaite à Essaouira ! Le chauffeur était ponctuel, la voiture confortable et nous avions tout le temps pour explorer. Un excellent prix pour une si belle expérience. Merci ! »",
    "ar": "« يوم مثالي في الصويرة! كان السائق ملتزمًا بالموعد، والسيارة مريحة، وكان لدينا وقت كافٍ للاستكشاف. سعر رائع لتجربة جميلة. شكرًا! »"
  },
  "James T.": {
    "fr": "James T.",
    "ar": "جيمس ت."
  },
  "Essaouira day trip": {
    "fr": "Excursion d'une journée à Essaouira",
    "ar": "رحلة يومية إلى الصويرة"
  },
  "Reserve your spot": {
    "fr": "Réservez votre place",
    "ar": "احجز مكانك"
  },
  "Ready for an": {
    "fr": "Prêt pour une",
    "ar": "مستعد لـ"
  },
  "unforgettable day?": {
    "fr": "journée inoubliable ?",
    "ar": "يوم لا يُنسى؟"
  },
  "Send us your details and we’ll confirm your reservation directly on WhatsApp. Fast, simple, and personal — just the way it should be.": {
    "fr": "Envoyez-nous vos coordonnées et nous confirmerons votre réservation directement sur WhatsApp. Rapide, simple et personnel — comme il se doit.",
    "ar": "أرسل لنا بياناتك وسنؤكد حجزك مباشرة عبر واتساب. سريع وبسيط وشخصي — كما ينبغي أن يكون."
  },
  "Quick confirmation": {
    "fr": "Confirmation rapide",
    "ar": "تأكيد سريع"
  },
  "— we reply as soon as possible": {
    "fr": "— nous répondons dès que possible",
    "ar": "— نرد في أقرب وقت ممكن"
  },
  "No online payment needed": {
    "fr": "Aucun paiement en ligne requis",
    "ar": "لا حاجة للدفع الإلكتروني"
  },
  "— reserve now, pay later": {
    "fr": "— réservez maintenant, payez plus tard",
    "ar": "— احجز الآن وادفع لاحقًا"
  },
  "Free cancellation": {
    "fr": "Annulation gratuite",
    "ar": "إلغاء مجاني"
  },
  "— plans change, we understand": {
    "fr": "— les plans changent, nous comprenons",
    "ar": "— الخطط تتغير، نتفهم ذلك"
  },
  "Every day departures": {
    "fr": "Départs tous les jours",
    "ar": "انطلاق يومي"
  },
  "— pick the date that suits you": {
    "fr": "— choisissez la date qui vous convient",
    "ar": "— اختر التاريخ المناسب لك"
  },
  "Or message us directly": {
    "fr": "Ou écrivez-nous directement",
    "ar": "أو راسلنا مباشرة"
  },
  "Click the number to open WhatsApp": {
    "fr": "Cliquez sur le numéro pour ouvrir WhatsApp",
    "ar": "اضغط على الرقم لفتح واتساب"
  },
  "Request a reservation": {
    "fr": "Demander une réservation",
    "ar": "طلب حجز"
  },
  "Fill this in and we’ll receive it on WhatsApp.": {
    "fr": "Remplissez ce formulaire et nous le recevrons sur WhatsApp.",
    "ar": "املأ هذا النموذج وسنستلمه عبر واتساب."
  },
  "Full name": {
    "fr": "Nom complet",
    "ar": "الاسم الكامل"
  },
  "Phone number": {
    "fr": "Numéro de téléphone",
    "ar": "رقم الهاتف"
  },
  "(optional)": {
    "fr": "(facultatif)",
    "ar": "(اختياري)"
  },
  "Number of people": {
    "fr": "Nombre de personnes",
    "ar": "عدد الأشخاص"
  },
  "Select": {
    "fr": "Choisir",
    "ar": "اختر"
  },
  "1 person": {
    "fr": "1 personne",
    "ar": "شخص واحد"
  },
  "2 people": {
    "fr": "2 personnes",
    "ar": "شخصان"
  },
  "3 people": {
    "fr": "3 personnes",
    "ar": "3 أشخاص"
  },
  "4 people": {
    "fr": "4 personnes",
    "ar": "4 أشخاص"
  },
  "5 people": {
    "fr": "5 personnes",
    "ar": "5 أشخاص"
  },
  "6 people": {
    "fr": "6 personnes",
    "ar": "6 أشخاص"
  },
  "7+ people": {
    "fr": "7 personnes et plus",
    "ar": "7 أشخاص أو أكثر"
  },
  "Choose an excursion": {
    "fr": "Choisissez une excursion",
    "ar": "اختر رحلة"
  },
  "Select an excursion": {
    "fr": "Sélectionnez une excursion",
    "ar": "اختر رحلة"
  },
  "Ourika Valley & Atlas Mountains (from €15)": {
    "fr": "Vallée de l'Ourika & montagnes de l'Atlas (dès 15 €)",
    "ar": "وادي أوريكا وجبال الأطلس (ابتداءً من 15€)"
  },
  "Ouzoud Waterfalls (from €20)": {
    "fr": "Cascades d'Ouzoud (dès 20 €)",
    "ar": "شلالات أوزود (ابتداءً من 20€)"
  },
  "Agafay Desert, Camel Ride & Sunset (from €20)": {
    "fr": "Désert d'Agafay, chameau & coucher de soleil (dès 20 €)",
    "ar": "صحراء أكفاي، جمل وغروب (ابتداءً من 20€)"
  },
  "Essaouira - The Windy City (from €18)": {
    "fr": "Essaouira - la ville des vents (dès 18 €)",
    "ar": "الصويرة – مدينة الرياح (ابتداءً من 18€)"
  },
  "Ait Ben Haddou & Ouarzazate (from €25)": {
    "fr": "Aït Ben Haddou & Ouarzazate (dès 25 €)",
    "ar": "آيت بن حدو وورزازات (ابتداءً من 25€)"
  },
  "Palmeraie Quad & Camel Adventure (from €25)": {
    "fr": "Quad & chameau dans la palmeraie (dès 25 €)",
    "ar": "مغامرة quad وجمل في النخيل (ابتداءً من 25€)"
  },
  "Custom / Private tour": {
    "fr": "Visite personnalisée / privée",
    "ar": "جولة مخصصة / خاصة"
  },
  "Preferred date": {
    "fr": "Date souhaitée",
    "ar": "التاريخ المفضل"
  },
  "Message": {
    "fr": "Message",
    "ar": "رسالة"
  },
  "Send reservation on WhatsApp": {
    "fr": "Envoyer la réservation sur WhatsApp",
    "ar": "أرسل الحجز عبر واتساب"
  },
  "By sending, you’ll be redirected to WhatsApp with your reservation message ready to go.": {
    "fr": "En envoyant, vous serez redirigé vers WhatsApp avec votre message de réservation prêt à partir.",
    "ar": "عند الإرسال، سيتم توجيهك إلى واتساب مع رسالة الحجز جاهزة."
  },
  "Good to know": {
    "fr": "Bon à savoir",
    "ar": "معلومات مفيدة"
  },
  "Frequently asked": {
    "fr": "Questions",
    "ar": "الأسئلة"
  },
  "questions": {
    "fr": "fréquentes",
    "ar": "الشائعة"
  },
  "Everything you need to know before you go. Still have a question? We’re just a WhatsApp message away.": {
    "fr": "Tout ce qu'il faut savoir avant de partir. Une question ? Nous sommes à un message WhatsApp.",
    "ar": "كل ما تحتاج معرفته قبل الانطلاق. ما زالت لديك أسئلة؟ نحن على بُعد رسالة واتساب."
  },
  "Ask us anything": {
    "fr": "Posez-nous vos questions",
    "ar": "اسألنا أي شيء"
  },
  "How do I book an excursion?": {
    "fr": "Comment réserver une excursion ?",
    "ar": "كيف أحجز رحلة؟"
  },
  "Simply click any “Reserve on WhatsApp” button on this page, or fill in the reservation form. Your message will open in WhatsApp with all the details — just hit send! We’ll reply quickly to confirm your booking.": {
    "fr": "Cliquez simplement sur un bouton « Réserver sur WhatsApp » de cette page, ou remplissez le formulaire. Votre message s'ouvrira dans WhatsApp avec tous les détails — il ne reste plus qu'à envoyer ! Nous répondons vite pour confirmer.",
    "ar": "ما عليك إلا الضغط على أي زر «احجز عبر واتساب» في هذه الصفحة، أو ملء نموذج الحجز. ستفتح رسالتك في واتساب بكل التفاصيل — فقط اضغط إرسال! سنرد سريعًا لتأكيد حجزك."
  },
  "Do you run excursions every day?": {
    "fr": "Proposez-vous des excursions tous les jours ?",
    "ar": "هل الرحلات متاحة كل يوم؟"
  },
  "Yes! All our excursions are available every day, all year round. Just tell us your preferred date and we’ll arrange everything for you.": {
    "fr": "Oui ! Toutes nos excursions sont disponibles tous les jours, toute l'année. Indiquez-nous votre date préférée et nous organisons tout pour vous.",
    "ar": "نعم! جميع رحلاتنا متاحة كل يوم طوال السنة. أخبرنا بالتاريخ الذي تفضله وسنهتم بكل شيء."
  },
  "Is hotel pickup included?": {
    "fr": "La prise en charge à l'hôtel est-elle incluse ?",
    "ar": "هل الاستلام من الفندق مشمول؟"
  },
  "Yes, we offer free pickup and drop-off from your hotel or riad in Marrakech. When you book, just share your accommodation name or address and we’ll handle the rest.": {
    "fr": "Oui, nous offrons la prise en charge et le retour gratuits depuis votre hôtel ou riad à Marrakech. Lors de la réservation, indiquez simplement le nom ou l'adresse de votre hébergement et nous nous occupons du reste.",
    "ar": "نعم، نقدم استلامًا وإعادة مجانية من فندقك أو رياضك في مراكش. عند الحجز، ما عليك إلا إرسال اسم أو عنوان مكان إقامتك ونحن نتكفل بالباقي."
  },
  "How do I pay?": {
    "fr": "Comment payer ?",
    "ar": "كيف أدفع؟"
  },
  "No advance payment is required to reserve. You can pay on the day of the excursion. We’ll confirm the exact price and details with you on WhatsApp before your trip.": {
    "fr": "Aucun acompte n'est nécessaire pour réserver. Vous payez le jour de l'excursion. Nous vous confirmerons le prix exact et les détails sur WhatsApp avant votre voyage.",
    "ar": "لا يتطلب الحجز أي دفعة مسبقة. يمكنك الدفع يوم الرحلة. سنؤكد لك السعر الدقيق والتفاصيل عبر واتساب قبل رحلتك."
  },
  "Can you arrange private or custom tours?": {
    "fr": "Pouvez-vous organiser des visites privées ou sur mesure ?",
    "ar": "هل يمكنكم تنظيم جولات خاصة أو مخصصة؟"
  },
  "Absolutely. If you want a private excursion, a custom itinerary, or a multi-day trip, send us a message on WhatsApp with your ideas. We love creating tailor-made experiences.": {
    "fr": "Absolument. Si vous souhaitez une excursion privée, un itinéraire sur mesure ou un voyage de plusieurs jours, envoyez-nous vos idées sur WhatsApp. Nous adorons créer des expériences sur mesure.",
    "ar": "بالتأكيد. إذا كنت تريد رحلة خاصة أو برنامجًا مخصصًا أو رحلة متعددة الأيام، أرسل لنا أفكارك عبر واتساب. نحب ابتكار تجارب مصممة خصيصًا لك."
  },
  "What should I bring?": {
    "fr": "Que dois-je emporter ?",
    "ar": "ماذا أحضر معي؟"
  },
  "We recommend comfortable shoes, sunscreen, sunglasses, a hat, and a camera. For mountain or waterfall trips, bring a light jacket. For desert trips, a scarf is handy. We’ll share any specific tips when you book.": {
    "fr": "Nous recommandons des chaussures confortables, de la crème solaire, des lunettes, un chapeau et un appareil photo. Pour la montagne ou les cascades, prévoyez une veste légère. Pour le désert, un foulard est utile. Nous vous donnerons des conseils précis lors de la réservation.",
    "ar": "ننصح بأحذية مريحة وكريم واقٍ ونظارات شمسية وقبعة وكاميرا. لرحلات الجبال والشلالات، أحضر سترة خفيفة. وللصحراء، الوشاح مفيد. سنرسل لك نصائح محددة عند الحجز."
  },
  "Authentic day trips from the Red City. Every day, with heart.": {
    "fr": "Excursions authentiques d'une journée depuis la Ville Rouge. Tous les jours, avec le cœur.",
    "ar": "رحلات يومية أصيلة من المدينة الحمراء. كل يوم، بكل حب."
  },
  "Ourika Valley": {
    "fr": "Vallée de l'Ourika",
    "ar": "وادي أوريكا"
  },
  "Agafay Desert Sunset": {
    "fr": "Coucher de soleil à Agafay",
    "ar": "غروب أكفاي"
  },
  "Essaouira Day Trip": {
    "fr": "Excursion à Essaouira",
    "ar": "رحلة إلى الصويرة"
  },
  "Ait Ben Haddou": {
    "fr": "Aït Ben Haddou",
    "ar": "آيت بن حدو"
  },
  "Discover": {
    "fr": "Découvrir",
    "ar": "اكتشف"
  },
  "Why Choose Us": {
    "fr": "Pourquoi nous choisir",
    "ar": "لماذا تختارنا"
  },
  "Book Now": {
    "fr": "Réserver maintenant",
    "ar": "احجز الآن"
  },
  "Contact & Reservation": {
    "fr": "Contact & Réservation",
    "ar": "اتصل واحجز"
  },
  "WhatsApp (direct)": {
    "fr": "WhatsApp (direct)",
    "ar": "واتساب (مباشر)"
  },
  "Phone": {
    "fr": "Téléphone",
    "ar": "الهاتف"
  },
  "Location": {
    "fr": "Emplacement",
    "ar": "الموقع"
  },
  "Marrakech, Morocco": {
    "fr": "Marrakech, Maroc",
    "ar": "مراكش، المغرب"
  },
  "© 2026 Excursions Marrakech Everyday. All rights reserved.": {
    "fr": "© 2026 Excursions Marrakech Everyday. Tous droits réservés.",
    "ar": "© 2026 إكستكرشنز مراكش إفري داي. جميع الحقوق محفوظة."
  },
  "Made with": {
    "fr": "Fait avec",
    "ar": "صُنع بـ"
  },
  "in Marrakech": {
    "fr": "à Marrakech",
    "ar": "في مراكش"
  },

  /* ---- New destinations & offers (2026) ---- */
  "Mountain escape": { "fr": "Évasion montagne", "ar": "هروب جبلي" },
  "Waterfall hike": { "fr": "Rando cascades", "ar": "نزهة الشلالات" },
  "Atlantic resort": { "fr": "Station atlantique", "ar": "منتجع أطلسي" },
  "Iconic landmark": { "fr": "Monument emblématique", "ar": "معلم أيقوني" },
  "Sunrise special": { "fr": "Spécial lever du soleil", "ar": "عرض الشروق" },
  "2 nights included": { "fr": "2 nuits incluses", "ar": "ليلتان مشمولتان" },
  "3 Days / 2 Nights": { "fr": "3 jours / 2 nuits", "ar": "3 أيام / ليلتان" },
  "1 Long Day": { "fr": "Longue journée", "ar": "يوم طويل" },

  "Imlil & High Atlas Mountains": {
    "fr": "Imlil & montagnes du Haut Atlas",
    "ar": "إمل وجبال الأطلس العالي"
  },
  "Walk through terraced Berber villages at the foot of Mount Toubkal, share mint tea with locals, and breathe the crisp air of the High Atlas.": {
    "fr": "Baladez dans des villages berbères en terrasses au pied du Toubkal, partagez un thé à la menthe avec les habitants et respirez l'air pur du Haut Atlas.",
    "ar": "تجوّل في قرى أمازيغية مدرّجة عند سفح جبل توبقال، وشارك شاي النعناع مع الأهالي، واستنشق هواء الأطلس العالي المنعش."
  },
  "Guided walk in Aroumd village": { "fr": "Balade guidée dans le village d'Aroumd", "ar": "جولة إرشادية في قرية أرومد" },
  "Mount Toubkal panorama": { "fr": "Panorama sur le mont Toubkal", "ar": "إطلالة على جبل توبقال" },
  "Mint tea with Berber families": { "fr": "Thé à la menthe avec des familles berbères", "ar": "شاي النعناع مع عائلات أمازيغية" },

  "Setti Fatma Waterfalls & Ourika": {
    "fr": "Cascades de Setti Fatma & Ourika",
    "ar": "شلالات ستي فاطمة وأوريكا"
  },
  "Follow the Ourika River to the seven cascades of Setti Fatma on a guided mountain hike past Berber villages and cool natural pools.": {
    "fr": "Suivez l'oued Ourika jusqu'aux sept cascades de Setti Fatma lors d'une randonnée encadrée entre villages berbères et piscines naturelles fraîches.",
    "ar": "اتبع نهر أوريكا إلى شلالات ستي فاطمة السبعة في رحلة مشي إرشادية بين القرى الأمازيغية والبرك الطبيعية المنعشة."
  },
  "Seven mountain cascades": { "fr": "Sept cascades de montagne", "ar": "سبعة شلالات جبلية" },
  "Riverside Berber villages": { "fr": "Villages berbères au bord de l'oued", "ar": "قرى أمازيغية على ضفاف النهر" },
  "Local mountain guide": { "fr": "Guide local de montagne", "ar": "مرشد جبلي محلي" },

  "Agadir Beach & Marina Day Trip": {
    "fr": "Excursion plage & marina d'Agadir",
    "ar": "رحلة شاطئ ومرسى أكادير"
  },
  "Head west for a full day of Atlantic sunshine — hilltop Kasbah Oufella views, the modern marina, long sandy beaches, and Souk El Had.": {
    "fr": "Partez à l'ouest pour une journée entière de soleil atlantique — panorama depuis la kasbah Oufella, marina moderne, longues plages de sable et souk El Had.",
    "ar": "توجّه غربًا ليوم كامل من شمس الأطلسي — إطلالة قصبة أوفيلا، المارينا الحديثة، الشواطئ الرملية الطويلة، وسوق الحاد."
  },
  "Kasbah Oufella panorama": { "fr": "Panorama de la kasbah Oufella", "ar": "إطلالة قصبة أوفيلا" },
  "Marina & sandy beach": { "fr": "Marina & plage de sable", "ar": "المارينا والشاطئ الرملي" },
  "Souk El Had market": { "fr": "Marché du souk El Had", "ar": "سوق الحاد" },

  "Casablanca & Hassan II Mosque": {
    "fr": "Casablanca & mosque Hassan II",
    "ar": "الدار البيضاء ومسجد الحسن الثاني"
  },
  "Visit Morocco's largest city and its oceanfront landmark, then explore the Habous quarter, Ain Diab corniche, and art-deco centre.": {
    "fr": "Découvrez la plus grande ville du Maroc et son monument en bord de mer, puis explorez le quartier Habous, la corniche Ain Diab et le centre art déco.",
    "ar": "زر أكبر مدينة في المغرب ومعلمها المطل على البحر، ثم استكشف حي الحبوس وكورنيش عين الذئاب والوسط الفني."
  },
  "Hassan II Mosque oceanfront": { "fr": "Mosquée Hassan II en bord de mer", "ar": "مسجد الحسن الثاني على البحر" },
  "Habous old quarter": { "fr": "Quartier ancien du Habous", "ar": "حي الحبوس القديم" },
  "Ain Diab corniche": { "fr": "Corniche Ain Diab", "ar": "كورنيش عين الذئاب" },

  "Hot Air Balloon over Marrakech": {
    "fr": "Montgolfière au-dessus de Marrakech",
    "ar": "رحلة منطاد فوق مراكش"
  },
  "Float above the Palmeraie and Atlas foothills at sunrise on a 45–60 minute flight, with Berber breakfast and flight certificate included.": {
    "fr": "Planez au-dessus de la palmeraie et des contreforts de l'Atlas au lever du soleil pendant 45 à 60 minutes, avec petit-déjeuner berbère et certificat de vol inclus.",
    "ar": "حلّق فوق بستان النخيل وسفوح الأطلس عند الشروق لمدة 45 إلى 60 دقيقة، مع فطور أمازيغي وشهادة طيران مشمولة."
  },
  "45–60 min sunrise flight": { "fr": "Vol de 45 à 60 min au lever du soleil", "ar": "طيران 45 إلى 60 دقيقة عند الشروق" },
  "Berber breakfast": { "fr": "Petit-déjeuner berbère", "ar": "فطور أمازيغي" },
  "Flight certificate": { "fr": "Certificat de vol", "ar": "شهادة طيران" },

  "Merzouga Sahara Desert – 3 Days": {
    "fr": "Sahara de Merzouga – 3 jours",
    "ar": "صحراء مرزوغة – 3 أيام"
  },
  "Cross the High Atlas, Dades & Todra gorges to Erg Chebbi. Sunset camel ride, desert camp under the stars, and half board included.": {
    "fr": "Traversez le Haut Atlas et les gorges du Dadès et du Todra jusqu'à Erg Chebbi. Balade à chameau au coucher du soleil, campement sous les étoiles et demi-pension inclus.",
    "ar": "اعبر الأطلس العالي ومضيقي داديس وتودرا إلى عرق الشبي. رحلة جمل عند الغروب ومخيم تحت النجوم وإقامة بنصف إقامة مشمولة."
  },
  "Ait Ben Haddou & Todra Gorge": { "fr": "Aït Ben Haddou & gorges du Todra", "ar": "آيت بن حدو ومضيق تودرا" },
  "Sunset camel ride in Erg Chebbi": { "fr": "Balade à chameau au coucher du soleil à Erg Chebbi", "ar": "رحلة جمل عند الغروب في عرق الشبي" },
  "Desert camp & half board": { "fr": "Campement désert & demi-pension", "ar": "مخيم صحراوي ونصف إقامة" },

  "Imlil & High Atlas Mountains (from €20)": { "fr": "Imlil & montagnes du Haut Atlas (dès 20 €)", "ar": "إمل وجبال الأطلس العالي (ابتداءً من 20€)" },
  "Setti Fatma Waterfalls & Ourika (from €18)": { "fr": "Cascades de Setti Fatma & Ourika (dès 18 €)", "ar": "شلالات ستي فاطمة وأوريكا (ابتداءً من 18€)" },
  "Agadir Beach & Marina Day Trip (from €30)": { "fr": "Excursion plage & marina d'Agadir (dès 30 €)", "ar": "رحلة شاطئ ومرسى أكادير (ابتداءً من 30€)" },
  "Casablanca & Hassan II Mosque (from €23)": { "fr": "Casablanca & mosque Hassan II (dès 23 €)", "ar": "الدار البيضاء ومسجد الحسن الثاني (ابتداءً من 23€)" },
  "Hot Air Balloon over Marrakech (from €65)": { "fr": "Montgolfière au-dessus de Marrakech (dès 65 €)", "ar": "رحلة منطاد فوق مراكش (ابتداءً من 65€)" },
  "Merzouga Sahara Desert – 3 Days / 2 Nights (from €95)": { "fr": "Sahara de Merzouga – 3 jours / 2 nuits (dès 95 €)", "ar": "صحراء مرزوغة – 3 أيام / ليلتان (ابتداءً من 95€)" },

  "Imlil & High Atlas": { "fr": "Imlil & Haut Atlas", "ar": "إمل والأطلس" },
  "Setti Fatma Waterfalls": { "fr": "Cascades de Setti Fatma", "ar": "شلالات ستي فاطمة" },
  "Agadir Beach & Marina": { "fr": "Plage & marina d'Agadir", "ar": "شاطئ ومرسى أكادير" },
  "Casablanca & Hassan II": { "fr": "Casablanca & Hassan II", "ar": "الدار البيضاء والحسن الثاني" },
  "Marrakech Hot Air Balloon": { "fr": "Montgolfière à Marrakech", "ar": "منطاد مراكش" },
  "Merzouga Sahara (3 Days)": { "fr": "Sahara de Merzouga (3 jours)", "ar": "صحراء مرزوغة (3 أيام)" }
};
  const I18N_ATTR = {
  "Language": {
    "fr": "Langue",
    "ar": "اللغة"
  },
  "Excursions Marrakech Everyday – Discover the best excursions from Marrakech: Ourika, Ouzoud, Agafay, Essaouira, Imlil, Agadir, hot air balloon, Merzouga Sahara & more. Book directly on WhatsApp.": {
    "fr": "Excursions Marrakech Everyday — Découvrez les plus belles excursions au départ de Marrakech : Ourika, Ouzoud, Agafay, Essaouira, Imlil, Agadir, montgolfière, Sahara de Merzouga et plus encore. Réservez directement sur WhatsApp.",
    "ar": "إكستكرشنز مراكش إفري داي — اكتشف أجمل الرحلات من مراكش: أوريكا، أوزود، أكفاي، الصويرة، إمل، أكادير، منطاد، صحراء مرزوغة والمزيد. احجز مغامرتك مباشرة عبر واتساب."
  },
  "Excursions Marrakech Everyday | Authentic Day Trips & Adventures": {
    "fr": "Excursions Marrakech Everyday | Excursions authentiques & aventures",
    "ar": "إكستكرشنز مراكش إفري داي | رحلات أصيلة ومغامرات"
  },
  "Excursions Marrakech Everyday home": {
    "fr": "Accueil Excursions Marrakech Everyday",
    "ar": "الصفحة الرئيسية لإكستكرشنز مراكش إفري داي"
  },
  "Open menu": {
    "fr": "Ouvrir le menu",
    "ar": "افتح القائمة"
  },
  "Scroll to excursions": {
    "fr": "Faire défiler vers les excursions",
    "ar": "مرّر إلى الرحلات"
  },
  "Excursion filters": {
    "fr": "Filtres des excursions",
    "ar": "تصفية الرحلات"
  },
  "Scenic Moroccan landscape": {
    "fr": "Paysage marocain",
    "ar": "منظر طبيعي مغربي"
  },
  "5 out of 5 stars": {
    "fr": "5 étoiles sur 5",
    "ar": "5 من 5 نجوم"
  },
  "Your name": {
    "fr": "Votre nom",
    "ar": "اسمك"
  },
  "+212 ...": {
    "fr": "+212 ...",
    "ar": "+212 ..."
  },
  "Hotel pickup location, special requests, questions...": {
    "fr": "Lieu de prise en charge, demandes particulières, questions...",
    "ar": "مكان الاستلام، طلبات خاصة، أسئلة..."
  },
  "WhatsApp": {
    "fr": "WhatsApp",
    "ar": "واتساب"
  },
  "love": {
    "fr": "amour",
    "ar": "حب"
  },
  "Book on WhatsApp": {
    "fr": "Réserver sur WhatsApp",
    "ar": "احجز عبر واتساب"
  },
  "Excursions Marrakech Everyday logo": {
    "fr": "Logo Excursions Marrakech Everyday",
    "ar": "شعار إكستكرشنز مراكش إفري داي"
  }
};
  const I18N_WA = {
  "generic": {
    "en": "Hello! I would like to know more about your excursions from Marrakech.",
    "fr": "Bonjour ! Je souhaite en savoir plus sur vos excursions au départ de Marrakech.",
    "ar": "مرحبًا! أود معرفة المزيد عن رحلاتكم من مراكش."
  },
  "custom": {
    "en": "Hello! I am looking for a custom/private excursion from Marrakech. Can you help me plan something special?",
    "fr": "Bonjour ! Je cherche une excursion personnalisée/privée au départ de Marrakech. Pouvez-vous m'aider à organiser quelque chose de spécial ?",
    "ar": "مرحبًا! أبحث عن رحلة مخصصة/خاصة من مراكش. هل يمكنكم مساعدتي في التخطيط لشيء مميز؟"
  },
  "reserveHead": {
    "en": "Hello Excursions Marrakech Everyday! 👋\n\nI would like to reserve: ",
    "fr": "Bonjour Excursions Marrakech Everyday ! 👋\n\nJe souhaite réserver : ",
    "ar": "مرحبًا إكستكرشنز مراكش إفري داي! 👋\n\nأود حجز: "
  },
  "reserveTail": {
    "en": ".\n\nPlease let me know the availability and details.\n\nName: \nDate: \nNumber of people: ",
    "fr": ".\n\nMerci de m'indiquer les disponibilités et les détails.\n\nNom : \nDate : \nNombre de personnes : ",
    "ar": ".\n\nيرجى إخباري بالتوفر والتفاصيل.\n\nالاسم: \nالتاريخ: \nعدد الأشخاص: "
  },
  "priceFrom": {
    "en": " (",
    "fr": " (",
    "ar": " ("
  },
  "formHead": {
    "en": "Hello Excursions Marrakech Everyday! 👋\n\nI would like to make a reservation.\n\n",
    "fr": "Bonjour Excursions Marrakech Everyday ! 👋\n\nJe souhaite faire une réservation.\n\n",
    "ar": "مرحبًا إكستكرشنز مراكش إفري داي! 👋\n\nأود تقديم طلب حجز.\n\n"
  },
  "lName": {
    "en": "👤 Name: ",
    "fr": "👤 Nom : ",
    "ar": "👤 الاسم: "
  },
  "lPhone": {
    "en": "📞 My phone: ",
    "fr": "📞 Mon téléphone : ",
    "ar": "📞 هاتفي: "
  },
  "lExcursion": {
    "en": "🗺️ Excursion: ",
    "fr": "🗺️ Excursion : ",
    "ar": "🗺️ الرحلة: "
  },
  "lDate": {
    "en": "📅 Preferred date: ",
    "fr": "📅 Date souhaitée : ",
    "ar": "📅 التاريخ المفضل: "
  },
  "lGuests": {
    "en": "👥 Number of people: ",
    "fr": "👥 Nombre de personnes : ",
    "ar": "👥 عدد الأشخاص: "
  },
  "lNotes": {
    "en": "📝 Notes: ",
    "fr": "📝 Remarques : ",
    "ar": "📝 ملاحظات: "
  },
  "formTail": {
    "en": "\nPlease confirm availability and the total price. Thank you!",
    "fr": "\nMerci de confirmer la disponibilité et le prix total. Merci !",
    "ar": "\nيرجى تأكيد التوفر والسعر الإجمالي. شكرًا لك!"
  }
};

  const LANGS = ['en', 'fr', 'ar'];
  const STORE_KEY = 'eme-lang';
  const ATTRS = ['placeholder', 'aria-label', 'title', 'content'];

  let current = 'en';
  let ready = false;

  function normalize(lang) {
    lang = String(lang || '').toLowerCase();
    if (lang.indexOf('ar') === 0) return 'ar';
    if (lang.indexOf('fr') === 0) return 'fr';
    return 'en';
  }

  function getLang() { return current; }

  function lookup(map, key, lang) {
    if (!key) return null;
    const entry = map[key];
    if (!entry) return null;
    if (lang === 'en') return key;
    const v = entry[lang];
    return v || key;
  }

  // ---- snapshot original English text/attrs once ----
  const originalText = new WeakMap();

  function textNodes() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        const p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest('script, style, svg, noscript')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const list = [];
    let n;
    while ((n = walker.nextNode())) list.push(n);
    return list;
  }

  function snapshot() {
    textNodes().forEach(function (n) {
      if (!originalText.has(n)) originalText.set(n, n.nodeValue);
    });
    Array.prototype.forEach.call(document.querySelectorAll('*'), function (el) {
      const store = {};
      ATTRS.forEach(function (a) {
        const v = el.getAttribute(a);
        if (v) store[a] = v;
      });
      if (Object.keys(store).length) el.__i18nAttrs = store;
    });
  }

  function applyText(lang) {
    textNodes().forEach(function (n) {
      const orig = originalText.get(n);
      if (orig === undefined) return;
      const key = orig.trim();
      const translated = lookup(I18N_TEXT, key, lang);
      if (!translated || translated === key || key === '') {
        n.nodeValue = orig;
        return;
      }
      const lead = (orig.match(/^\s*/) || [''])[0];
      const trail = (orig.match(/\s*$/) || [''])[0];
      n.nodeValue = lead + translated + trail;
    });
  }

  function applyAttrs(lang) {
    Array.prototype.forEach.call(document.querySelectorAll('*'), function (el) {
      const store = el.__i18nAttrs;
      if (!store) return;
      ATTRS.forEach(function (a) {
        const v = store[a];
        if (!v) return;
        const translated = lookup(I18N_ATTR, v, lang);
        el.setAttribute(a, translated || v);
      });
    });
  }

  let originalTitle = null;
  let originalDescription = null;

  function applyMeta(lang) {
    if (originalTitle === null) originalTitle = document.title;
    const t = lookup(I18N_ATTR, originalTitle, lang);
    document.title = t || originalTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      if (originalDescription === null) originalDescription = desc.getAttribute('content') || '';
      const d = lookup(I18N_ATTR, originalDescription, lang);
      desc.setAttribute('content', d || originalDescription);
    }
  }

  function setLang(lang, persist) {
    lang = normalize(lang);
    if (LANGS.indexOf(lang) === -1) lang = 'en';
    current = lang;

    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    applyText(lang);
    applyAttrs(lang);
    applyMeta(lang);

    document.querySelectorAll('.lang-btn').forEach(function (b) {
      const on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });

    if (persist !== false) {
      try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    }
    window.dispatchEvent(new CustomEvent('eme:languagechange', { detail: { lang: lang } }));
  }

  function wa(key) {
    const entry = I18N_WA[key];
    if (!entry) return '';
    return entry[current] || entry.en || '';
  }

  function init() {
    if (ready) return;
    snapshot();
    ready = true;

    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    let saved = 'en';
    try { saved = localStorage.getItem(STORE_KEY) || 'en'; } catch (e) {}
    setLang(saved, false);
  }

  window.I18N = { getLang: getLang, setLang: setLang, wa: wa, langs: LANGS };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
