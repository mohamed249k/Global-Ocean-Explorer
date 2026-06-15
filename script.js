/* Global Ocean Explorer - Main JavaScript (script.js) */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 🗄️ SCIENTIFIC DATASET (ARABIC)
    // ==========================================

    const OCEANS_DB = {
        pacific: {
            title: "المحيط الهادئ (الأطلس الجغرافي)",
            badge: "أكبر وأعمق مسطح مائي على وجه الأرض",
            description: "يمتد المحيط الهادئ من القطب الشمالي شمالاً إلى المحيط المتجمد الجنوبي جنوباً، ويحده من الغرب آسيا وأستراليا ومن الشرق الأمريكتان. يغطي ما يقرب من 46% من مساحة مياه الأرض وثلث مساحتها الإجمالية، مما يجعله أكبر من كل مساحة اليابسة مجتمعة.",
            narrative: "تاريخياً، قاد المغامر فرناندو ماجلان البعثة الإسبانية الأولى عبر هذا المحيط في عام 1520 وأطلق عليه اسم 'المسالم' أو 'الهادئ' بسبب هدوء مياهه في ذلك الوقت. يضم الحزام الناري النشط بركانياً وزلزالياً.",
            area: "165,250,000 كم²",
            avgDepth: "4,280 متر",
            maxDepth: "10,994 متر (خندق ماريانا)",
            currents: "تيار كروشيو، تيار كاليفورنيا، تيار بيرو، التيار الاستوائي الشمالي",
            life: "الحوت الأزرق، القرش الأبيض الكبير، الحبار العملاق، ثعلب البحر، الأخطبوط العملاق"
        },
        atlantic: {
            title: "المحيط الأطلسي (بحر الظلمات)",
            badge: "ثاني أكبر محيطات العالم والفاصل الجغرافي التاريخي",
            description: "يفصل المحيط الأطلسي بين العالم القديم (أوروبا وأفريقيا) والعالم الجديد (الأمريكتين). يمثل حوالي 20% من مساحة الأرض و29% من مسطحاتها المائية. يمتاز بوجود سلسلة جبال وسط الأطلسي النشطة تحت مياهه.",
            narrative: "سماه الرومان قديماً 'بحر الظلمات'، وتاريخياً ارتبط بحركة الملاحة والاستكشافات الكبرى وعصر الاستعمار. يحتوي على خندق بورتوريكو وهو أعمق نقطة فيه، ويمتاز بظاهرة مثلث برمودا الغامض.",
            area: "106,460,000 كم²",
            avgDepth: "3,646 متر",
            maxDepth: "8,376 متر (خندق بورتوريكو)",
            currents: "تيار الخليج الدافئ (Gulf Stream)، تيار الكناري، تيار بنغويلا",
            life: "الحوت الأحدب، الدلفين ذو الأنف الزجاجي، التونة ذات الزعانف الزرقاء، السلاحف البحرية"
        },
        indian: {
            title: "المحيط الهندي (مسار التجارة التاريخي)",
            badge: "المحيط الأكثر دفئاً وشريان الطاقة العالمي",
            description: "يقع بين قارات آسيا وأفريقيا وأستراليا. يمتاز بدفء مياهه وتنوع حياته المرجانية والرياح الموسمية، ويعتبر شرياناً رئيسياً لنقل النفط والغاز من منطقة الخليج العربي إلى بقية العالم منذ العصور القديمة.",
            narrative: "لعب المحيط الهندي دوراً محورياً في تجارة التوابل والحرير القديمة، وعرفته الحضارات الإسلامية والآسيوية جيداً. تؤثر الرياح الموسمية فيه بشكل حاسم على الأمطار والزراعة في الهند وجنوب آسيا.",
            area: "70,560,000 كم²",
            avgDepth: "3,741 متر",
            maxDepth: "7,290 متر (خندق سوندا)",
            currents: "تيار الصومال، تيار مدغشقر، تيار غرب أستراليا",
            life: "أطوم البحر (عروس البحر)، سمكة المهرج، قرش الحوت، مانتا راي، سلاحف صقرية المنقار"
        },
        arctic: {
            title: "المحيط المتجمد الشمالي (منظم المناخ العالمي)",
            badge: "أصغر المحيطات وأكثرها برودة وغطاءً جليدياً",
            description: "يقع في المنطقة القطبية الشمالية وهو أصغر المحيطات الخمسة وأقلها عمقاً. يغطيه الجليد الكثيف طوال العام تقريباً، ويلعب دوراً مصيرياً في تنظيم درجة حرارة كوكب الأرض وعكس أشعة الشمس الضارة.",
            narrative: "يواجه هذا المحيط اليوم خطراً شديداً بسبب ظاهرة التغير المناخي والاحتباس الحراري، حيث تذوب أجزاء واسعة من غطائه الجليدي سنوياً بمعدلات قياسية، مما يهدد الكائنات المحلية ويفتح ممرات ملاحة تجارية جديدة.",
            area: "14,060,000 كم²",
            avgDepth: "1,205 متر",
            maxDepth: "5,450 متر (أخدود ليتكي)",
            currents: "تيار النرويج، تيار شرق جرينلاند، تيار كندا الاستوائي",
            life: "الدب القطبي، الحوت المرقط (ناروال)، الفقمة الملتحية، الفظ، قرش جرينلاند"
        },
        southern: {
            title: "المحيط المتجمد الجنوبي (محيط القارة القطبية)",
            badge: "المحيط البارد المحيط بقارة القطب الجنوبي",
            description: "يطوق القارة القطبية الجنوبية (أنتاركتيكا)، ويمتاز بتياراته المائية الغربية الهائلة والباردة جداً، وله تنوع بيولوجي فريد وبارز جداً يعتمد على كائن الكريل الصغير الذي يشكل أساس الغذاء لمعظم الحيوانات هناك.",
            narrative: "تم الاعتراف به رسمياً كمحيط منفصل من قبل المنظمات الجغرافية الدولية نظراً لتياراته المميزة التي تعزل القارة القطبية وتحافظ على برودتها. تسوده أقوى الرياح والعواصف البحرية في العالم.",
            area: "20,330,000 كم²",
            avgDepth: "3,270 متر",
            maxDepth: "7,434 متر (خندق ساندويتش الجنوبي)",
            currents: "التيار القطبي المحيط بأنتاركتيكا (أقوى تيار في العالم)",
            life: "الحوت الأزرق، البطريق الإمبراطوري، فقمة ليوبارد، طائر الألباتروس، كائن الكريل"
        }
    };

    const MAP_POINTS = {
        mariana: {
            tag: "خندق سحيق",
            title: "أخدود ماريانا (Mariana Trench)",
            depth: "10,994 متر",
            coords: "11.3733° N, 142.1867° E",
            desc: "هو أعمق نقطة على سطح الأرض، ويقع في غرب المحيط الهادئ. يمتاز بظلمة تامة وضغط مائي هائل يعادل 1000 ضعف الضغط الجوي عند سطح البحر وحرارة مياه قريبة من التجمد.",
            story: "تم استكشاف أعمق نقطة فيه والمعروفة بـ 'تشالنجر ديب' لأول مرة في عام 1960 بواسطة الغواصة تريست، ولاحقاً بواسطة المخرج والباحث جيمس كاميرون في عام 2012 على متن الغواصة ديب سي تشالنجر."
        },
        tonga: {
            tag: "خندق سحيق",
            title: "خندق تونغا (Tonga Trench)",
            depth: "10,882 متر",
            coords: "22.9300° S, 174.7800° W",
            desc: "ثاني أعمق خندق في العالم، ويقع في جنوب غرب المحيط الهادئ. تشكل نتيجة هبوط صفيحة المحيط الهادئ تحت الصفيحة الهندية الأسترالية، وهو منطقة نشطة جداً بالزلازل القوية.",
            story: "تعتبر نقطة 'أفق هورايزون ديب' هي الأعمق فيه، وتجري فيه حالياً أبحاث واسعة لدراسة الحركات التكتونية وتأثيرها على حدوث أمواج أمواج التسونامي المدمرة في المحيط الهادئ."
        },
        titanic: {
            tag: "حطام سفينة تاريخية",
            title: "حطام سفينة تيتانيك (Titanic)",
            depth: "3,800 متر",
            coords: "41.7269° N, 49.9482° W",
            desc: "حطام السفينة السياحية البريطانية الأسطورية التي غرقت في أول رحلة لها عام 1912 بعد اصطدامها بجبل جليدي، مما أدى لوفاة أكثر من 1500 شخص.",
            story: "تم اكتشاف الحطام في عام 1985 بواسطة المستكشف روبرت بالارد باستخدام الغواصة ألفين. يرقد الحطام منقسماً إلى جزئين متباعدين، وتتغذى عليه بكتيريا فريدة تأكل الحديد مما يهدد بتلاشيه مستقبلاً."
        },
        gbr: {
            tag: "شعب مرجانية",
            title: "الحاجز المرجاني العظيم (Great Barrier Reef)",
            depth: "0 - 150 متر",
            coords: "18.2870° S, 147.6900° E",
            desc: "أكبر نظام للشعاب المرجانية في العالم، ويمتد لمسافة تزيد عن 2300 كيلومتر قبالة سواحل أستراليا. يعتبر من أغنى البيئات البحرية بالتنوع البيولوجي على وجه الأرض ويمكن رؤيته من الفضاء.",
            story: "يواجه هذا المعلم الطبيعي خطراً جسيماً نتيجة لارتفاع حرارة المياه وظاهرة ابيضاض المرجان، وتجري جهود علمية لحمايته من التدمير الكامل."
        },
        kavachi: {
            tag: "بركان غارق نشط",
            title: "بركان كافاتشي تحت المائي (Kavachi)",
            depth: "20 متر تحت السطح",
            coords: "9.0200° S, 157.9500° E",
            desc: "واحد من أكثر البراكين تحت المائية نشاطاً في العالم، ويقع في جزر سليمان جنوب المحيط الهادئ. يثور باستمرار منتجاً جزراً مؤقتة تختفي سريعاً بفعل الأمواج.",
            story: "اشتهر البركان في السنوات الأخيرة علمياً بلقب 'بركان القرش'، بعد أن اكتشف الباحثون وجود قروش من فصيلة رأس المطرقة تعيش وتتكاثر داخل فوهته الساخنة والحمضية بالرغم من الغازات السامة."
        },
        kuril: {
            tag: "خندق سحيق",
            title: "خندق كوريل-كامشاتكا (Kuril-Kamchatka)",
            depth: "10,500 متر",
            coords: "47.5000° N, 155.3000° E",
            desc: "خندق عميق يقع في شمال المحيط الهادئ موازياً لجزر كوريل. تكون نتيجة هبوط القشرة الأرضية، ويمتاز ببيئة مظلمة وضغوط شديدة.",
            story: "تم مسحه في الخمسينات بواسطة بعثة السفينة السوفيتية فيتياز، التي سجلت وجود كائنات حية غريبة متكيفة مع العيش في عمق يفوق 8000 متر تحت ضغط ساحق."
        },
        philippine: {
            tag: "خندق سحيق",
            title: "خندق الفلبين (Philippine Trench)",
            depth: "10,540 متر",
            coords: "10.4700° N, 126.6000° E",
            desc: "خندق ضخم يمتد في الجانب الشرقي من الفلبين. يعتبر من أعمق التصدعات الأرضية في القشرة المحيطية الناتجة عن تلاقي الصفائح التكتونية.",
            story: "تم قياس عمقه لأول مرة بواسطة السفينة الألمانية إمدن في عام 1927، ولاحقاً استكشفته سفينة غالاتيا الدنماركية عام 1951 وسحبت عينات طمي تحتوي على كائنات لاهوائية غريبة."
        }
    };

    const DEPTH_ZONES = {
        sunlight: {
            name: "المنطقة المضاءة بالشمس (Epipelagic Zone)",
            range: "0 - 200 متر",
            light: "100% - ضوء النهار كامل",
            temp: "12°C إلى 36°C",
            pressure: "1 - 20 ضغط جوي (atm)",
            desc: "هذه هي الطبقة العليا التي يتغلغل فيها ضوء الشمس بكفاية للسماح بالتمثيل الضوئي النباتي. يحدث فيها أكثر من 90% من الحياة البحرية الإجمالية، وتضم الشعاب المرجانية وغابات الأعشاب البحرية والكائنات البحرية المألوفة كالدلافين والأسماك التجارية.",
            fauna: "الدلافين، السلاحف البحرية، التونة، قنديل البحر، الشعاب المرجانية، القرش الأبيض الكبير، الحوت الأزرق."
        },
        twilight: {
            name: "منطقة الشفق (Mesopelagic Zone)",
            range: "200 - 1000 متر",
            light: "أقل من 1% - ضوء خافت جداً",
            temp: "4°C إلى 12°C",
            pressure: "20 - 100 ضغط جوي (atm)",
            desc: "يبدأ الضوء في التلاشي بسرعة حتى ينعدم تقريباً في قاع هذه الطبقة. لا تنمو النباتات هنا لعدم كفاية الضوء للتمثيل الضوئي. تتميز الكائنات التي تعيش هنا بأعضاء مضيئة حيوياً (Bioluminescence) وأعين كبيرة جداً لرصد أي بصيص ضوء.",
            fauna: "سمكة الفأس، الكلمار المضيء، سمك الفانوس، الأخطبوط الزجاجي، ثعبان البحر المبتلع."
        },
        midnight: {
            name: "منطقة منتصف الليل (Bathypelagic Zone)",
            range: "1000 - 4000 متر",
            light: "0% - ظلام دامس مطلق",
            temp: "حوالي 4°C ثابتة",
            pressure: "100 - 400 ضغط جوي (atm)",
            desc: "منطقة مظلمة تماماً لا يصلها أي ضوء شمس على الإطلاق. المصدر الوحيد للضوء هو الإضاءة الحيوية التي تنتجها الكائنات نفسها لجذب الفرائس أو التزاوج. الضغط هنا ساحق ويعادل وزن سيارة فوق كل سنتيمتر مربع.",
            fauna: "سمكة الصياد (Anglerfish)، الحبار العملاق، الحبار مصاص الدماء، القرش الحاضن للأعماق."
        },
        abyssal: {
            name: "المنطقة السحيقة (Abyssopelagic Zone)",
            range: "4000 - 6000 متر",
            light: "0% - ظلام تام وضغط فائق",
            temp: "2°C إلى 3°C",
            pressure: "400 - 600 ضغط جوي (atm)",
            desc: "منطقة شديدة القسوة والبرودة، تغطي مساحات شاسعة من قاع المحيط العالمي. يكسو القاع طمي طيني ناعم ناتج عن ترسب هياكل الكائنات الميتة لآلاف السنين. تعتمد الكائنات هنا في غذائها على 'ثلوج البحر' المتساقطة من الطبقات العليا.",
            fauna: "سمكة الركيزة (Tripod Fish)، أخطبوط دامبو (Dumbo Octopus)، خيار البحر السحيق، قمل المياه المالحة العملاق."
        },
        hadal: {
            name: "منطقة الأعماق الأخدودية (Hadalpelagic Zone)",
            range: "6000 - 11000 متر",
            light: "0% - ضغط يفوق التصور",
            temp: "1°C إلى 4°C",
            pressure: "600 - 1100 ضغط جوي (atm)",
            desc: "أعمق بقع المحيطات وتتكون أساساً من الخنادق والصدوع التكتونية السحيقة. يعتبر العيش هنا معجزة بيولوجية حقيقية، حيث تتطلب كائنات هذه الطبقة تكيفات بروتينية وخلوية معقدة جداً تمنع انهيار خلاياها تحت الضغط الذي يعادل وزن 50 طائرة جامبو.",
            fauna: "مزدوجات الأرجل العملاقة (Amphipods)، سمكة أخدود ماريانا الهلامية (Snailfish)، بكتيريا الأعماق التكافلية."
        }
    };

    const MARINE_SPECIES = [
        {
            id: "blue_whale",
            category: "mammals",
            title: "الحوت الأزرق",
            sciName: "Balaenoptera musculus",
            image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
            status: "en",
            statusText: "مهدد بالانقراض",
            desc: "أضخم كائن حي عاش على كوكب الأرض على الإطلاق، حيث يفوق حجمه حجم أكبر الديناصورات المكتشفة. يصل طوله إلى 30 متراً ووزنه لحوالي 180 طناً. يتغذى بشكل أساسي على كائنات الكريل المجهرية.",
            habitat: "جميع محيطات العالم المفتوحة",
            size: "24 - 30 متر",
            lifespan: "80 - 90 عاماً"
        },
        {
            id: "orca",
            category: "mammals",
            title: "حوت الأوركا (القاتل)",
            sciName: "Orcinus orca",
            image: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=800&q=80",
            status: "lc",
            statusText: "غير مهدد بشكل حرج",
            desc: "يعرف بالقاتل ولكنه ينتمي في الواقع لعائلة الدلافين. هو مفترس ذكي للغاية وصياد بارز يعمل ضمن مجموعات عائلية مترابطة تملك لغات تواصل وثقافات صيد فريدة تنتقل عبر الأجيال.",
            habitat: "المياه الباردة والقطبية والمفتوحة",
            size: "6 - 8 متر",
            lifespan: "50 - 90 عاماً"
        },
        {
            id: "great_white",
            category: "fish",
            title: "القرش الأبيض الكبير",
            sciName: "Carcharodon carcharias",
            image: "https://images.unsplash.com/photo-1560275669-46c5a88d6a4c?auto=format&fit=crop&w=800&q=80",
            status: "vu",
            statusText: "عرضة للتهديد",
            desc: "أحد أشهر الحيوانات المفترسة في المحيطات. يمتلك حاسة شم خارقة يمكنها رصد قطرة دم في ملايين اللترات من الماء، بالإضافة إلى قدرته على استشعار المجالات الكهربائية الضعيفة لفرائسه.",
            habitat: "المياه الساحلية المعتدلة والدافئة",
            size: "4.5 - 6 متر",
            lifespan: "70 عاماً"
        },
        {
            id: "giant_squid",
            category: "invertebrates",
            title: "الحبار العملاق",
            sciName: "Architeuthis dux",
            image: "https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?auto=format&fit=crop&w=800&q=80",
            status: "lc",
            statusText: "غير مهدد",
            desc: "مخلوق غامض يعيش في أعماق المحيط المظلمة، يمتلك أكبر عيون في المملكة الحيوانية لرصد أدنى بصيص من الضوء الحيوي. يعتبر العدو التقليدي لحيتان العنبر التي تغوص للأعماق لصيده.",
            habitat: "أعماق البحار والمحيطات المظلمة",
            size: "12 - 14 متر",
            lifespan: "5 - 7 سنوات"
        },
        {
            id: "dolphin",
            category: "mammals",
            title: "الدلفين ذو الأنف الزجاجي",
            sciName: "Tursiops truncatus",
            image: "https://images.unsplash.com/photo-1570481662006-a3a13746fe4e?auto=format&fit=crop&w=800&q=80",
            status: "lc",
            statusText: "غير مهدد",
            desc: "من أذكى الثدييات المائية، يتميز بروح الاستكشاف واللعب، وقدرته على التواصل الاجتماعي المعقد واستخدام الصدى الصوتي لتحديد الأجسام في المياه المظلمة أو العكرة.",
            habitat: "المياه الساحلية والمعتدلة والدافئة",
            size: "2.5 - 4 متر",
            lifespan: "40 - 50 عاماً"
        },
        {
            id: "sea_turtle",
            category: "reptiles",
            title: "السلحفاة البحرية الخضراء",
            sciName: "Chelonia mydas",
            image: "https://images.unsplash.com/photo-1559583985-c80d8ad9b29f?auto=format&fit=crop&w=800&q=80",
            status: "en",
            statusText: "مهدد بالانقراض",
            desc: "مهاجرة أسطورية تقطع آلاف الكيلومترات عبر المحيطات المفتوحة للتغذية، وتعود بدقة مذهلة لوضع بيضها في نفس الشاطئ الذي ولدت فيه مستعينة بالمجال المغناطيسي للأرض.",
            habitat: "المياه الساحلية المدارية والشعب المرجانية",
            size: "1 - 1.2 متر",
            lifespan: "80 عاماً"
        },
        {
            id: "manta_ray",
            category: "fish",
            title: "شيطان البحر (المانتا)",
            sciName: "Mobula alfredi",
            image: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&w=800&q=80",
            status: "vu",
            statusText: "عرضة للتهديد",
            desc: "سمكة غضروفية عملاقة مسالمة لا تمتلك شوكة سامة كباقي خفافيش البحر. تبدو كأنها تطير تحت الماء بزعانفها الصدرية الكبيرة. تتغذى بفلترة العوالق المجهرية والأسماك الصغيرة.",
            habitat: "المياه المدارية وشبه المدارية",
            size: "5 - 7 متر (عرض الزعانف)",
            lifespan: "40 عاماً"
        },
        {
            id: "humpback_whale",
            category: "mammals",
            title: "الحوت الأحدب",
            sciName: "Megaptera novaeangliae",
            image: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=800&q=80",
            status: "lc",
            statusText: "غير مهدد",
            desc: "يشتهر بأغانيه المعقدة والطويلة التي يصدرها الذكور وتستمر لساعات كوسيلة للتواصل. يمتاز بحركاته البهلوانية وقفزه الكامل خارج المياه وضرب ذيله الضخم على السطح.",
            habitat: "المحيطات المفتوحة والمناطق الساحلية",
            size: "13 - 16 متر",
            lifespan: "50 - 80 عاماً"
        },
        {
            id: "hammerhead",
            category: "fish",
            title: "قرش المطرقة العظيم",
            sciName: "Sphyrna mokarran",
            image: "https://images.unsplash.com/photo-1598977123418-45f04b61d49e?auto=format&fit=crop&w=800&q=80",
            status: "en",
            statusText: "مهدد بالانقراض",
            desc: "يتميز برأسه المسطح الفريد الذي يأخذ شكل المطرقة. يساعده هذا الشكل على توسيع مجال رؤيته بزاوية 360 درجة، ويوفر مساحة أكبر لمستشعراته الكهربائية التي ترصد الفرائس المختبئة في الرمل.",
            habitat: "المياه المدارية والساحلية الدافئة",
            size: "4 - 6 متر",
            lifespan: "20 - 30 عاماً"
        },
        {
            id: "jellyfish",
            category: "invertebrates",
            title: "قنديل البحر الذهبي",
            sciName: "Mastigias papua",
            image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
            status: "lc",
            statusText: "غير مهدد",
            desc: "مخلوق هلامي يتكون جسده من 95% من الماء ويخلو من الدماغ أو العظام أو القلب. يسبح في المحيطات منذ أكثر من 500 مليون سنة، ويستخدم خلاياه اللاسعة لشل حركة فرائسه الصغيرة.",
            habitat: "البحيرات المالحة ومياه المحيط الدافئة",
            size: "10 - 20 سم",
            lifespan: "6 - 12 شهراً"
        },
        {
            id: "octopus",
            category: "invertebrates",
            title: "الأخطبوط الشائع",
            sciName: "Octopus vulgaris",
            image: "https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?auto=format&fit=crop&w=800&q=80",
            status: "lc",
            statusText: "غير مهدد",
            desc: "أذكى الكائنات اللافقارية على الإطلاق. يمتلك ثلاثة قلوب وتسعة أدمغة (دماغ مركزي ودماغ لكل ذراع). يمتاز بقدرة إعجازية على التمويه وتغيير لون وملمس جلده ليطابق محيطه بدقة بالغة.",
            habitat: "الشعب المرجانية وقيعان المحيطات الصخرية",
            size: "60 - 90 سم",
            lifespan: "1 - 2 عاماً"
        },
        {
            id: "seahorse",
            category: "fish",
            title: "حصان البحر الشائع",
            sciName: "Hippocampus",
            image: "https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?auto=format&fit=crop&w=800&q=80",
            status: "vu",
            statusText: "عرضة للتهديد",
            desc: "سمكة فريدة تسبح عمودياً ببطء شديد وتتحرك باستخدام زعانفها الصغيرة. ينفرد هذا الكائن بظاهرة بيولوجية نادرة حيث يحمل الذكر البيض الملقح في جراب خاص ويرعاه حتى الولادة.",
            habitat: "أعشاب البحر والبحيرات الساحلية الدافئة",
            size: "1.5 - 35 سم",
            lifespan: "1 - 5 سنوات"
        },
        {
            id: "clownfish",
            category: "fish",
            title: "سمكة المهرج (نيمو)",
            sciName: "Amphiprion ocellaris",
            image: "https://images.unsplash.com/photo-1524704654690-b56c05c78a02?auto=format&fit=crop&w=800&q=80",
            status: "lc",
            statusText: "غير مهدد",
            desc: "سمكة صغيرة زاهية الألوان تعيش في علاقة تكافلية مع شقائق النعمان البحرية السامة؛ حيث تفرز السمكة طبقة مخاطية تحميها من لسعات الشقائق لتتخذها مسكناً آمناً مقابل تنظيفها وجذب الغذاء لها.",
            habitat: "الشعب المرجانية الدافئة بالمحيط الهندي والهادئ",
            size: "10 - 15 سم",
            lifespan: "6 - 10 سنوات"
        }
    ];

    const SHIPWRECKS = [
        {
            title: "سفينة تيتانيك (RMS Titanic)",
            meta: "المحيط الأطلسي | عمق: 3,800 متر",
            desc: "غرقت سفينة الركاب البريطانية الأسطورية في عام 1912 بعد اصطدامها بجبل جليدي في أول رحلة لها من ساوثهامبتون إلى نيويورك. تقع البقايا حالياً في قاع مظلم وضغط ساحق، واكتشفت في عام 1985.",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "البارجة الألمانية بسمارك (Bismarck)",
            meta: "شمال الأطلسي | عمق: 4,790 متر",
            desc: "واحدة من أضخم وأقوى البوارج الحربية في الحرب العالمية الثانية. غرقت في عام 1941 بعد معركة بحرية ضارية مع الأسطول الملكي البريطاني. عثر عليها المستكشف روبرت بالارد في عام 1989 بحالة جيدة جداً في قاع البحر.",
            image: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "سفينة بريتانيك (HMHS Britannic)",
            meta: "بحر إيجة | عمق: 120 متر",
            desc: "الأخت التوأم للسفينة تيتانيك. خدمت كالسفينة المستشفى في الحرب العالمية الأولى وغرقت في عام 1916 نتيجة اصطدامها بلغم بحري بالقرب من جزيرة كيا اليونانية. يعتبر حطامها من أفضل حطام السفن الكبيرة المحفوظة.",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "سفينة لوسيتانيا (RMS Lusitania)",
            meta: "سواحل أيرلندا | عمق: 93 متر",
            desc: "سفينة ركاب بريطانية شهيرة غرقت في عام 1915 بعد استهدافها بطوربيد من غواصة ألمانية U-boat، مما ساهم في دخول الولايات المتحدة الأمريكية غمار الحرب العالمية الأولى. يرقد الحطام على جانبه الأيمن.",
            image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "سفينة إندورانس (Endurance)",
            meta: "بحر ويدل - القطب الجنوبي | عمق: 3,008 متر",
            desc: "سفينة الاستكشاف الشهيرة للمستكشف السير إرنست شاكلتون التي حوصرت بالجليد وسحقت وغرقت عام 1915. تم العثور عليها في عام 2022 بأعجوبة وهي بحالة ممتازة وخالية من التلف بسبب برودة المياه وغياب الكائنات الآكلة للأخشاب.",
            image: "https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&w=800&q=80"
        }
    ];

    const VOLCANOES = [
        {
            title: "بركان ويست ماتا (West Mata)",
            meta: "جنوب غرب المحيط الهادئ | عمق: 1,200 متر تحت السطح",
            desc: "بركان نشط يقع بالقرب من جزر ساموا. تم تصوير ثورانه حياً لأول مرة في التاريخ في عام 2009 بواسطة غواصة روبوتية، حيث رصد العلماء تدفق الحمم البركانية المنصهرة الحمراء مباشرة في مياه المحيط المتجمدة.",
            image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "بركان كافاتشي (Kavachi Volcano)",
            meta: "جزر سليمان - الهادئ | عمق: 20 متر تحت السطح",
            desc: "يُعرف أيضاً بـ 'فوهة القرش' بعد رصد أسماك قرش رأس المطرقة والقرش الحريري تعيش وتتكاثر داخل فوهة البركان الحارة جداً والمليئة بالمعادن الحمضية السامة، مما يشكل لغزاً بيولوجياً مدهشاً للعلماء.",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "بركان مارسيلي (Marsili Volcano)",
            meta: "البحر المتوسط (إيطاليا) | عمق: 450 متر تحت السطح",
            desc: "أكبر بركان نشط تحت مائي في قارة أوروبا، يبلغ طوله 70 كم وعرضه 30 كم. يحذر الباحثون من أن انهيار جدران البركان البركانية قد يؤدي لتسونامي مدمر يهدد السواحل الإيطالية بالكامل.",
            image: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=800&q=80"
        },
        {
            title: "بركان أكسيال سيمونت (Axial Seamount)",
            meta: "شمال شرق المحيط الهادئ | عمق: 1,400 متر تحت السطح",
            desc: "جبل بركاني بحري يقع على طول تلال وسط المحيط الهادئ. يعتبر البركان الأكثر خضوعاً للمراقبة والدراسة التكنولوجية تحت الماء بفضل شبكة كابلات ألياف بصرية وأجهزة استشعار تسجل ثورانه ونبضه بدقة.",
            image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80"
        }
    ];

    const THREATS = [
        {
            icon: "🥤",
            title: "التلوث البلاستيكي",
            desc: "يلقى ما يزيد عن 8 ملايين طن من المخلفات البلاستيكية في المحيطات سنوياً. تتفتت هذه النفايات إلى جزيئات بلاستيكية دقيقة (Microplastics) تدخل السلسلة الغذائية وتتراكم في أجساد الكائنات الحية والأسماك التي يتناولها البشر.",
            severity: 95,
            severityText: "خطر حرج للغاية"
        },
        {
            icon: "🌡️",
            title: "تغير المناخ والاحتباس",
            desc: "تمتص المحيطات أكثر من 90% من الحرارة الزائدة الناتجة عن الاحتباس الحراري. يؤدي ذلك إلى ارتفاع درجات حرارة المياه، وذوبان الجليد القطبي، وتغير التيارات البحرية، وارتفاع حموضة المياه مما يدمر أصداف الكائنات القشرية.",
            severity: 90,
            severityText: "خطر مرتفع جداً"
        },
        {
            icon: "🎣",
            title: "الصيد الجائر والمدمر",
            desc: "تتعرض أكثر من 33% من مصايد الأسماك في العالم للاستنزاف بمعدلات تفوق قدرتها الطبيعية على التكاثر. يتسبب الصيد الصناعي العشوائي باستخدام الشباك الجرافة الكبيرة في تدمير قاع البحر والشعب المرجانية وصيد كائنات غير مستهدفة كالسلاحف والدلافين.",
            severity: 85,
            severityText: "خطر شديد"
        },
        {
            icon: "🪸",
            title: "ابيضاض الشعب المرجانية",
            desc: "يؤدي ارتفاع حرارة المياه الطفيف إلى طرد الطحالب التكافلية الملونة التي تعيش داخل المرجان وتوفر له الغذاء، مما يجعل المرجان أبيضاً وهشاً ومعرضاً للموت السريع، وهو ما يهدد بانهيار بيئة كاملة تعتمد عليها 25% من الكائنات البحرية.",
            severity: 80,
            severityText: "خطر حاد"
        },
        {
            icon: "🛢️",
            title: "التسرب النفطي والتلوث الصناعي",
            desc: "تتسبب حوادث ناقلات النفط البحرية، وعمليات التنقيب في الجرف القاري، وتصريف مياه الصرف الصناعي السامة في تغليف ريش الطيور وفراء الثدييات بالزيت السام، ومنع وصول الأكسجين والضوء للطبقات العليا، وتسميم البيئات الساحلية لعقود.",
            severity: 75,
            severityText: "خطر جسيم"
        }
    ];

    const GALLERY = [
        { type: "creatures", title: "مجموعة دلافين تسبح في المياه المفتوحة", url: "https://images.unsplash.com/photo-1570481662006-a3a13746fe4e?auto=format&fit=crop&w=800&q=80" },
        { type: "reefs", title: "تنوع مذهل للشعب المرجانية والأسماك المدارية", url: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=800&q=80" },
        { type: "deepsea", title: "سمكة قرش من الأعماق المظلمة تسبح وحيدة", url: "https://images.unsplash.com/photo-1560275669-46c5a88d6a4c?auto=format&fit=crop&w=800&q=80" },
        { type: "landscapes", title: "غروب شمس ساحر فوق مياه المحيط الهادئ", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" },
        { type: "creatures", title: "سلحفاة بحرية مهاجرة تسبح فوق المرجان", url: "https://images.unsplash.com/photo-1559583985-c80d8ad9b29f?auto=format&fit=crop&w=800&q=80" },
        { type: "reefs", title: "مرجان ناعم ملون في أعماق المياه الدافئة", url: "https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?auto=format&fit=crop&w=800&q=80" },
        { type: "deepsea", title: "شيطان البحر المانتا يبدو كأنه يحلق في الماء", url: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&w=800&q=80" },
        { type: "landscapes", title: "أمواج محيطية هائلة متلاطمة تحت سماء غائمة", url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=800&q=80" }
    ];

    // ==========================================
    // 🔍 SEARCH SYSTEM LOGIC
    // ==========================================

    const searchInput = document.getElementById('global-search');
    const searchBtn = document.getElementById('search-btn');
    const closeResultsBtn = document.getElementById('close-results');
    const resultsContainer = document.getElementById('search-results-container');
    const resultsGrid = document.getElementById('search-results-grid');
    const resultsCountEl = document.getElementById('results-count');

    function executeSearch(query) {
        if (!query || query.trim() === '') {
            resultsContainer.classList.add('hidden');
            return;
        }

        query = query.toLowerCase().trim();
        const matches = [];

        // Search in Oceans
        Object.entries(OCEANS_DB).forEach(([key, ocean]) => {
            if (ocean.title.toLowerCase().includes(query) || 
                ocean.description.toLowerCase().includes(query) ||
                ocean.life.toLowerCase().includes(query)) {
                matches.push({
                    type: "محيط عالمي",
                    title: ocean.title,
                    desc: ocean.description.substring(0, 150) + "...",
                    link: "#oceans"
                });
            }
        });

        // Search in Map Coordinates / Trenches
        Object.entries(MAP_POINTS).forEach(([key, pt]) => {
            if (pt.title.toLowerCase().includes(query) || 
                pt.desc.toLowerCase().includes(query) ||
                pt.tag.toLowerCase().includes(query)) {
                matches.push({
                    type: pt.tag,
                    title: pt.title,
                    desc: pt.desc.substring(0, 150) + "...",
                    link: "#map-section"
                });
            }
        });

        // Search in Marine Species
        MARINE_SPECIES.forEach(sp => {
            if (sp.title.toLowerCase().includes(query) || 
                sp.sciName.toLowerCase().includes(query) ||
                sp.desc.toLowerCase().includes(query)) {
                matches.push({
                    type: "كائن بحري",
                    title: `${sp.title} (${sp.sciName})`,
                    desc: sp.desc.substring(0, 150) + "...",
                    link: "#species"
                });
            }
        });

        // Search in Shipwrecks
        SHIPWRECKS.forEach(wr => {
            if (wr.title.toLowerCase().includes(query) || 
                wr.desc.toLowerCase().includes(query)) {
                matches.push({
                    type: "حطام تاريخي",
                    title: wr.title,
                    desc: wr.desc.substring(0, 150) + "...",
                    link: "#wrecks-volcanoes"
                });
            }
        });

        // Display results
        resultsGrid.innerHTML = '';
        if (matches.length > 0) {
            resultsCountEl.textContent = matches.length;
            matches.forEach(item => {
                const card = document.createElement('div');
                card.className = 'search-card';
                card.innerHTML = `
                    <span class="search-card-type">${item.type}</span>
                    <h4>${item.title}</h4>
                    <p>${item.desc}</p>
                `;
                card.addEventListener('click', () => {
                    resultsContainer.classList.add('hidden');
                    window.location.href = item.link;
                });
                resultsGrid.appendChild(card);
            });
        } else {
            resultsCountEl.textContent = "0";
            resultsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-muted);">عذراً، لم نجد نتائج تطابق بحثك. حاول استخدام كلمات أخرى مثل (حوت، ماريانا، تيتانيك، مرجان)...</p>`;
        }

        resultsContainer.classList.remove('hidden');
        resultsContainer.scrollIntoView({ behavior: 'smooth' });
    }

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => executeSearch(searchInput.value));
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') executeSearch(searchInput.value);
        });
    }

    if (closeResultsBtn) {
        closeResultsBtn.addEventListener('click', () => {
            resultsContainer.classList.add('hidden');
            if (searchInput) searchInput.value = '';
        });
    }

    // Search tags click
    document.querySelectorAll('.tag-item').forEach(tag => {
        tag.addEventListener('click', () => {
            const query = tag.getAttribute('data-query');
            if (searchInput) searchInput.value = query;
            executeSearch(query);
        });
    });


    // ==========================================
    // 📍 INTERACTIVE WORLD MAP INTERACTION
    // ==========================================

    const mapMarkers = document.querySelectorAll('.map-marker');
    const panelPlaceholder = document.getElementById('panel-placeholder');
    const panelContent = document.getElementById('panel-content');
    const panelClose = document.getElementById('panel-close');

    const panelTag = document.getElementById('panel-tag');
    const panelTitle = document.getElementById('panel-title');
    const panelDepth = document.getElementById('panel-depth');
    const panelCoords = document.getElementById('panel-coords');
    const panelDesc = document.getElementById('panel-desc');
    const panelStory = document.getElementById('panel-story');

    mapMarkers.forEach(marker => {
        marker.addEventListener('click', () => {
            const id = marker.getAttribute('data-id');
            const data = MAP_POINTS[id];

            if (data) {
                // Fill panel
                panelTag.textContent = data.tag;
                panelTitle.textContent = data.title;
                panelDepth.textContent = data.depth;
                panelCoords.textContent = data.coords;
                panelDesc.textContent = data.desc;
                panelStory.textContent = data.story;

                // Adjust color tag
                panelTag.className = 'panel-tag';
                if (marker.classList.contains('trench')) panelTag.classList.add('trench');
                if (marker.classList.contains('reef')) panelTag.classList.add('reef');
                if (marker.classList.contains('wreck')) panelTag.classList.add('wreck');
                if (marker.classList.contains('volcano')) panelTag.classList.add('volcano');

                // Switch UI
                panelPlaceholder.classList.add('hidden');
                panelContent.classList.remove('hidden');

                // Slide out panel visual feedback on mobile
                if (window.innerWidth <= 1024) {
                    panelContent.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    if (panelClose) {
        panelClose.addEventListener('click', () => {
            panelContent.classList.add('hidden');
            panelPlaceholder.classList.remove('hidden');
        });
    }


    // ==========================================
    // 🌎 OCEANS DATABASE TAB SELECTOR
    // ==========================================

    const oceanTabBtns = document.querySelectorAll('.ocean-tab-btn');
    const oceanTitle = document.getElementById('ocean-title');
    const oceanDescription = document.getElementById('ocean-description');
    const oceanNarrative = document.getElementById('ocean-narrative');
    const oceanArea = document.getElementById('ocean-area');
    const oceanAvgDepth = document.getElementById('ocean-avg-depth');
    const oceanMaxDepth = document.getElementById('ocean-max-depth');
    const oceanCurrents = document.getElementById('ocean-currents');
    const oceanLife = document.getElementById('ocean-life');

    oceanTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            oceanTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const id = btn.getAttribute('data-ocean');
            const data = OCEANS_DB[id];

            if (data) {
                // Add fade out/in effect
                const dashboard = document.getElementById('ocean-dashboard');
                dashboard.style.opacity = '0.3';
                dashboard.style.transition = 'opacity 0.2s ease';

                setTimeout(() => {
                    oceanTitle.textContent = data.title;
                    oceanDescription.textContent = data.description;
                    oceanNarrative.textContent = data.narrative;
                    oceanArea.textContent = data.area;
                    oceanAvgDepth.textContent = data.avgDepth;
                    oceanMaxDepth.textContent = data.maxDepth;
                    oceanCurrents.textContent = data.currents;
                    oceanLife.textContent = data.life;
                    
                    // Update the badge
                    const badge = dashboard.querySelector('.ocean-badge');
                    if (badge) badge.textContent = data.badge;

                    dashboard.style.opacity = '1';
                }, 200);
            }
        });
    });


    // ==========================================
    // 🐠 DEPTH ZONES EXPLORER
    // ==========================================

    const depthTriggers = document.querySelectorAll('.depth-layer-trigger');
    const rulerIndicator = document.getElementById('ruler-indicator');
    const zoneRange = document.getElementById('zone-range');
    const zoneName = document.getElementById('zone-name');
    const zoneLight = document.getElementById('zone-light');
    const zoneTemp = document.getElementById('zone-temp');
    const zonePressure = document.getElementById('zone-pressure');
    const zoneDesc = document.getElementById('zone-desc');
    const zoneFauna = document.getElementById('zone-fauna');
    const depthCard = document.getElementById('depth-details-card');

    depthTriggers.forEach((trigger, index) => {
        trigger.addEventListener('click', () => {
            depthTriggers.forEach(t => t.classList.remove('active'));
            trigger.classList.add('active');

            const zoneKey = trigger.getAttribute('data-zone');
            const data = DEPTH_ZONES[zoneKey];

            if (data) {
                // Calculate indicator top position
                if (rulerIndicator) {
                    if (window.innerWidth > 1024) {
                        const parentHeight = trigger.parentNode.clientHeight;
                        const triggerHeight = trigger.clientHeight;
                        const triggerTop = trigger.offsetTop;
                        rulerIndicator.style.top = `${triggerTop + (triggerHeight/2) - 30}px`;
                    }
                }

                // Fade card content
                if (depthCard) {
                    depthCard.style.opacity = '0.3';
                    depthCard.style.transition = 'opacity 0.3s ease';

                    setTimeout(() => {
                        zoneRange.textContent = data.range;
                        zoneName.textContent = data.name;
                        zoneLight.textContent = data.light;
                        zoneTemp.textContent = data.temp;
                        zonePressure.textContent = data.pressure;
                        zoneDesc.textContent = data.desc;
                        zoneFauna.textContent = data.fauna;

                        depthCard.style.opacity = '1';
                    }, 250);
                }
            }
        });
    });


    // ==========================================
    // 🐋 MARINE LIFE CARDS INJECTOR
    // ==========================================

    const speciesGrid = document.getElementById('species-grid');
    const speciesFilters = document.querySelectorAll('.filter-btn');

    function renderSpecies(filter = 'all') {
        if (!speciesGrid) return;
        speciesGrid.innerHTML = '';

        const filteredList = filter === 'all' 
            ? MARINE_SPECIES 
            : MARINE_SPECIES.filter(sp => sp.category === filter);

        filteredList.forEach(sp => {
            const card = document.createElement('div');
            card.className = `species-card` ;
            card.setAttribute('data-category', sp.category);
            
            card.innerHTML = `
                <div class="species-img-wrapper">
                    <img class="species-img" src="${sp.image}" alt="${sp.title}" loading="lazy">
                    <span class="species-status-tag ${sp.status}">${sp.statusText}</span>
                </div>
                <div class="species-card-content">
                    <span class="species-sci-name">${sp.sciName}</span>
                    <h3>${sp.title}</h3>
                    <p class="species-desc">${sp.desc}</p>
                    <div class="species-meta-grid">
                        <div class="species-meta-item">📍 البيئة: <strong>${sp.habitat}</strong></div>
                        <div class="species-meta-item">📐 الحجم: <strong>${sp.size}</strong></div>
                        <div class="species-meta-item">⏳ العمر: <strong>${sp.lifespan}</strong></div>
                        <div class="species-meta-item">🏷️ الفئة: <strong>${translateCategory(sp.category)}</strong></div>
                    </div>
                </div>
            `;
            speciesGrid.appendChild(card);
        });
    }

    function translateCategory(cat) {
        switch (cat) {
            case 'mammals': return 'ثدييات بحرية';
            case 'fish': return 'أسماك وقروش';
            case 'invertebrates': return 'لافقاريات';
            case 'reptiles': return 'زواحف بحرية';
            default: return 'غير ذلك';
        }
    }

    speciesFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            speciesFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderSpecies(btn.getAttribute('data-filter'));
        });
    });

    renderSpecies(); // Initial render


    // ==========================================
    // 🚢 SHIPWRECKS VS VOLCANOES TAB PANE
    // ==========================================

    const btnWrecks = document.getElementById('btn-wrecks');
    const btnVolcanoes = document.getElementById('btn-volcanoes');
    const paneWrecks = document.getElementById('pane-wrecks');
    const paneVolcanoes = document.getElementById('pane-volcanoes');
    const wrecksGrid = document.getElementById('wrecks-grid');
    const volcanoesGrid = document.getElementById('volcanoes-grid');

    function renderWrecksAndVolcanoes() {
        if (wrecksGrid) {
            wrecksGrid.innerHTML = '';
            SHIPWRECKS.forEach(wr => {
                const card = document.createElement('div');
                card.className = 'wv-card';
                card.innerHTML = `
                    <div class="species-img-wrapper">
                        <img class="species-img" src="${wr.image}" alt="${wr.title}" loading="lazy">
                    </div>
                    <div class="wv-card-content">
                        <h3>${wr.title}</h3>
                        <div class="wv-card-meta">${wr.meta}</div>
                        <p class="wv-card-desc">${wr.desc}</p>
                    </div>
                `;
                wrecksGrid.appendChild(card);
            });
        }

        if (volcanoesGrid) {
            volcanoesGrid.innerHTML = '';
            VOLCANOES.forEach(vl => {
                const card = document.createElement('div');
                card.className = 'wv-card';
                card.innerHTML = `
                    <div class="species-img-wrapper">
                        <img class="species-img" src="${vl.image}" alt="${vl.title}" loading="lazy">
                    </div>
                    <div class="wv-card-content">
                        <h3>${vl.title}</h3>
                        <div class="wv-card-meta">${vl.meta}</div>
                        <p class="wv-card-desc">${vl.desc}</p>
                    </div>
                `;
                volcanoesGrid.appendChild(card);
            });
        }
    }

    if (btnWrecks && btnVolcanoes) {
        btnWrecks.addEventListener('click', () => {
            btnWrecks.classList.add('active');
            btnVolcanoes.classList.remove('active');
            paneWrecks.classList.add('active');
            paneVolcanoes.classList.remove('active');
        });

        btnVolcanoes.addEventListener('click', () => {
            btnVolcanoes.classList.add('active');
            btnWrecks.classList.remove('active');
            paneVolcanoes.classList.add('active');
            paneWrecks.classList.remove('active');
        });
    }

    renderWrecksAndVolcanoes();


    // ==========================================
    // 📊 DATA VISUALIZATION (DYNAMIC CHART RENDERER)
    // ==========================================

    function createSVGElement(tag) {
        return document.createElementNS("http://www.w3.org/2000/svg", tag);
    }

    // Chart 1: Ocean Depths Comparison Bar Chart
    function renderDepthChart() {
        const wrapper = document.getElementById('depth-chart');
        if (!wrapper) return;
        wrapper.innerHTML = '';

        const width = 340;
        const height = 220;
        const svg = createSVGElement('svg');
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

        const data = [
            { name: "الهادئ", max: 10994, avg: 4280 },
            { name: "الأطلسي", max: 8376, avg: 3646 },
            { name: "الهندي", max: 7290, avg: 3741 },
            { name: "الجنوبي", max: 7434, avg: 3270 },
            { name: "المتجمد", max: 5450, avg: 1205 }
        ];

        // Draw grid lines
        for (let i = 1; i <= 4; i++) {
            const y = 30 + (i * 35);
            const line = createSVGElement('line');
            line.className = 'chart-grid-line';
            line.setAttribute('x1', '40');
            line.setAttribute('y1', y.toString());
            line.setAttribute('x2', '320');
            line.setAttribute('y2', y.toString());
            svg.appendChild(line);
        }

        const barWidth = 24;
        const spacing = 52;
        const chartHeight = 150;
        const maxVal = 12000;

        data.forEach((item, index) => {
            const x = 50 + (index * spacing);
            
            // Maximum Depth Bar (Cyan glow)
            const maxBarHeight = (item.max / maxVal) * chartHeight;
            const maxBarY = 180 - maxBarHeight;
            const maxBar = createSVGElement('rect');
            maxBar.className = 'chart-bar';
            maxBar.setAttribute('x', x.toString());
            maxBar.setAttribute('y', maxBarY.toString());
            maxBar.setAttribute('width', barWidth.toString());
            maxBar.setAttribute('height', maxBarHeight.toString());
            maxBar.setAttribute('rx', '3');
            
            // Tooltip like description title
            const title = createSVGElement('title');
            title.textContent = `المحيط ${item.name}\nالعمق الأقصى: ${item.max} م\nالعمق المتوسط: ${item.avg} م`;
            maxBar.appendChild(title);
            svg.appendChild(maxBar);

            // Average Depth indicator (Overlay white semi-transparent bar)
            const avgBarHeight = (item.avg / maxVal) * chartHeight;
            const avgBarY = 180 - avgBarHeight;
            const avgBar = createSVGElement('rect');
            avgBar.className = 'chart-bar-alt';
            avgBar.setAttribute('x', (x + 4).toString());
            avgBar.setAttribute('y', avgBarY.toString());
            avgBar.setAttribute('width', (barWidth - 8).toString());
            avgBar.setAttribute('height', avgBarHeight.toString());
            avgBar.setAttribute('rx', '2');
            svg.appendChild(avgBar);

            // Label text
            const text = createSVGElement('text');
            text.className = 'chart-text';
            text.setAttribute('x', (x + barWidth / 2).toString());
            text.setAttribute('y', '198');
            text.setAttribute('text-anchor', 'middle');
            text.textContent = item.name;
            svg.appendChild(text);

            // Print Max depth above bar
            const depthText = createSVGElement('text');
            depthText.className = 'chart-text';
            depthText.setAttribute('x', (x + barWidth / 2).toString());
            depthText.setAttribute('y', (maxBarY - 6).toString());
            depthText.setAttribute('text-anchor', 'middle');
            depthText.style.fontSize = '8px';
            depthText.style.fill = '#ffffff';
            depthText.textContent = `${Math.round(item.max/100)/10}k`;
            svg.appendChild(depthText);
        });

        // Axes
        const axisY = createSVGElement('line');
        axisY.className = 'chart-axis';
        axisY.setAttribute('x1', '40');
        axisY.setAttribute('y1', '20');
        axisY.setAttribute('x2', '40');
        axisY.setAttribute('y2', '180');
        svg.appendChild(axisY);

        const axisX = createSVGElement('line');
        axisX.className = 'chart-axis';
        axisX.setAttribute('x1', '40');
        axisX.setAttribute('y1', '180');
        axisX.setAttribute('x2', '330');
        axisX.setAttribute('y2', '180');
        svg.appendChild(axisX);

        // Y-axis labels
        const labels = ["0", "3k", "6k", "9k", "12k"];
        labels.forEach((lbl, idx) => {
            const y = 180 - (idx * 37.5);
            const text = createSVGElement('text');
            text.className = 'chart-text';
            text.setAttribute('x', '32');
            text.setAttribute('y', (y + 3).toString());
            text.setAttribute('text-anchor', 'end');
            text.textContent = lbl;
            svg.appendChild(text);
        });

        wrapper.appendChild(svg);
    }

    // Chart 2: Biodiversity Distribution Line Chart
    function renderBiodiversityChart() {
        const wrapper = document.getElementById('biodiversity-chart');
        if (!wrapper) return;
        wrapper.innerHTML = '';

        const width = 340;
        const height = 220;
        const svg = createSVGElement('svg');
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

        const zones = ["المضاءة", "الشفق", "الليل", "السحيقة", "الأعماق"];
        const points = [
            { x: 50, y: 40 },   // Sunlight: High biodiversity
            { x: 110, y: 100 }, // Twilight: Moderate
            { x: 170, y: 140 }, // Midnight: Low
            { x: 230, y: 165 }, // Abyssal: Very low
            { x: 290, y: 175 }  // Hadal: Microscopic/Extreme
        ];

        // Grid lines
        for (let i = 1; i <= 4; i++) {
            const y = 30 + (i * 35);
            const line = createSVGElement('line');
            line.className = 'chart-grid-line';
            line.setAttribute('x1', '40');
            line.setAttribute('y1', y.toString());
            line.setAttribute('x2', '320');
            line.setAttribute('y2', y.toString());
            svg.appendChild(line);
        }

        // Draw area path (gradient fill)
        let areaD = `M ${points[0].x} 180`;
        points.forEach(p => {
            areaD += ` L ${p.x} ${p.y}`;
        });
        areaD += ` L ${points[points.length - 1].x} 180 Z`;

        const area = createSVGElement('path');
        area.setAttribute('d', areaD);
        area.setAttribute('fill', 'rgba(6, 182, 212, 0.08)');
        svg.appendChild(area);

        // Draw Line
        let lineD = `M ${points[0].x} ${points[0].y}`;
        for (let i = 1; i < points.length; i++) {
            lineD += ` L ${points[i].x} ${points[i].y}`;
        }

        const line = createSVGElement('path');
        line.className = 'chart-line';
        line.setAttribute('d', lineD);
        svg.appendChild(line);

        // Draw nodes
        points.forEach((p, idx) => {
            const circle = createSVGElement('circle');
            circle.setAttribute('cx', p.x.toString());
            circle.setAttribute('cy', p.y.toString());
            circle.setAttribute('r', '5');
            circle.setAttribute('fill', '#ffffff');
            circle.setAttribute('stroke', 'var(--primary)');
            circle.setAttribute('stroke-width', '2');
            
            const title = createSVGElement('title');
            title.textContent = `نسبة الكائنات الحية: ${100 - Math.round((p.y - 30)/150 * 100)}%`;
            circle.appendChild(title);
            svg.appendChild(circle);

            // Labels
            const text = createSVGElement('text');
            text.className = 'chart-text';
            text.setAttribute('x', p.x.toString());
            text.setAttribute('y', '198');
            text.setAttribute('text-anchor', 'middle');
            text.textContent = zones[idx];
            svg.appendChild(text);
        });

        // Axes
        const axisY = createSVGElement('line');
        axisY.className = 'chart-axis';
        axisY.setAttribute('x1', '40');
        axisY.setAttribute('y1', '20');
        axisY.setAttribute('x2', '40');
        axisY.setAttribute('y2', '180');
        svg.appendChild(axisY);

        const axisX = createSVGElement('line');
        axisX.className = 'chart-axis';
        axisX.setAttribute('x1', '40');
        axisX.setAttribute('y1', '180');
        axisX.setAttribute('x2', '320');
        axisX.setAttribute('y2', '180');
        svg.appendChild(axisX);

        // Axis Y Label values
        const labels = ["0%", "25%", "50%", "75%", "100%"];
        labels.forEach((lbl, idx) => {
            const y = 180 - (idx * 37.5);
            const text = createSVGElement('text');
            text.className = 'chart-text';
            text.setAttribute('x', '32');
            text.setAttribute('y', (y + 3).toString());
            text.setAttribute('text-anchor', 'end');
            text.textContent = lbl;
            svg.appendChild(text);
        });

        wrapper.appendChild(svg);
    }

    // Chart 3: Threatened Species Horizontal Bar Chart
    function renderThreatChart() {
        const wrapper = document.getElementById('threat-chart');
        if (!wrapper) return;
        wrapper.innerHTML = '';

        const width = 340;
        const height = 220;
        const svg = createSVGElement('svg');
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

        const data = [
            { name: "الشعاب المرجانية", val: 33, color: "var(--accent-red)" },
            { name: "الثدييات البحرية", val: 25, color: "var(--accent-orange)" },
            { name: "القرش والراي", val: 31, color: "var(--accent-red)" },
            { name: "الزواحف البحرية", val: 18, color: "var(--primary)" },
            { name: "الأسماك العظمية", val: 8, color: "var(--accent-green)" }
        ];

        const chartWidth = 200;
        const barHeight = 16;
        const spacing = 32;

        data.forEach((item, index) => {
            const y = 30 + (index * spacing);
            
            // Name label
            const text = createSVGElement('text');
            text.className = 'chart-text';
            text.setAttribute('x', '100');
            text.setAttribute('y', (y + 12).toString());
            text.setAttribute('text-anchor', 'end');
            text.style.fontWeight = '600';
            text.textContent = item.name;
            svg.appendChild(text);

            // Bar Background
            const bgBar = createSVGElement('rect');
            bgBar.setAttribute('x', '110');
            bgBar.setAttribute('y', y.toString());
            bgBar.setAttribute('width', chartWidth.toString());
            bgBar.setAttribute('height', barHeight.toString());
            bgBar.setAttribute('rx', '3');
            bgBar.setAttribute('fill', 'rgba(255, 255, 255, 0.05)');
            svg.appendChild(bgBar);

            // Bar Foreground
            const fgWidth = (item.val / 100) * chartWidth;
            const fgBar = createSVGElement('rect');
            fgBar.setAttribute('x', '110');
            fgBar.setAttribute('y', y.toString());
            fgBar.setAttribute('width', fgWidth.toString());
            fgBar.setAttribute('height', barHeight.toString());
            fgBar.setAttribute('rx', '3');
            fgBar.setAttribute('fill', item.color);
            
            const anim = createSVGElement('animate');
            anim.setAttribute('attributeName', 'width');
            anim.setAttribute('from', '0');
            anim.setAttribute('to', fgWidth.toString());
            anim.setAttribute('dur', '1.2s');
            anim.setAttribute('fill', 'freeze');
            fgBar.appendChild(anim);

            svg.appendChild(fgBar);

            // Value text
            const valText = createSVGElement('text');
            valText.className = 'chart-text';
            valText.setAttribute('x', (115 + fgWidth).toString());
            valText.setAttribute('y', (y + 12).toString());
            valText.style.fill = '#ffffff';
            valText.style.fontWeight = 'bold';
            valText.textContent = `${item.val}%`;
            svg.appendChild(valText);
        });

        // Legend at bottom
        const legendX = 110;
        const legendY = 190;
        const colors = ["#ef4444", "#f97316", "#06b6d4", "#22c55e"];
        const texts = ["حرج", "متوسط", "منخفض", "آمن"];

        colors.forEach((c, idx) => {
            const lx = legendX + (idx * 50);
            
            const dot = createSVGElement('circle');
            dot.setAttribute('cx', lx.toString());
            dot.setAttribute('cy', legendY.toString());
            dot.setAttribute('r', '4');
            dot.setAttribute('fill', c);
            svg.appendChild(dot);

            const label = createSVGElement('text');
            label.className = 'chart-text';
            label.setAttribute('x', (lx + 8).toString());
            label.setAttribute('y', (legendY + 3).toString());
            label.textContent = texts[idx];
            svg.appendChild(label);
        });

        wrapper.appendChild(svg);
    }

    // Trigger charts rendering
    renderDepthChart();
    renderBiodiversityChart();
    renderThreatChart();


    // ==========================================
    // 📈 ANIMATED STATISTICS COUNTERS
    // ==========================================

    const statsSection = document.getElementById('stats-dashboard');
    const counterElements = document.querySelectorAll('.stat-number');

    function animateCounters() {
        counterElements.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const isFloat = target % 1 !== 0;
            const duration = 2000; // 2 seconds
            const stepTime = 30;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;
            let step = 0;

            const timer = setInterval(() => {
                current += increment;
                step++;
                
                if (step >= steps) {
                    counter.textContent = isFloat ? target.toFixed(1) : Math.round(target).toLocaleString('ar-EG');
                    clearInterval(timer);
                } else {
                    counter.textContent = isFloat ? current.toFixed(1) : Math.round(current).toLocaleString('ar-EG');
                }
            }, stepTime);
        });
    }

    // Trigger counters animation only when scroll section is visible
    if (statsSection && counterElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(statsSection);
    }


    // ==========================================
    // ⚠️ ENVIRONMENTAL THREATS INJECTOR
    // ==========================================

    const threatsGrid = document.getElementById('threats-grid');
    
    function renderThreats() {
        if (!threatsGrid) return;
        threatsGrid.innerHTML = '';

        THREATS.forEach((th, index) => {
            const card = document.createElement('div');
            card.className = 'threat-card';
            card.innerHTML = `
                <div class="threat-icon">${th.icon}</div>
                <h3>${th.title}</h3>
                <p>${th.desc}</p>
                <div class="threat-severity-wrapper">
                    <div class="severity-label">
                        <span>مستوى الخطورة:</span>
                        <span style="color: ${getSeverityColor(th.severity)}">${th.severityText}</span>
                    </div>
                    <div class="severity-bar-bg">
                        <div class="severity-bar-fg" style="width: 0%; background-color: ${getSeverityColor(th.severity)}"></div>
                    </div>
                </div>
            `;
            threatsGrid.appendChild(card);

            // Animate progress bar in after rendering
            setTimeout(() => {
                const bar = card.querySelector('.severity-bar-fg');
                if (bar) bar.style.width = `${th.severity}%`;
            }, 100 + (index * 150));
        });
    }

    function getSeverityColor(val) {
        if (val >= 90) return 'var(--accent-red)';
        if (val >= 80) return 'var(--accent-orange)';
        return 'var(--primary)';
    }

    renderThreats();


    // ==========================================
    // 📸 PREMIUM DOCUMENTARY GALLERY
    // ==========================================

    const galleryGrid = document.getElementById('gallery-grid');
    const galleryFilters = document.querySelectorAll('.g-filter-btn');

    function renderGallery(filter = 'all') {
        if (!galleryGrid) return;
        galleryGrid.innerHTML = '';

        const filtered = filter === 'all' 
            ? GALLERY 
            : GALLERY.filter(img => img.type === filter);

        filtered.forEach((img, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            item.setAttribute('data-type', img.type);
            item.setAttribute('data-index', index);
            item.innerHTML = `
                <img src="${img.url}" alt="${img.title}" loading="lazy">
                <div class="gallery-overlay">
                    <div class="gallery-info">
                        <h4>${img.title}</h4>
                        <p>${translateGalleryType(img.type)}</p>
                    </div>
                </div>
            `;
            item.addEventListener('click', () => openLightbox(filtered, index));
            galleryGrid.appendChild(item);
        });
    }

    function translateGalleryType(type) {
        switch (type) {
            case 'creatures': return 'كائن بحري';
            case 'reefs': return 'شعاب ومرجان';
            case 'deepsea': return 'أعماق البحار';
            case 'landscapes': return 'منظر طبيعي';
            default: return 'صورة توثيقية';
        }
    }

    galleryFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            galleryFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderGallery(btn.getAttribute('data-gfilter'));
        });
    });

    renderGallery(); // Initial render


    // ==========================================
    // 🖼️ LIGHTBOX MODAL SYSTEM
    // ==========================================

    const lightbox = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    let currentGalleryList = [];
    let currentIdx = 0;

    function openLightbox(list, index) {
        if (!lightbox) return;
        currentGalleryList = list;
        currentIdx = index;

        updateLightboxContent();
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    }

    function updateLightboxContent() {
        const item = currentGalleryList[currentIdx];
        if (item && lightboxImg && lightboxCaption) {
            lightboxImg.style.opacity = '0';
            setTimeout(() => {
                lightboxImg.src = item.url;
                lightboxImg.alt = item.title;
                lightboxCaption.textContent = item.title;
                lightboxImg.style.opacity = '1';
            }, 150);
        }
    }

    function navigateLightbox(direction) {
        currentIdx += direction;
        // Circular loop
        if (currentIdx < 0) currentIdx = currentGalleryList.length - 1;
        if (currentIdx >= currentGalleryList.length) currentIdx = 0;
        
        updateLightboxContent();
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => navigateLightbox(1));
    }

    // Close lightbox on click outside the image
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    function closeLightbox() {
        if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') navigateLightbox(1);
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
    });


    // ==========================================
    // ⚙️ INTERFACE ENHANCEMENT & STICKY HEADER
    // ==========================================

    const header = document.querySelector('.main-header');
    const navLinks = document.querySelectorAll('.main-nav a');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky Header scroll styling
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll progress bar indicator
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / docHeight) * 100;
        const progressBar = document.getElementById('scroll-progress-bar');
        if (progressBar) progressBar.style.width = `${scrolled}%`;

        // Highlight active nav item based on scroll position
        let currentSectionId = 'hero';
        sections.forEach(sec => {
            const secTop = sec.offsetTop - 120;
            if (window.scrollY >= secTop) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });


    // ==========================================
    // 📱 RESPONSIVE NAVIGATION MENU TOGGLE
    // ==========================================

    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close menu when clicking link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }


    // ==========================================
    // 🌌 HERO CANVAS PARTICLES SIMULATION
    // ==========================================

    const particleContainer = document.getElementById('hero-particles');

    function createHeroParticles() {
        if (!particleContainer) return;
        
        // Dynamic Canvas background for realistic rising bubbles
        const canvas = document.createElement('canvas');
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        particleContainer.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        let width = canvas.width = particleContainer.clientWidth;
        let height = canvas.height = particleContainer.clientHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = particleContainer.clientWidth;
            height = canvas.height = particleContainer.clientHeight;
        });

        const bubbles = [];
        const bubbleCount = 45;

        for (let i = 0; i < bubbleCount; i++) {
            bubbles.push({
                x: Math.random() * width,
                y: height + Math.random() * 100,
                r: Math.random() * 3.5 + 0.5,
                speed: Math.random() * 0.8 + 0.2,
                opacity: Math.random() * 0.4 + 0.1,
                drift: Math.random() * 0.4 - 0.2
            });
        }

        function drawBubbles() {
            ctx.clearRect(0, 0, width, height);
            
            // Draw underwater light rays effect in background
            const gradient = ctx.createLinearGradient(width/2, 0, width/2, height);
            gradient.addColorStop(0, 'rgba(6, 182, 212, 0.04)');
            gradient.addColorStop(0.5, 'rgba(6, 182, 212, 0.01)');
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);

            bubbles.forEach(b => {
                ctx.beginPath();
                ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(6, 182, 212, ${b.opacity})`;
                ctx.fill();

                // Physics update
                b.y -= b.speed;
                b.x += b.drift;

                // Reset bubble to bottom if it floats out of bounds
                if (b.y < -10) {
                    b.y = height + Math.random() * 50;
                    b.x = Math.random() * width;
                    b.opacity = Math.random() * 0.4 + 0.1;
                }
            });

            requestAnimationFrame(drawBubbles);
        }

        drawBubbles();
    }

    createHeroParticles();

});
