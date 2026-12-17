window.APP_DATA = {
 "lectures": [
  {
   "id": "l1",
   "num": "1",
   "name": "مقدمة في الحاسبات",
   "warn": true,
   "sub": "L1 · Scientific Applications of Computers",
   "derived": true,
   "note": "مفيش مفتاح إجابة في الملف، فالإجابات مستنبطة من نص كل سؤال. فيه سؤالين برقم 20، والتاني معلّم بنجمة.",
   "q": [
    {
     "n": "1",
     "ls": "lower",
     "q": "CPU consists of",
     "o": [
      "Two units.",
      "Three units.",
      "Four units.",
      "Five units."
     ],
     "a": 1,
     "d": "الجواب الأرجح إن المعالج تلات وحدات: وحدة الحساب والمنطق، ووحدة التحكم، والمسجلات. في مراجع تانية بتقول وحدتين بس. راجع سلايد المحاضرة.",
     "terms": [
      [
       "CPU (processor)",
       "المعالج المركزي"
      ],
      [
       "arithmetic and logical operations",
       "عمليات حسابية ومنطقية"
      ],
      [
       "unit",
       "وحدة"
      ]
     ],
     "explain": "المعالج بيتكوّن من وحدة الحساب والمنطق (ALU) ووحدة التحكم (CU) والمسجلات (Registers)، فالإجابة «تلات وحدات». في مراجع بتقول وحدتين (ALU + CU) بس؛ لو سلايد الدكتور قالت كده اعتمدها."
    },
    {
     "n": "2",
     "ls": "lower",
     "q": "……. Performing all arithmetic and logical operations",
     "o": [
      "Input unit.",
      "Output unit.",
      "Control unit.",
      "ALU."
     ],
     "a": 3,
     "terms": [
      [
       "ALU",
       "وحدة الحساب والمنطق"
      ],
      [
       "arithmetic operations",
       "عمليات حسابية"
      ],
      [
       "logical operations",
       "عمليات منطقية"
      ]
     ],
     "explain": "اللي بيعمل العمليات الحسابية والمنطقية هو ALU جوه المعالج. الإدخال بياخد البيانات، والإخراج بيطلع النتيجة، ووحدة التحكم بتنظّم الترتيب بس."
    },
    {
     "n": "3",
     "ls": "lower",
     "q": "All data stored in RAM is lost when power is off",
     "o": [
      "True.",
      "False."
     ],
     "a": 0,
     "terms": [
      [
       "RAM",
       "الذاكرة العشوائية (المؤقتة)"
      ],
      [
       "volatile",
       "متطايرة (بتضيع بالكهربا)"
      ],
      [
       "power off",
       "فصل الكهرباء"
      ]
     ],
     "explain": "الرام ذاكرة مؤقتة، أول ما الكهربا تقطع كل اللي فيها بيضيع. عكسها الهارد أو الفلاشة اللي بتحفظ بعد إغلاق الجهاز."
    },
    {
     "n": "4",
     "ls": "lower",
     "q": "The software is classified into:",
     "o": [
      "Application software.",
      "System software.",
      "Utility software.",
      "All of them."
     ],
     "a": 3,
     "d": "الجواب معتمد على إن المحاضرة بتقسم السوفتوير لتلات أنواع. لو السلايد بتقول نوعين بس، الجواب يختلف.",
     "terms": [
      [
       "software",
       "البرمجيات"
      ],
      [
       "application software",
       "برامج التطبيقات"
      ],
      [
       "system software",
       "برامج النظام"
      ],
      [
       "utility software",
       "البرامج المساعدة"
      ]
     ],
     "explain": "المحاضرة بتقسم السوفتوير لتلات أنواع: تطبيقات، وسيستم، ويوتيليتي. فكلمة «كلهم» هي الصح."
    },
    {
     "n": "5",
     "ls": "lower",
     "q": "A software that performs a single task is:",
     "o": [
      "Application software.",
      "System software.",
      "Utility software.",
      "None of them."
     ],
     "a": 2,
     "d": "لو اليوتيليتي عند دكتورك بيتحسب نوع من السيستم سوفتوير، فالإجابة دي هي الأقرب برضه.",
     "terms": [
      [
       "utility software",
       "البرنامج المساعد"
      ],
      [
       "single task",
       "مهمة واحدة"
      ],
      [
       "application software",
       "برنامج تطبيقي"
      ]
     ],
     "explain": "اليوتيليتي برنامج صغير بيعمل مهمة واحدة بس زي ضغط الملفات أو النسخ الاحتياطي أو مضاد الفيروسات. التطبيقات الكبيرة زي الوورد بتعمل مهام كتير."
    },
    {
     "n": "6",
     "ls": "lower",
     "q": "The commonly used application software such as:",
     "o": [
      "Spreadsheet.",
      "Operating System.",
      "Antivirus software.",
      "All of them."
     ],
     "a": 0,
     "terms": [
      [
       "application software",
       "برامج التطبيقات"
      ],
      [
       "spreadsheet",
       "برنامج جداول حسابية"
      ],
      [
       "operating system",
       "نظام التشغيل"
      ]
     ],
     "explain": "الإكسل (جداول حسابية) برنامج تطبيقي بيستخدمه المستخدم في شغله. نظام التشغيل ومضاد الفيروسات مش تطبيقات بالمعنى ده."
    },
    {
     "n": "7",
     "ls": "lower",
     "q": "The--------- acts as interface between hardware and user applications.",
     "o": [
      "System software.",
      "Utility software.",
      "Application software.",
      "All of them."
     ],
     "a": 0,
     "terms": [
      [
       "interface",
       "الوسيط / الواجهة"
      ],
      [
       "system software",
       "برامج النظام"
      ],
      [
       "hardware",
       "العتاد"
      ]
     ],
     "explain": "برامج النظام (وأهمها نظام التشغيل) هي الوسيط بين الهاردوير والتطبيقات: التطبيق بيطلب منها، وهي بتكلم الهاردوير."
    },
    {
     "n": "8",
     "ls": "lower",
     "q": "Examples of utility software include:",
     "o": [
      "Database management.",
      "File management tools.",
      "Backup tools.",
      "Both (b) and (c)."
     ],
     "a": 3,
     "terms": [
      [
       "utility software",
       "البرامج المساعدة"
      ],
      [
       "file management",
       "إدارة الملفات"
      ],
      [
       "backup",
       "النسخ الاحتياطي"
      ],
      [
       "database management",
       "إدارة قواعد البيانات"
      ]
     ],
     "explain": "أدوات إدارة الملفات والنسخ الاحتياطي يوتيليتي. إدارة قواعد البيانات برنامج تطبيقي، عشان كده «الاتنين (b) و (c)» هو الصح."
    },
    {
     "n": "9",
     "ls": "lower",
     "q": "There are different applications of computer as:",
     "o": [
      "Education.",
      "Scientific research.",
      "Business.",
      "All of them."
     ],
     "a": 3,
     "terms": [
      [
       "scientific research",
       "البحث العلمي"
      ],
      [
       "business",
       "الأعمال"
      ],
      [
       "applications of computer",
       "تطبيقات الحاسب"
      ]
     ],
     "explain": "الكمبيوتر بيستخدم في التعليم والبحث العلمي والأعمال، فالإجابة «كلهم»."
    },
    {
     "n": "10",
     "ls": "lower",
     "q": "The------- computers are personal computers designed for use by an individual at a fixed location.",
     "o": [
      "Desktop.",
      "Server.",
      "Supercomputer.",
      "All of them."
     ],
     "a": 0,
     "terms": [
      [
       "desktop computer",
       "كمبيوتر مكتبي"
      ],
      [
       "fixed location",
       "مكان ثابت"
      ],
      [
       "personal computer",
       "كمبيوتر شخصي"
      ]
     ],
     "explain": "المكتبي (Desktop) مخصص لشخص واحد في مكان ثابت. السيرفر بيخدم ناس تانية، والسوبر كمبيوتر للعمليات الضخمة."
    },
    {
     "n": "11",
     "ls": "lower",
     "q": "------------ are computers with high processing speeds that provide one or more services to other systems on the network.",
     "o": [
      "Desktop.",
      "Tables.",
      "Server.",
      "None of them."
     ],
     "a": 2,
     "terms": [
      [
       "server",
       "السيرفر"
      ],
      [
       "processing speed",
       "سرعة المعالجة"
      ],
      [
       "network",
       "الشبكة"
      ]
     ],
     "explain": "السيرفر جهاز سريع بيقدّم خدمة لأجهزة تانية على الشبكة (ملفات، طباعة، مواقع). مفتاح السؤال: «بيقدّم خدمة لأجهزة تانية»."
    },
    {
     "n": "12",
     "ls": "lower",
     "q": "---------are the fastest computers on Earth. They are used for carrying out complex, fast and time intensive calculations for engineering applications.",
     "o": [
      "Supercomputers.",
      "Servers.",
      "Mainframes.",
      "Tablets."
     ],
     "a": 0,
     "terms": [
      [
       "supercomputer",
       "السوبر كمبيوتر"
      ],
      [
       "mainframe",
       "الماين فريم"
      ],
      [
       "time intensive",
       "بياخد وقت طويل"
      ]
     ],
     "explain": "أسرع أجهزة في العالم هي السوبر كمبيوتر، وبتستخدم في حسابات هندسية وعلمية ضخمة زي التنبؤ بالطقس."
    },
    {
     "n": "13",
     "ls": "lower",
     "q": "A -----------is the name given to basic facts such as names and numbers.",
     "o": [
      "Data.",
      "Information.",
      "Knowledge.",
      "Fact."
     ],
     "a": 0,
     "terms": [
      [
       "data",
       "البيانات"
      ],
      [
       "information",
       "المعلومات"
      ],
      [
       "knowledge",
       "المعرفة"
      ]
     ],
     "explain": "الأسماء والأرقام الخام اسمها Data. لما تتعالج وتاخد معنى تبقى Information. البيانات قبل المعالجة."
    },
    {
     "n": "14",
     "ls": "lower",
     "q": "A KB equal------byte.",
     "o": [
      "1000.",
      "1024.",
      "1025.",
      "None of them."
     ],
     "a": 1,
     "terms": [
      [
       "KB (kilobyte)",
       "كيلو بايت"
      ],
      [
       "byte",
       "بايت"
      ]
     ],
     "explain": "الكيلو بايت = 1024 بايت (2 أس 10)، مش 1000. الرقم ده بيتسأل كتير في الامتحان."
    },
    {
     "n": "15",
     "ls": "lower",
     "q": "What is the primary function of an operating system?",
     "o": [
      "Coordinates computer resources and provides the user interface.",
      "Serves as a database system for corporate recordkeeping.",
      "Performs mathematical calculations inside the CPU.",
      "Protects hardware against physical damage."
     ],
     "a": 0,
     "terms": [
      [
       "operating system",
       "نظام التشغيل"
      ],
      [
       "resources",
       "موارد الجهاز"
      ],
      [
       "user interface",
       "واجهة المستخدم"
      ]
     ],
     "explain": "شغل نظام التشغيل الأساسي: ينظّم موارد الجهاز (معالج، ذاكرة، أجهزة) ويدّي المستخدم واجهة يتعامل بيها. مش بيعمل حسابات بنفسه ولا بيحمي الهارد من الكسر."
    },
    {
     "n": "16",
     "ls": "lower",
     "q": "Which IT career role focuses on analyzing user needs and creating application software?",
     "o": [
      "Computer Technician",
      "Systems Administrator",
      "Software Engineer",
      "Network Specialist"
     ],
     "a": 2,
     "terms": [
      [
       "user needs",
       "احتياجات المستخدم"
      ],
      [
       "software engineer",
       "مهندس برمجيات"
      ],
      [
       "systems administrator",
       "مسؤول أنظمة"
      ],
      [
       "technician",
       "فني"
      ]
     ],
     "explain": "اللي بيحلل احتياجات المستخدم ويصمم ويكتب برامج هو مهندس البرمجيات. الفني بيصلّح، والأدمن بيشغّل السيرفرات والشبكات."
    },
    {
     "n": "17",
     "ls": "lower",
     "q": "What type of operating system is typically used by smartphones, tablets, and mobile devices?",
     "o": [
      "Stand-alone operating system",
      "Embedded operating system",
      "Network operating system",
      "Real-time mainframe OS"
     ],
     "a": 1,
     "terms": [
      [
       "embedded operating system",
       "نظام تشغيل مدمج"
      ],
      [
       "stand-alone OS",
       "نظام تشغيل مستقل"
      ],
      [
       "mobile devices",
       "أجهزة محمولة"
      ]
     ],
     "explain": "الموبايلات والتابلت فيها نظام تشغيل مدمج جوه الجهاز نفسه (Embedded) مصمم ليه. المستقل زي ويندوز على الكمبيوتر، والشبكي للسيرفرات."
    },
    {
     "n": "18",
     "ls": "lower",
     "q": "Which component of an information system consists of guidelines and rules documented in manuals?",
     "o": [
      "Software",
      "Procedures",
      "Connectivity",
      "Hardware"
     ],
     "a": 1,
     "terms": [
      [
       "procedures",
       "الإجراءات / القواعد"
      ],
      [
       "information system",
       "نظام المعلومات"
      ],
      [
       "manual",
       "دليل / كتيّب"
      ],
      [
       "connectivity",
       "الاتصال"
      ]
     ],
     "explain": "مكوّنات نظام المعلومات: هاردوير، سوفتوير، بيانات، أفراد، وprocedures = القواعد والخطوات المكتوبة في الأدلة. الإرشادات المكتوبة دي هي الإجراءات."
    },
    {
     "n": "19",
     "ls": "lower",
     "q": "Which of the following describes the role of a mainframe computer?",
     "o": [
      "Dedicated exclusively to complex high-speed weather forecasting.",
      "Handling thousands of connected users simultaneously in large organizations.",
      "Portable personal computing for single individuals.",
      "Managing local area networks inside small offices."
     ],
     "a": 1,
     "terms": [
      [
       "mainframe",
       "الماين فريم"
      ],
      [
       "simultaneously",
       "في نفس الوقت"
      ],
      [
       "large organizations",
       "منظمات كبيرة"
      ]
     ],
     "explain": "الماين فريم بيخدم آلاف المستخدمين في نفس الوقت في البنوك والجامعات والشركات الكبيرة. السؤال بيقول «آلاف متصلين مع بعض» فده الماين فريم."
    },
    {
     "n": "20",
     "ls": "lower",
     "q": "What does ICT stand for as an extended synonym for Information Technology?",
     "o": [
      "Information and communications technology",
      "Integrated computer telemetry",
      "Internal connectivity systems",
      "Interactive communication standards"
     ],
     "a": 0,
     "terms": [
      [
       "ICT",
       "تكنولوجيا المعلومات والاتصالات"
      ],
      [
       "synonym",
       "مرادف"
      ],
      [
       "Information Technology",
       "تكنولوجيا المعلومات"
      ]
     ],
     "explain": "ICT = Information and Communications Technology، وهي التسمية الأوسع لأنها بتضم الاتصالات مع الكمبيوتر."
    },
    {
     "n": "20*",
     "ls": "lower",
     "q": "Which type of memory is internal to the CPU, temporary in nature, and loses its contents when powered off?",
     "o": [
      "Secondary storage",
      "Solid-state drive",
      "Primary memory",
      "Optical memory"
     ],
     "a": 2,
     "terms": [
      [
       "primary memory",
       "الذاكرة الرئيسية"
      ],
      [
       "internal to the CPU",
       "جوه المعالج"
      ],
      [
       "volatile",
       "متطايرة"
      ],
      [
       "secondary storage",
       "التخزين الثانوي"
      ]
     ],
     "explain": "الذاكرة الرئيسية (RAM) جوه الجهاز وقريبة من المعالج، مؤقتة وبضيع محتواها بقطع الكهربا. الهارد والفلاشة تخزين ثانوي بيفضل محفوظ."
    },
    {
     "n": "21",
     "ls": "lower",
     "q": "Which term describes a communications system connecting two or more devices, representing the core of connectivity?",
     "o": [
      "Microprocessor",
      "Network",
      "Procedure",
      "Database"
     ],
     "a": 1,
     "terms": [
      [
       "network",
       "الشبكة"
      ],
      [
       "connectivity",
       "الاتصال"
      ],
      [
       "communications system",
       "نظام اتصالات"
      ]
     ],
     "explain": "الشبكة هي نظام اتصال بيربط جهازين أو أكتر، وهي أساس الـconnectivity في نظام المعلومات."
    }
   ]
  },
  {
   "id": "word",
   "num": "2-3",
   "name": "Microsoft Word",
   "sub": "L2-3 · Microsoft Word Program",
   "note": "الملف فيه جزء أول بـ 50 سؤال بمفتاح إجابة، وجزء تاني بـ 17 سؤال إجاباتهم جوّه الملف.",
   "q": [
    {
     "n": "1",
     "ls": "paren",
     "q": "Which category of application software includes word processors, spreadsheets, and database management systems?",
     "o": [
      "General Purpose Applications",
      "Specialized Applications",
      "Mobile Apps",
      "System Software"
     ],
     "a": 0,
     "terms": [
      [
       "general purpose applications",
       "تطبيقات الاستخدام العام"
      ],
      [
       "word processors",
       "برامج معالجة النصوص"
      ],
      [
       "specialized applications",
       "تطبيقات متخصصة"
      ],
      [
       "spreadsheets",
       "جداول حسابية"
      ]
     ],
     "explain": "الوورد والإكسل وقواعد البيانات بتستخدمها في أي شغل، فاسمها تطبيقات عامة (General Purpose). المتخصصة بتاعة مجال واحد بس زي برامج المحاسبة أو الرسم الهندسي."
    },
    {
     "n": "2",
     "ls": "paren",
     "q": "Which of the following is NOT listed as a standard word processing application?",
     "o": [
      "Microsoft Word",
      "Apple Pages",
      "Microsoft Access",
      "Google Docs"
     ],
     "a": 2,
     "terms": [
      [
       "word processing application",
       "برنامج معالجة نصوص"
      ],
      [
       "Microsoft Access",
       "أكسس (قواعد بيانات)"
      ],
      [
       "standard",
       "أساسي / قياسي"
      ]
     ],
     "explain": "السؤال بالنفي: وورد وبيدجز وجوجل دوكس كلهم معالجة نصوص، أما أكسس فهو قواعد بيانات مش معالجة نصوص. اقرأ كلمة NOT الأول."
    },
    {
     "n": "3",
     "ls": "paren",
     "q": "Which default file extensions are associated with documents created in Microsoft Word?",
     "o": [
      ".xlsx or .xls",
      ".doc or .docx",
      ".ppt or .pptx",
      ".pdf or .txt"
     ],
     "a": 1,
     "terms": [
      [
       "file extension",
       "امتداد الملف"
      ],
      [
       "document",
       "مستند"
      ],
      [
       "spreadsheet",
       "جدول حسابي"
      ],
      [
       "presentation",
       "عرض تقديمي"
      ]
     ],
     "explain": "ملفات الوورد امتدادها .doc أو .docx. xlsx للإكسل، وpptx للبوربوينت، وpdf ملف نهائي للقراءة."
    },
    {
     "n": "4",
     "ls": "paren",
     "q": "What is the primary function of the Title Bar in Microsoft Word?",
     "o": [
      "It displays the active application name and current file name.",
      "It lists commands like Cut, Copy, and Paste.",
      "It contains spelling and grammar tools.",
      "It allows zooming in and out."
     ],
     "a": 0,
     "terms": [
      [
       "Title Bar",
       "شريط العنوان"
      ],
      [
       "active application",
       "البرنامج المفتوح"
      ],
      [
       "file name",
       "اسم الملف"
      ]
     ],
     "explain": "شريط العنوان فوق خالص بيكتب اسم البرنامج واسم الملف اللي شغال عليه. أدوات القص واللصق في الهوم، والتدقيق في الريفيو."
    },
    {
     "n": "5",
     "ls": "paren",
     "q": "When a new document in Microsoft Word has not yet been saved, what default placeholder title is assigned to it?",
     "o": [
      "Document1",
      "Untitled1",
      "NewDoc1",
      "Word1"
     ],
     "a": 0,
     "terms": [
      [
       "placeholder",
       "اسم مؤقت"
      ],
      [
       "default",
       "افتراضي"
      ],
      [
       "save",
       "حفظ"
      ]
     ],
     "explain": "أول ما تفتح وورد ولسه محفظتش، بيسمّي الملف Document1، وبعد كذا ملف جديد Document2. الاسم بيتغير أول ما تعمل Save."
    },
    {
     "n": "6",
     "ls": "paren",
     "q": "Which action occurs when you click the Minimize button in the window controls?",
     "o": [
      "The program closes permanently.",
      "The window hides and becomes an icon on the Windows taskbar.",
      "The window fills the entire screen.",
      "The active file is saved automatically."
     ],
     "a": 1,
     "terms": [
      [
       "Minimize",
       "تصغير"
      ],
      [
       "taskbar",
       "شريط المهام"
      ],
      [
       "window controls",
       "أزرار التحكم في النافذة"
      ]
     ],
     "explain": "زر التصغير بيخفي النافذة في شريط المهام والبرنامج بيفضل شغال. اللي بيقفل البرنامج هو X، واللي بيكبّر هو المربع."
    },
    {
     "n": "7",
     "ls": "paren",
     "q": "Which keyboard shortcut is used to save the active document in Microsoft Word?",
     "o": [
      "Ctrl + S",
      "Ctrl + A",
      "Ctrl + P",
      "Ctrl + Z"
     ],
     "a": 0,
     "terms": [
      [
       "shortcut",
       "اختصار"
      ],
      [
       "save",
       "حفظ"
      ],
      [
       "active document",
       "المستند المفتوح"
      ]
     ],
     "explain": "Ctrl+S حفظ. Ctrl+A تحديد الكل، Ctrl+P طباعة، Ctrl+Z تراجع. الاختصارات دي بتتسأل كتير."
    },
    {
     "n": "8",
     "ls": "paren",
     "q": "What three default command icons are commonly present on the Quick Access Toolbar?",
     "o": [
      "Save, Undo, and Repeat",
      "Cut, Copy, and Paste",
      "Bold, Italic, and Underline",
      "Find, Replace, and Select"
     ],
     "a": 0,
     "terms": [
      [
       "Quick Access Toolbar",
       "شريط الوصول السريع"
      ],
      [
       "Undo",
       "تراجع"
      ],
      [
       "Repeat",
       "تكرار الأمر"
      ]
     ],
     "explain": "شريط الوصول السريع افتراضيًا فيه: حفظ، تراجع، وإعادة/تكرار الأمر. أدوات التنسيق (بولد وإيطاليك) في تاب هوم."
    },
    {
     "n": "9",
     "ls": "paren",
     "q": "How are tools organized inside the Microsoft Ribbon GUI interface?",
     "o": [
      "A single list of text dropdowns",
      "Tabs that contain logical Groups of related buttons",
      "A floating window of icons",
      "Sequential dialog pop-ups"
     ],
     "a": 1,
     "terms": [
      [
       "Ribbon",
       "الشريط العلوي (ريبون)"
      ],
      [
       "tabs",
       "تبويبات"
      ],
      [
       "groups",
       "مجموعات"
      ]
     ],
     "explain": "الريبون منظّم في تابات، وكل تاب فيه مجموعات من الأوامر المتقاربة. مش قايمة نصوص ولا نوافذ عايمة."
    },
    {
     "n": "10",
     "ls": "paren",
     "q": "Which core tab on the Ribbon contains commands for text formatting such as Font, Paragraph, and Styles?",
     "o": [
      "Insert",
      "Home",
      "Page Layout",
      "Review"
     ],
     "a": 1,
     "terms": [
      [
       "Home tab",
       "تاب هوم"
      ],
      [
       "font",
       "الخط"
      ],
      [
       "paragraph",
       "الفقرة"
      ],
      [
       "styles",
       "الأنماط"
      ]
     ],
     "explain": "تاب هوم فيه تنسيق النص: الخط والفقرة والأنماط. الإدراج للصور والجداول، وتخطيط الصفحة للهوامش والاتجاه."
    },
    {
     "n": "11",
     "ls": "paren",
     "q": "Which Ribbon tab would you select to add a Table, Picture, or Symbol to your document?",
     "o": [
      "Home",
      "Insert",
      "Page Layout",
      "References"
     ],
     "a": 1,
     "terms": [
      [
       "Insert tab",
       "تاب إدراج"
      ],
      [
       "table",
       "جدول"
      ],
      [
       "symbol",
       "رمز"
      ]
     ],
     "explain": "أي حاجة «تدخلها» جوه الملف (جدول، صورة، رمز، رسم بياني) مكانها تاب Insert."
    },
    {
     "n": "12",
     "ls": "paren",
     "q": "Commands affecting page setup—such as Margins, Orientation, and Page Spacing—are located under which tab?",
     "o": [
      "View",
      "Mailings",
      "Page Layout",
      "Insert"
     ],
     "a": 2,
     "terms": [
      [
       "Page Layout",
       "تخطيط الصفحة"
      ],
      [
       "margins",
       "الهوامش"
      ],
      [
       "orientation",
       "اتجاه الصفحة"
      ]
     ],
     "explain": "الهوامش واتجاه الصفحة (طولي/عرضي) والمسافات كلها في Page Layout، لأنها إعدادات للصفحة نفسها مش للنص."
    },
    {
     "n": "13",
     "ls": "paren",
     "q": "When writing an academic report or term paper, which tab provides tools for Table of Contents, Footnotes, and Citations?",
     "o": [
      "References",
      "Review",
      "Mailings",
      "Page Layout"
     ],
     "a": 0,
     "terms": [
      [
       "References",
       "المراجع"
      ],
      [
       "Table of Contents",
       "فهرس المحتويات"
      ],
      [
       "footnotes",
       "الحواشي"
      ],
      [
       "citations",
       "الاقتباسات"
      ]
     ],
     "explain": "الفهرس والحواشي والاقتباسات كلها تاب References، وده اللي بتحتاجه في البحث أو التقرير الأكاديمي."
    },
    {
     "n": "14",
     "ls": "paren",
     "q": "Which tab contains tools specifically designed for executing mass mailings and generating envelopes or labels?",
     "o": [
      "References",
      "Review",
      "Mailings",
      "View"
     ],
     "a": 2,
     "terms": [
      [
       "Mailings",
       "المراسلات"
      ],
      [
       "mass mailings",
       "مراسلات جماعية"
      ],
      [
       "envelopes and labels",
       "مظاريف وملصقات"
      ]
     ],
     "explain": "تاب Mailings مخصص للمراسلات الجماعية والدمج مع الإكسل لعمل مظاريف وملصقات، زي دعوات باسم كل واحد."
    },
    {
     "n": "15",
     "ls": "paren",
     "q": "Where can you find tools for Spelling &amp; Grammar checks, word count, and tracking document revisions?",
     "o": [
      "Page Layout",
      "Review",
      "References",
      "Home"
     ],
     "a": 1,
     "terms": [
      [
       "Review",
       "المراجعة"
      ],
      [
       "spelling and grammar",
       "التدقيق الإملائي والنحوي"
      ],
      [
       "track changes",
       "تتبع التعديلات"
      ]
     ],
     "explain": "التدقيق اللغوي وعدد الكلمات وتتبع التعديلات والتعليقات كلها في تاب Review."
    },
    {
     "n": "16",
     "ls": "paren",
     "q": "Which tab allows you to toggle document view modes, display rulers/gridlines, and adjust zoom levels?",
     "o": [
      "View",
      "Review",
      "Insert",
      "Design"
     ],
     "a": 0,
     "terms": [
      [
       "View",
       "العرض"
      ],
      [
       "ruler",
       "المسطرة"
      ],
      [
       "zoom",
       "التكبير"
      ],
      [
       "gridlines",
       "خطوط الشبكة"
      ]
     ],
     "explain": "تاب View بيتحكم في شكل العرض: أوضاع العرض، المسطرة، خطوط الشبكة، والتكبير. مش بيغيّر محتوى الملف."
    },
    {
     "n": "17",
     "ls": "paren",
     "q": "What is the primary characteristic of Read Mode in Microsoft Word?",
     "o": [
      "It shows how the document will look when printed.",
      "It hides editing tools and the Ribbon so text fills the screen.",
      "It converts the document into raw HTML code.",
      "It removes all formatted graphics and images."
     ],
     "a": 1,
     "terms": [
      [
       "Read Mode",
       "وضع القراءة"
      ],
      [
       "Ribbon",
       "الشريط العلوي"
      ],
      [
       "editing tools",
       "أدوات التحرير"
      ]
     ],
     "explain": "وضع القراءة بيخفي أدوات التحرير والريبون عشان النص ياخد الشاشة كلها وتقرأ براحتك. وضع الطباعة هو اللي بيوريك شكل الورقة."
    },
    {
     "n": "18",
     "ls": "paren",
     "q": "Which document view serves as the default mode for creating and formatting documents in Word?",
     "o": [
      "Read Mode",
      "Print Layout",
      "Web Layout",
      "Outline View"
     ],
     "a": 1,
     "terms": [
      [
       "Print Layout",
       "تخطيط الطباعة"
      ],
      [
       "default view",
       "العرض الافتراضي"
      ],
      [
       "formatting",
       "تنسيق"
      ]
     ],
     "explain": "الوضع الافتراضي اللي بتكتب وتنسّق فيه هو Print Layout، لأنه بيوريك الصفحة زي ما هتطلع في الطباعة."
    },
    {
     "n": "19",
     "ls": "paren",
     "q": "How does Web Layout view display a Microsoft Word document?",
     "o": [
      "It forces portrait orientation on all pages.",
      "It eliminates page breaks to present continuous text as a webpage.",
      "It hides all paragraph spacing.",
      "It automatically uploads the document to the internet."
     ],
     "a": 1,
     "terms": [
      [
       "Web Layout",
       "تخطيط الويب"
      ],
      [
       "page breaks",
       "فواصل الصفحات"
      ],
      [
       "continuous text",
       "نص متصل"
      ]
     ],
     "explain": "وضع Web Layout بيشيل فواصل الصفحات ويوريك النص متصل زي صفحة إنترنت. مش بيرفع الملف على النت ولا بيغيّر اتجاه الورق."
    },
    {
     "n": "20",
     "ls": "paren",
     "q": "What function does the Ruler provide in Microsoft Word?",
     "o": [
      "It changes font sizes dynamically.",
      "It provides visual guidance for precise alignment and margin adjustments.",
      "It displays word count and page numbers.",
      "It automatically formats headings."
     ],
     "a": 1,
     "terms": [
      [
       "Ruler",
       "المسطرة"
      ],
      [
       "alignment",
       "محاذاة"
      ],
      [
       "margins",
       "هوامش"
      ]
     ],
     "explain": "المسطرة أداة قياس بصري: بتوريك مكان الهوامش والمسافات والمسافة البادئة، تساعدك تصفّ النص بدقة. مش بتغيّر حجم الخط."
    },
    {
     "n": "21",
     "ls": "paren",
     "q": "Where is the Backstage View accessed in Microsoft Word?",
     "o": [
      "By clicking the File tab on the Ribbon.",
      "By double-clicking the title bar.",
      "By right-clicking any text in the document.",
      "By selecting the Home tab."
     ],
     "a": 0,
     "terms": [
      [
       "Backstage View",
       "شاشة الملف الخلفية"
      ],
      [
       "File tab",
       "تاب ملف"
      ]
     ],
     "explain": "Backstage بتفتح من تاب File، وفيها الحفظ والفتح والطباعة والتصدير والإعدادات. مش موجودة في أي تاب تاني."
    },
    {
     "n": "22",
     "ls": "paren",
     "q": "What is the key difference between using the 'Save' command and the 'Save As' command?",
     "o": [
      "'Save' closes the program, while 'Save As' keeps it open.",
      "'Save' updates the active file, while 'Save As' lets you change the filename or location.",
      "'Save' creates a PDF, while 'Save As' creates a text file.",
      "There is no difference between them."
     ],
     "a": 1,
     "terms": [
      [
       "Save",
       "حفظ"
      ],
      [
       "Save As",
       "حفظ باسم"
      ],
      [
       "location",
       "مكان الحفظ"
      ]
     ],
     "explain": "Save بيحفظ على نفس الملف ونفس المكان. Save As بيسألك على اسم جديد أو مكان جديد، وده اللي بتستخدمه عشان تعمل نسخة."
    },
    {
     "n": "23",
     "ls": "paren",
     "q": "Which menu in Backstage View is used to generate a non-editable PDF document from a Word file?",
     "o": [
      "Info",
      "Share",
      "Export",
      "Options"
     ],
     "a": 2,
     "terms": [
      [
       "Export",
       "تصدير"
      ],
      [
       "non-editable",
       "غير قابل للتعديل"
      ],
      [
       "PDF",
       "صيغة بي دي إف"
      ]
     ],
     "explain": "تحويل الملف لـPDF (ملف مش سهل يتعدل) بيتعمل من Export في الـBackstage، مش من Share ولا Info."
    },
    {
     "n": "24",
     "ls": "paren",
     "q": "What keyboard key can be pressed to quickly remove highlighted text from a document?",
     "o": [
      "Delete",
      "Escape",
      "Tab",
      "Shift"
     ],
     "a": 0,
     "terms": [
      [
       "highlight",
       "تظليل"
      ],
      [
       "Delete key",
       "زر الحذف"
      ]
     ],
     "explain": "بعد ما تظلل النص، زر Delete بيشيله. Esc بيلغي العملية، وTab بينقل المؤشر، وShift بيحدد بيه."
    },
    {
     "n": "25",
     "ls": "paren",
     "q": "What keyboard shortcut is used to Copy selected text to the clipboard without removing it?",
     "o": [
      "Ctrl + X",
      "Ctrl + C",
      "Ctrl + V",
      "Ctrl + Z"
     ],
     "a": 1,
     "terms": [
      [
       "copy",
       "نسخ"
      ],
      [
       "clipboard",
       "الحافظة"
      ],
      [
       "Ctrl + C",
       "اختصار النسخ"
      ]
     ],
     "explain": "Ctrl+C بينسخ النص ويسيبه مكانه. اللي بيقصه ويشيله هو Ctrl+X."
    },
    {
     "n": "26",
     "ls": "paren",
     "q": "Which keyboard shortcut removes selected text from a document and places it on the clipboard?",
     "o": [
      "Ctrl + C",
      "Ctrl + X",
      "Ctrl + A",
      "Ctrl + V"
     ],
     "a": 1,
     "terms": [
      [
       "cut",
       "قص"
      ],
      [
       "clipboard",
       "الحافظة"
      ],
      [
       "Ctrl + X",
       "اختصار القص"
      ]
     ],
     "explain": "Ctrl+X بيقص النص (يشيله من مكانه ويحطه في الحافظة) عشان تلصقه في مكان تاني. Ctrl+C بينسخ من غير ما يشيل."
    },
    {
     "n": "27",
     "ls": "paren",
     "q": "Which shortcut key combination pastes copied or cut content into the current cursor location?",
     "o": [
      "Ctrl + P",
      "Ctrl + V",
      "Ctrl + S",
      "Ctrl + Z"
     ],
     "a": 1,
     "terms": [
      [
       "paste",
       "لصق"
      ],
      [
       "cursor location",
       "مكان المؤشر"
      ],
      [
       "Ctrl + V",
       "اختصار اللصق"
      ]
     ],
     "explain": "Ctrl+V بيلصق اللي في الحافظة في مكان المؤشر. Ctrl+P طباعة، وCtrl+S حفظ، وCtrl+Z تراجع."
    },
    {
     "n": "28",
     "ls": "paren",
     "q": "What visual feature helps users preview font styles or sizes before applying them to selected text?",
     "o": [
      "Live Preview",
      "Quick View",
      "Font Check",
      "AutoStyle"
     ],
     "a": 0,
     "terms": [
      [
       "Live Preview",
       "معاينة مباشرة"
      ],
      [
       "font",
       "الخط"
      ]
     ],
     "explain": "Live Preview بيوريك شكل الخط أو الحجم على النص نفسه وانت واقف بالماوس قبل ما تدوس. ده اللي بيمنعك تجرب وتتراجع."
    },
    {
     "n": "29",
     "ls": "paren",
     "q": "Which command in the Font group is used to emphasize text by making it heavier and darker?",
     "o": [
      "Italic",
      "Bold",
      "Underline",
      "Strikethrough"
     ],
     "a": 1,
     "terms": [
      [
       "Bold",
       "غامق / عريض"
      ],
      [
       "Italic",
       "مائل"
      ],
      [
       "Underline",
       "تحته خط"
      ]
     ],
     "explain": "التخين الغامق اسمه Bold. الإيطاليك مايل، والunderline خط تحت الكلمة."
    },
    {
     "n": "30",
     "ls": "paren",
     "q": "What is the keyboard shortcut for applying Bold formatting to selected text?",
     "o": [
      "Ctrl + I",
      "Ctrl + B",
      "Ctrl + U",
      "Ctrl + D"
     ],
     "a": 1,
     "terms": [
      [
       "Ctrl + B",
       "اختصار التغميق"
      ],
      [
       "Ctrl + I",
       "اختصار الميل"
      ],
      [
       "Ctrl + U",
       "اختصار التسطير"
      ]
     ],
     "explain": "B = Bold، I = Italic، U = Underline. أول حرف من اسم الأمر هو الاختصار مع Ctrl."
    },
    {
     "n": "31",
     "ls": "paren",
     "q": "Which tool in the Font group marks text with bright background coloring for emphasis, resembling a marker pen?",
     "o": [
      "Font Color",
      "Text Highlight Color",
      "Shading",
      "Text Effects"
     ],
     "a": 1,
     "terms": [
      [
       "Text Highlight Color",
       "لون التظليل"
      ],
      [
       "Font Color",
       "لون الخط"
      ],
      [
       "marker pen",
       "قلم ماركر"
      ]
     ],
     "explain": "اللي بيحط لون خلفية زي الماركر هو Text Highlight Color. Font Color بيغيّر لون الحروف نفسها."
    },
    {
     "n": "32",
     "ls": "paren",
     "q": "Which paragraph alignment spreads text evenly between the left and right margins, creating clean straight edges on both sides?",
     "o": [
      "Align Text Left",
      "Center",
      "Align Text Right",
      "Justify"
     ],
     "a": 3,
     "terms": [
      [
       "Justify",
       "ضبط / محاذاة الجانبين"
      ],
      [
       "margins",
       "هوامش"
      ],
      [
       "align",
       "محاذاة"
      ]
     ],
     "explain": "Justify بيمدّ الكلام بين الهامشين ويخلي الطرفين مستقيمين. المحاذاة لليسار بتسيب اليمين مكسّر، والعكس."
    },
    {
     "n": "33",
     "ls": "paren",
     "q": "Which page orientation options are available in Microsoft Word?",
     "o": [
      "Portrait and Landscape",
      "Vertical and Horizontal",
      "Standard and Wide",
      "Tall and Flat"
     ],
     "a": 0,
     "terms": [
      [
       "Portrait",
       "طولي"
      ],
      [
       "Landscape",
       "عرضي"
      ],
      [
       "orientation",
       "اتجاه الصفحة"
      ]
     ],
     "explain": "اتجاهين بس: طولي (Portrait) وعرضي (Landscape). أسماء تانية زي عمودي/أفقي مش المستخدمة في وورد."
    },
    {
     "n": "34",
     "ls": "paren",
     "q": "Which pop-up interface element appears near selected text to provide quick access to common formatting options?",
     "o": [
      "Context Menu",
      "Mini Toolbar",
      "Dialog Box",
      "Status Bar"
     ],
     "a": 1,
     "terms": [
      [
       "Mini Toolbar",
       "الشريط المصغّر"
      ],
      [
       "context menu",
       "قائمة السياق"
      ],
      [
       "Status Bar",
       "شريط الحالة"
      ]
     ],
     "explain": "لما تحدد نص بيظهر شريط صغير شفاف جنبه فيه أدوات التنسيق السريعة، اسمه Mini Toolbar. القائمة اللي بتظهر بالزر اليمين اسمها Context Menu."
    },
    {
     "n": "35",
     "ls": "paren",
     "q": "In the Save As dialog box, which option allows saving a file in alternative formats like Rich Text Format (.rtf) or Plain Text (.txt)?",
     "o": [
      "Tools menu",
      "Save as type drop-down menu",
      "Authors field",
      "Tags field"
     ],
     "a": 1,
     "terms": [
      [
       "Save as type",
       "نوع الحفظ / الصيغة"
      ],
      [
       "Rich Text Format (.rtf)",
       "صيغة نص منسّق"
      ],
      [
       "Plain Text (.txt)",
       "نص عادي"
      ]
     ],
     "explain": "الصيغة بتتغير من القائمة المنسدلة Save as type جوه نافذة Save As. أدوات وبيانات المؤلف مش علاقتهم بالصيغة."
    },
    {
     "n": "36",
     "ls": "paren",
     "q": "Which category of end-user application software includes software tailored for mobile phones and tablets?",
     "o": [
      "General Purpose Applications",
      "Specialized Applications",
      "Mobile Apps",
      "Database Systems"
     ],
     "a": 2,
     "terms": [
      [
       "mobile apps",
       "تطبيقات الموبايل"
      ],
      [
       "specialized applications",
       "تطبيقات متخصصة"
      ],
      [
       "tablets",
       "تابلت"
      ]
     ],
     "explain": "برامج الموبايل والتابلت فئة لوحدها اسمها Mobile Apps، لأنها مصممة لشاشة لمس ونظام موبايل، مش نسخة كاملة من برامج الكمبيوتر."
    },
    {
     "n": "37",
     "ls": "paren",
     "q": "Where is the Status Bar located within the Microsoft Word application window?",
     "o": [
      "At the top above the Ribbon.",
      "At the very bottom of the program window.",
      "Along the left margin.",
      "Inside the File tab."
     ],
     "a": 1,
     "terms": [
      [
       "Status Bar",
       "شريط الحالة"
      ],
      [
       "page count",
       "عدد الصفحات"
      ],
      [
       "zoom",
       "التكبير"
      ]
     ],
     "explain": "شريط الحالة في آخر النافذة تحت خالص، وبيوريك رقم الصفحة وعدد الكلمات واللغة والتكبير. الريبون فوق."
    },
    {
     "n": "38",
     "ls": "paren",
     "q": "Which small visual indicator in the lower-right corner of a Ribbon group opens additional advanced formatting settings?",
     "o": [
      "Dialog Box Launcher",
      "Expand Arrow",
      "Quick Switch",
      "Option Pin"
     ],
     "a": 0,
     "terms": [
      [
       "Dialog Box Launcher",
       "فتح مربع الحوار"
      ],
      [
       "Ribbon group",
       "مجموعة في الريبون"
      ],
      [
       "advanced settings",
       "إعدادات متقدمة"
      ]
     ],
     "explain": "السهم الصغير في ركن المجموعة اسمه Dialog Box Launcher، بيفتح مربع حوار فيه خيارات أعمق من اللي ظاهرة في الشريط."
    },
    {
     "n": "39",
     "ls": "paren",
     "q": "What is the function of a Gallery within the Microsoft Word Ribbon interface?",
     "o": [
      "It displays a list of open documents.",
      "It offers a grid of visual choices and pre-formatted styles.",
      "It shows image files stored on the computer.",
      "It manages printing queues."
     ],
     "a": 1,
     "terms": [
      [
       "Gallery",
       "معرض الخيارات"
      ],
      [
       "pre-formatted styles",
       "أنماط جاهزة"
      ],
      [
       "grid of choices",
       "شبكة اختيارات"
      ]
     ],
     "explain": "الجاليري شبكة صور/أنماط جاهزة تدوس عليها فتتطبق فورًا (زي أنماط الجداول والألوان). مش قايمة ملفات ولا طابعة."
    },
    {
     "n": "40",
     "ls": "paren",
     "q": "Which tab dynamically appears on the Ribbon only when a specific object (such as a Picture or Table) is selected?",
     "o": [
      "Contextual Tab",
      "Default Tab",
      "Quick Tab",
      "Object Tab"
     ],
     "a": 0,
     "terms": [
      [
       "Contextual Tab",
       "تاب سياقي"
      ],
      [
       "Picture Tools",
       "أدوات الصور"
      ],
      [
       "Table Tools",
       "أدوات الجداول"
      ]
     ],
     "explain": "التاب السياقي بيظهر بس لما تحدد حاجة معينة زي صورة أو جدول، وبيختفي أول ما تبتعد عنها. لونه مختلف عن التابات العادية."
    },
    {
     "n": "41",
     "ls": "paren",
     "q": "Which option under the Paragraph group controls the vertical spacing between lines of text in a paragraph?",
     "o": [
      "Line and Paragraph Spacing",
      "Text Alignment",
      "Indentation",
      "Paragraph Shading"
     ],
     "a": 0,
     "terms": [
      [
       "Line and Paragraph Spacing",
       "تباعد الأسطر والفقرات"
      ],
      [
       "indentation",
       "المسافة البادئة"
      ],
      [
       "shading",
       "تظليل"
      ]
     ],
     "explain": "التباعد بين السطور والفقرة بيتظبط من Line and Paragraph Spacing. المحاذاة بتتحكم في اتجاه النص، والـindentation في بداية السطر."
    },
    {
     "n": "42",
     "ls": "paren",
     "q": "What is the primary purpose of specialized software applications?",
     "o": [
      "To complete general desktop tasks like letter writing.",
      "They perform tasks focused on specific disciplines or professional occupations.",
      "To manage computer operating system hardware.",
      "To render internet webpages."
     ],
     "a": 1,
     "terms": [
      [
       "specialized software",
       "برامج متخصصة"
      ],
      [
       "discipline",
       "تخصص"
      ],
      [
       "occupation",
       "مهنة"
      ]
     ],
     "explain": "البرامج المتخصصة بتخدم مجال واحد أو مهنة واحدة (محاسبة، هندسة، طب). البرامج العامة بتعمل مهام مكتبية لأي حد."
    },
    {
     "n": "43",
     "ls": "paren",
     "q": "Which component of the Word interface displays information such as current page count, total words, and zoom percentage?",
     "o": [
      "Title Bar",
      "Status Bar",
      "Quick Access Toolbar",
      "Menu Bar"
     ],
     "a": 1,
     "terms": [
      [
       "Status Bar",
       "شريط الحالة"
      ],
      [
       "word count",
       "عدد الكلمات"
      ],
      [
       "zoom percentage",
       "نسبة التكبير"
      ]
     ],
     "explain": "المعلومات دي (صفحة، كلمات، تكبير) كلها في شريط الحالة تحت. شريط العنوان بيكتب اسم الملف بس."
    },
    {
     "n": "44",
     "ls": "paren",
     "q": "How can you restore a minimized Microsoft Word window back onto your screen?",
     "o": [
      "Click the Microsoft Word application button on the Windows taskbar.",
      "Press Alt + F4.",
      "Right-click the desktop.",
      "Double-click the scroll bar."
     ],
     "a": 0,
     "terms": [
      [
       "minimize",
       "تصغير"
      ],
      [
       "taskbar",
       "شريط المهام"
      ],
      [
       "Alt + F4",
       "إغلاق البرنامج"
      ]
     ],
     "explain": "النافذة المصغّرة بتفضل في شريط المهام، تدوس على أيقونة وورد فترجع زي ما كانت. Alt+F4 بيقفل البرنامج خالص."
    },
    {
     "n": "45",
     "ls": "paren",
     "q": "Which tool in the Editing group is used to search for a specific word in a document and replace it with another?",
     "o": [
      "Find",
      "Replace",
      "Select",
      "Go To"
     ],
     "a": 1,
     "terms": [
      [
       "Replace",
       "استبدال"
      ],
      [
       "Find",
       "بحث"
      ],
      [
       "Editing group",
       "مجموعة التحرير"
      ]
     ],
     "explain": "Find بيدوّر بس، Replace بيدوّر ويغيّر الكلمة بكلمة تانية. السؤال بيقول «تبديلها بأخرى» فالإجابة Replace."
    },
    {
     "n": "46",
     "ls": "paren",
     "q": "Which feature allows you to copy formatting from one piece of text and apply it directly to another?",
     "o": [
      "Format Painter",
      "Style Copier",
      "Format Paste",
      "Brush Tool"
     ],
     "a": 0,
     "terms": [
      [
       "Format Painter",
       "ناسخ التنسيق"
      ],
      [
       "formatting",
       "تنسيق"
      ]
     ],
     "explain": "Format Painter بينقل التنسيق (خط، لون، حجم) من نص لنص تاني من غير ما تكرره بإيدك. مفيد جدًا في الملفات الطويلة."
    },
    {
     "n": "47",
     "ls": "paren",
     "q": "Where can pre-designed document templates be selected when starting a new document in Word?",
     "o": [
      "In Backstage View under the New option.",
      "Under the Page Layout tab.",
      "In the Review tab under Templates.",
      "Inside the Quick Access Toolbar."
     ],
     "a": 0,
     "terms": [
      [
       "template",
       "قالب جاهز"
      ],
      [
       "Backstage View",
       "شاشة الملف"
      ],
      [
       "New",
       "جديد"
      ]
     ],
     "explain": "القوالب الجاهزة بتلاقيها في Backstage (تاب File) تحت New. تختار قالب وتبدأ منه بدل ملف فاضي."
    },
    {
     "n": "48",
     "ls": "paren",
     "q": "Which font formatting style slants selected text slightly to the right for subtle emphasis?",
     "o": [
      "Bold",
      "Italic",
      "Underline",
      "Subscript"
     ],
     "a": 1,
     "terms": [
      [
       "Italic",
       "مائل"
      ],
      [
       "Bold",
       "غامق"
      ],
      [
       "Subscript",
       "منخفض (أسفل السطر)"
      ]
     ],
     "explain": "الإيطاليك بيميّل النص لليمين شوية للتأكيد الهادي. الغامق تقيل، والـsubscript بيصغّر الحرف وينزّله تحت السطر."
    },
    {
     "n": "49",
     "ls": "paren",
     "q": "What happens when you double-click the title bar or click the Maximize / Restore Down button on a window?",
     "o": [
      "The document closes.",
      "The window toggles between filling the full screen and its previous windowed size.",
      "The ribbon collapses.",
      "A new document opens."
     ],
     "a": 1,
     "terms": [
      [
       "Maximize / Restore Down",
       "تكبير / استرجاع الحجم"
      ],
      [
       "title bar",
       "شريط العنوان"
      ],
      [
       "windowed size",
       "حجم النافذة"
      ]
     ],
     "explain": "الدبل كليك على شريط العنوان أو زر التكبير بيدوّر بين الشاشة الكاملة والحجم اللي كان فيه. مفيش حفظ ولا إغلاق."
    },
    {
     "n": "50",
     "ls": "paren",
     "q": "Which component of the Graphical User Interface (GUI) allows users to select items by moving a onscreen marker controlled by a mouse or trackpad?",
     "o": [
      "Icon",
      "Pointer",
      "Dialog Box",
      "Toolbar"
     ],
     "a": 1,
     "terms": [
      [
       "Pointer",
       "مؤشر الفأرة"
      ],
      [
       "GUI",
       "واجهة المستخدم الرسومية"
      ],
      [
       "icon",
       "أيقونة"
      ],
      [
       "dialog box",
       "مربع حوار"
      ]
     ],
     "explain": "المؤشر (Pointer) هو العلامة اللي بتتحرك بالماوس وبتختار بيها. الأيقونة صورة صغيرة، ومربع الحوار نافذة بتسألك إعدادات."
    },
    {
     "n": "P2-1",
     "ls": "lower",
     "q": "Which tab in Microsoft Word allows you to change the font style and size?",
     "o": [
      "Insert",
      "Design",
      "Home",
      "Layout"
     ],
     "a": 2,
     "terms": [
      [
       "Home tab",
       "تاب هوم"
      ],
      [
       "font style",
       "نوع الخط"
      ],
      [
       "font size",
       "حجم الخط"
      ]
     ],
     "explain": "نوع الخط وحجمه في مجموعة Font جوه تاب Home. التابات التانية للصور والتصميم وإعدادات الصفحة."
    },
    {
     "n": "P2-2",
     "ls": "lower",
     "q": "What is the function of the \"Undo\" command in Microsoft Word?",
     "o": [
      "Saves the document",
      "Reverses the last action",
      "Deletes the document",
      "Copies the content"
     ],
     "a": 1,
     "terms": [
      [
       "Undo",
       "تراجع"
      ],
      [
       "reverse",
       "يعكس"
      ]
     ],
     "explain": "Undo بيرجّع آخر أمر عملته (بيمسح أثره). اختصاره Ctrl+Z، وهو أهم زر لو غلطت."
    },
    {
     "n": "P2-3",
     "ls": "lower",
     "q": "What does the shortcut key Ctrl + S do in Microsoft Word?",
     "o": [
      "Saves the document",
      "Opens a document",
      "Closes the document",
      "Prints the document"
     ],
     "a": 0,
     "terms": [
      [
       "Ctrl + S",
       "اختصار الحفظ"
      ],
      [
       "open",
       "فتح"
      ],
      [
       "print",
       "طباعة"
      ]
     ],
     "explain": "Ctrl+S بيحفظ. الفتح Ctrl+O، والطباعة Ctrl+P، والإغلاق Ctrl+W."
    },
    {
     "n": "P2-4",
     "ls": "lower",
     "q": "Which feature allows you to see a preview of how your document will look when printed?",
     "o": [
      "Save As",
      "Print Preview",
      "Page Layout",
      "Mailings"
     ],
     "a": 1,
     "terms": [
      [
       "Print Preview",
       "معاينة الطباعة"
      ],
      [
       "print",
       "طباعة"
      ]
     ],
     "explain": "معاينة الطباعة بتوريك الصفحة زي ما هتطلع من الطابعة قبل ما تطبع، وتوفّر ورق وحبر."
    },
    {
     "n": "P2-5",
     "ls": "lower",
     "q": "What is the purpose of the \"Format Painter\" tool in Microsoft Word?",
     "o": [
      "To copy formatting from one section to another",
      "To apply background colors",
      "To insert tables",
      "To adjust page margins"
     ],
     "a": 0,
     "terms": [
      [
       "Format Painter",
       "ناسخ التنسيق"
      ],
      [
       "background color",
       "لون الخلفية"
      ],
      [
       "margins",
       "الهوامش"
      ]
     ],
     "explain": "Format Painter بينسخ التنسيق من نص أو فقرة وينقله لنص تاني. مش بيلوّن الخلفية ولا بيظبط الهوامش."
    },
    {
     "n": "P2-6",
     "ls": "lower",
     "q": "How can you change the page orientation of a document?",
     "o": [
      "Home &gt; Font",
      "Insert &gt; Page Break",
      "Layout &gt; Orientation",
      "View &gt; Orientation"
     ],
     "a": 2,
     "terms": [
      [
       "orientation",
       "اتجاه الصفحة"
      ],
      [
       "Portrait / Landscape",
       "طولي / عرضي"
      ],
      [
       "Layout tab",
       "تاب التخطيط"
      ]
     ],
     "explain": "الاتجاه في Layout > Orientation (اسم التاب في النسخ الجديدة Design/Layout). اتجاه الصفحة مش موجود في تاب View."
    },
    {
     "n": "P2-7",
     "ls": "lower",
     "q": "Which option is used to create a list with bullet points?",
     "o": [
      "Insert &gt; Bullet List",
      "Layout &gt; Bullets",
      "Home &gt; Bullets",
      "Review &gt; Bullets"
     ],
     "a": 2,
     "terms": [
      [
       "Bullets",
       "نقط تعداد"
      ],
      [
       "Home tab",
       "تاب هوم"
      ],
      [
       "list",
       "قائمة"
      ]
     ],
     "explain": "النقط والتعداد الرقمي في مجموعة Paragraph جوه تاب Home، مش في الإدراج ولا التخطيط."
    },
    {
     "n": "P2-8",
     "ls": "lower",
     "q": "Which feature can automatically correct common typing errors?",
     "o": [
      "Spell Check",
      "AutoCorrect",
      "Thesaurus",
      "WordArt"
     ],
     "a": 1,
     "terms": [
      [
       "AutoCorrect",
       "التصحيح التلقائي"
      ],
      [
       "Spell Check",
       "التدقيق الإملائي"
      ],
      [
       "Thesaurus",
       "المعجم / المرادفات"
      ]
     ],
     "explain": "AutoCorrect بيصلّح غلطات الكتابة الشائعة لوحده وانت بتكتب (زي teh ← the). Spell Check بيدوّر ويعلّم على الغلط بس."
    },
    {
     "n": "P2-9",
     "ls": "lower",
     "q": "What does the \"Track Changes\" feature do?",
     "o": [
      "Tracks modifications made to the document",
      "Tracks word count in the document",
      "Tracks the number of times the document is opened",
      "Tracks spelling errors"
     ],
     "a": 0,
     "terms": [
      [
       "Track Changes",
       "تتبع التعديلات"
      ],
      [
       "modifications",
       "التعديلات"
      ],
      [
       "revision",
       "مراجعة"
      ]
     ],
     "explain": "Track Changes بيسجّل كل تعديل (إضافة، حذف، تعليق) باسم صاحبه، عشان المراجع يشوف إيه اللي اتغير ويقبله أو يرفضه."
    },
    {
     "n": "P2-10",
     "ls": "lower",
     "q": "Which tab is used to insert a table into a document?",
     "o": [
      "Home",
      "Insert",
      "Design",
      "Layout"
     ],
     "a": 1,
     "terms": [
      [
       "Insert tab",
       "تاب إدراج"
      ],
      [
       "table",
       "جدول"
      ]
     ],
     "explain": "الجداول بتتضاف من Insert > Table. تاب Home للتنسيق، وDesign لشكل الجدول بعد ما يتعمل."
    },
    {
     "n": "P2-11",
     "ls": "lower",
     "q": "What does the Mail Merge feature allow you to do?",
     "o": [
      "Send emails directly from Word",
      "Merge two Word documents",
      "Create personalized letters or labels",
      "Encrypt documents for security"
     ],
     "a": 2,
     "terms": [
      [
       "Mail Merge",
       "دمج المراسلات"
      ],
      [
       "personalized letters",
       "خطابات مخصصة"
      ],
      [
       "labels",
       "ملصقات"
      ]
     ],
     "explain": "Mail Merge بياخد قايمة أسماء من مصدر بيانات (إكسل مثلًا) ويعمل نسخة لكل اسم: خطاب أو مظروف أو ملصق."
    },
    {
     "n": "P2-12",
     "ls": "lower",
     "q": "Which option is used to insert a watermark in a document?",
     "o": [
      "Layout &gt; Watermark",
      "Insert &gt; Watermark",
      "Design &gt; Watermark",
      "File &gt; Options"
     ],
     "a": 2,
     "terms": [
      [
       "watermark",
       "علامة مائية"
      ],
      [
       "Design tab",
       "تاب التصميم"
      ],
      [
       "Layout tab",
       "تاب التخطيط"
      ]
     ],
     "explain": "العلامة المائية (نص باهت في خلفية الصفحة) موجودة في Design > Watermark في النسخ الحديثة من وورد."
    },
    {
     "n": "P2-13",
     "ls": "lower",
     "q": "What is the function of the “Review” tab in Microsoft Word?",
     "o": [
      "To insert tables and charts",
      "To check spelling, grammar, and comments",
      "To format text",
      "To manage page layout"
     ],
     "a": 1,
     "terms": [
      [
       "Review tab",
       "تاب المراجعة"
      ],
      [
       "comments",
       "التعليقات"
      ],
      [
       "grammar",
       "القواعد"
      ]
     ],
     "explain": "تاب Review للمراجعة: تدقيق إملائي ونحوي، تعليقات، وتتبع تعديلات. مش للتنسيق ولا الجداول."
    },
    {
     "n": "P2-14",
     "ls": "lower",
     "q": "Which Microsoft Word view allows you to focus only on the text, hiding the ribbon and other distractions?",
     "o": [
      "Read Mode",
      "Print Layout",
      "Web Layout",
      "Outline"
     ],
     "a": 0,
     "terms": [
      [
       "Read Mode",
       "وضع القراءة"
      ],
      [
       "distractions",
       "المشتتات"
      ],
      [
       "Ribbon",
       "الشريط العلوي"
      ]
     ],
     "explain": "وضع القراءة بيخفي الريبون وأدوات التحرير ويسيب النص بس، مناسب للقراءة والمراجعة من غير ما تغلط وتعدّل."
    },
    {
     "n": "P2-15",
     "ls": "lower",
     "q": "How can you save a Microsoft Word document as a PDF?",
     "o": [
      "File &gt; Export &gt; Create PDF",
      "File &gt; Save As &gt; Choose PDF",
      "File &gt; Print &gt; Select PDF Printer",
      "All of the above"
     ],
     "a": 3,
     "terms": [
      [
       "Export",
       "تصدير"
      ],
      [
       "Save As",
       "حفظ باسم"
      ],
      [
       "PDF printer",
       "طابعة PDF افتراضية"
      ]
     ],
     "explain": "في أكتر من طريق للـPDF: Export، أو Save As وتختار PDF، أو تطبع على طابعة PDF. كلهم صح فالإجابة «كل ما سبق»."
    },
    {
     "n": "P2-16",
     "ls": "lower",
     "q": "What is the purpose of the \"References\" tab in Microsoft Word?",
     "o": [
      "To insert citations, footnotes, and bibliographies",
      "To manage page margins",
      "To apply text formatting",
      "To track document revisions"
     ],
     "a": 0,
     "terms": [
      [
       "References tab",
       "تاب المراجع"
      ],
      [
       "citations",
       "الاقتباسات"
      ],
      [
       "bibliography",
       "قائمة المصادر"
      ]
     ],
     "explain": "تاب References للاقتباسات والحواشي وقائمة المصادر. الهوامش في Layout، والتعديلات في Review."
    },
    {
     "n": "P2-17",
     "ls": "lower",
     "q": "What is the benefit of using Word templates?",
     "o": [
      "Automatically saves the document",
      "Provides predefined layouts and styles",
      "Protects the document from editing",
      "Removes all formatting"
     ],
     "a": 1,
     "terms": [
      [
       "template",
       "قالب"
      ],
      [
       "predefined layouts",
       "تخطيطات جاهزة"
      ],
      [
       "styles",
       "أنماط"
      ]
     ],
     "explain": "القالب بيديك تخطيط وأنماط جاهزة توفر وقت كبير في التقارير والسير الذاتية. مش بيحمي الملف ولا بيمسح التنسيق."
    }
   ]
  },
  {
   "id": "num",
   "num": "4",
   "name": "أنظمة الأعداد",
   "sub": "L4 · Number Systems",
   "note": "الأسئلة من ملف الأسئلة، ومفتاح الإجابة من ملف الموديل أنسر مدموج فيه، وكل رقم اتطابق.",
   "q": [
    {
     "n": "1",
     "ls": "lower",
     "q": "Which number system is based on the ten fingers of man?",
     "o": [
      "Binary",
      "Octal",
      "Decimal",
      "Hexadecimal"
     ],
     "a": 2,
     "terms": [
      [
       "number system",
       "نظام الأعداد"
      ],
      [
       "decimal",
       "عشري"
      ],
      [
       "binary",
       "ثنائي"
      ],
      [
       "octal",
       "ثماني"
      ]
     ],
     "explain": "العشري أساسه 10 لأن الإنسان عدّ على صوابع إيديه العشرة. عشان كده رمزه 10 أرقام من 0 لـ9."
    },
    {
     "n": "2",
     "ls": "lower",
     "q": "The numbers 0-9 used in the decimal system are known as:",
     "o": [
      "Roman numerals",
      "Arabic numerals",
      "Binary bits",
      "Hex digits"
     ],
     "a": 1,
     "terms": [
      [
       "Arabic numerals",
       "الأرقام العربية"
      ],
      [
       "Roman numerals",
       "الأرقام الرومانية"
      ],
      [
       "digit",
       "رقم"
      ]
     ],
     "explain": "الأرقام 0-9 اللي بنستخدمها كل يوم اسمها Arabic numerals، وهي اللي النظام العشري مبني عليها."
    },
    {
     "n": "3",
     "ls": "lower",
     "q": "What is the base (radix) of the Binary number system?",
     "o": [
      "10",
      "8",
      "16",
      "2"
     ],
     "a": 3,
     "terms": [
      [
       "base (radix)",
       "الأساس"
      ],
      [
       "binary",
       "ثنائي"
      ]
     ],
     "explain": "الثنائي أساسه 2 لأنه بيستخدم رمزين بس (0 و1). الأساس = عدد الرموز المتاحة في النظام."
    },
    {
     "n": "4",
     "ls": "lower",
     "q": "Which of the following symbols are used in the binary system?",
     "o": [
      "0 to 9",
      "0 and 1",
      "0 to 7",
      "0 to F"
     ],
     "a": 1,
     "terms": [
      [
       "symbols",
       "رموز"
      ],
      [
       "bit",
       "بت"
      ]
     ],
     "explain": "الثنائي فيه 0 و1 بس. كل رمز اسمه bit، وهو أصغر وحدة بيانات في الكمبيوتر."
    },
    {
     "n": "5",
     "ls": "lower",
     "q": "The Octal number system has a base of:",
     "o": [
      "2",
      "8",
      "10",
      "16"
     ],
     "a": 1,
     "terms": [
      [
       "octal",
       "ثماني"
      ],
      [
       "base",
       "الأساس"
      ]
     ],
     "explain": "الثماني أساسه 8، ورمزه من 0 لـ7. اسمه جاي من كلمة ثمانية."
    },
    {
     "n": "6",
     "ls": "lower",
     "q": "What are the symbols used in the Octal number system?",
     "o": [
      "0, 1",
      "0, 1, 2, 3, 4, 5, 6, 7",
      "0 to 9",
      "0 to F"
     ],
     "a": 1,
     "terms": [
      [
       "octal digits",
       "أرقام النظام الثماني"
      ],
      [
       "symbols",
       "رموز"
      ]
     ],
     "explain": "الثماني بيستخدم 8 رموز: 0 1 2 3 4 5 6 7. الرقم 8 نفسه مش موجود فيه، لأن الأساس 8 معناه نقفل عند 8 وننقل لخانة جديدة."
    },
    {
     "n": "7",
     "ls": "lower",
     "q": "The Hexadecimal system uses a base or radix of:",
     "o": [
      "2",
      "8",
      "10",
      "16"
     ],
     "a": 3,
     "terms": [
      [
       "hexadecimal",
       "سادس عشري"
      ],
      [
       "base",
       "الأساس"
      ]
     ],
     "explain": "السادس عشري أساسه 16، عشان كده بيستخدم 0-9 وكمان A-F عشان يكمّل الـ16 رمز."
    },
    {
     "n": "8",
     "ls": "lower",
     "q": "In Hexadecimal, which letter represents the decimal value 10?",
     "o": [
      "B",
      "A",
      "C",
      "F"
     ],
     "a": 1,
     "terms": [
      [
       "hex digit",
       "رقم سادس عشري"
      ],
      [
       "A",
       "عشرة"
      ]
     ],
     "explain": "في السادس عشري: A = 10، B = 11، C = 12، D = 13، E = 14، F = 15. ابدأ العد من A = 10."
    },
    {
     "n": "9",
     "ls": "lower",
     "q": "In Hexadecimal, the letter 'F' represents the decimal value:",
     "o": [
      "10",
      "12",
      "14",
      "15"
     ],
     "a": 3,
     "terms": [
      [
       "F",
       "خمستاشر"
      ],
      [
       "hexadecimal",
       "سادس عشري"
      ]
     ],
     "explain": "F هو آخر رمز في السادس عشري وقيمته 15، لأن العد بيكمل من 0 لـ15 (16 رمز)."
    },
    {
     "n": "10",
     "ls": "lower",
     "q": "A decimal integer is defined as a string of decimal digits, while a decimal fraction includes an embedded:",
     "o": [
      "Binary bit",
      "Decimal point",
      "Octal digit",
      "Hex letter"
     ],
     "a": 1,
     "terms": [
      [
       "decimal integer",
       "عدد صحيح عشري"
      ],
      [
       "decimal fraction",
       "كسر عشري"
      ],
      [
       "decimal point",
       "الفاصلة العشرية"
      ]
     ],
     "explain": "العدد الصحيح أرقام من غير فاصلة. الكسر العشري فيه فاصلة عشرية بتفصل الجزء الصحيح عن الكسر."
    },
    {
     "n": "11",
     "ls": "lower",
     "q": "What is the decimal equivalent of 101<sub>2</sub>?",
     "o": [
      "3",
      "5",
      "7",
      "10"
     ],
     "a": 1,
     "terms": [
      [
       "binary to decimal",
       "تحويل من ثنائي لعشري"
      ],
      [
       "power of 2",
       "قوة الاثنين"
      ]
     ],
     "explain": "101₂ = 1×4 + 0×2 + 1×1 = 5. اضرب كل خانة في 2 أس مكانها واجمع من اليمين."
    },
    {
     "n": "12",
     "ls": "lower",
     "q": "Convert 1101<sub>2</sub> to decimal.",
     "o": [
      "11",
      "12",
      "13",
      "15"
     ],
     "a": 2,
     "terms": [
      [
       "convert",
       "تحويل"
      ],
      [
       "place value",
       "قيمة الخانة"
      ]
     ],
     "explain": "1101₂ = 8+4+0+1 = 13. الخانات من اليمين: 1، 2، 4، 8."
    },
    {
     "n": "13",
     "ls": "lower",
     "q": "The binary fraction 0.101<sub>2</sub> is equal to which decimal value?",
     "o": [
      "0.5",
      "0.25",
      "0.625",
      "0.75"
     ],
     "a": 2,
     "terms": [
      [
       "binary fraction",
       "كسر ثنائي"
      ],
      [
       "negative power",
       "قوة سالبة"
      ]
     ],
     "explain": "0.101₂ = 1/2 + 0/4 + 1/8 = 0.5 + 0.125 = 0.625. خانات الكسر قواها سالبة: 0.5، 0.25، 0.125."
    },
    {
     "n": "14",
     "ls": "lower",
     "q": "What is the decimal equivalent of 101.101<sub>2</sub>?",
     "o": [
      "5.125",
      "5.5",
      "5.625",
      "6.625"
     ],
     "a": 2,
     "terms": [
      [
       "mixed number",
       "عدد مركّب (صحيح وكسر)"
      ],
      [
       "binary",
       "ثنائي"
      ]
     ],
     "explain": "101.101₂: الجزء الصحيح 101 = 5، والكسر 0.101 = 0.625، فالمجموع 5.625."
    },
    {
     "n": "15",
     "ls": "lower",
     "q": "To convert a decimal whole number to another base, you should:",
     "o": [
      "Multiply by the base",
      "Subtract the base",
      "Divide repeatedly by the base",
      "Add the base powers"
     ],
     "a": 2,
     "terms": [
      [
       "remainder method",
       "طريقة الباقي"
      ],
      [
       "divide",
       "قسمة"
      ]
     ],
     "explain": "من عشري لأي أساس: اقسم على الأساس وكرر القسمة على الناتج، وكل مرة خد الباقي. الضرب بيتستخدم في الكسور بس."
    },
    {
     "n": "16",
     "ls": "lower",
     "q": "In the \"remainder method\" for decimal to binary conversion, remainders are written in:",
     "o": [
      "Alphabetical order",
      "Reverse order",
      "Random order",
      "Ascending order"
     ],
     "a": 1,
     "terms": [
      [
       "remainder",
       "الباقي"
      ],
      [
       "reverse order",
       "ترتيب معكوس"
      ]
     ],
     "explain": "الباقي الأول هو آخر رقم (الخانة الأقل قيمة)، عشان كده بتقرأ البواقي من تحت لفوق = ترتيب معكوس."
    },
    {
     "n": "17",
     "ls": "lower",
     "q": "What is the binary equivalent of 27?",
     "o": [
      "11011<sub>2</sub>",
      "10111<sub>2</sub>",
      "11100<sub>2</sub>",
      "10011<sub>2</sub>"
     ],
     "a": 0,
     "terms": [
      [
       "27 in binary",
       "٢٧ بالنظام الثنائي"
      ],
      [
       "division",
       "قسمة"
      ]
     ],
     "explain": "27 ÷ 2 = 13 باقي 1، 13÷2=6 باقي 1، 6÷2=3 باقي 0، 3÷2=1 باقي 1، 1÷2=0 باقي 1 → تقرأ من تحت لفوق: 11011."
    },
    {
     "n": "18",
     "ls": "lower",
     "q": "Convert the decimal fraction 0.375 to binary.",
     "o": [
      "0.101<sub>2</sub>",
      "0.111<sub>2</sub>",
      "0.011<sub>2</sub>",
      "0.110<sub>2</sub>"
     ],
     "a": 2,
     "terms": [
      [
       "decimal fraction",
       "كسر عشري"
      ],
      [
       "multiply",
       "ضرب"
      ]
     ],
     "explain": "0.375×2 = 0.75 → 0، 0.75×2 = 1.5 → 1، 0.5×2 = 1.0 → 1. الأرقام بالترتيب: 0.011₂ (اتأكد: 0.25+0.125 = 0.375)."
    },
    {
     "n": "21",
     "ls": "lower",
     "q": "How many bits are used to represent a single Octal digit?",
     "o": [
      "2 bits",
      "3 bits",
      "4 bits",
      "8 bits"
     ],
     "a": 1,
     "terms": [
      [
       "bit",
       "بت"
      ],
      [
       "octal digit",
       "رقم ثماني"
      ]
     ],
     "explain": "كل رقم ثماني بيمثله 3 بت، لأن 2 أس 3 = 8 = عدد رموز النظام الثماني."
    },
    {
     "n": "22",
     "ls": "lower",
     "q": "What is the 3-bit binary equivalent of the Octal digit 7?",
     "o": [
      "100",
      "110",
      "111",
      "101"
     ],
     "a": 2,
     "terms": [
      [
       "3-bit",
       "ثلاث بتات"
      ],
      [
       "octal 7",
       "الرقم ٧ ثماني"
      ]
     ],
     "explain": "7 = 4+2+1 = 111₂. أي رقم ثماني بيتحوّل لثلاث بتات بالظبط، و7 هي أكبر رقم فبتطلع 111."
    },
    {
     "n": "23",
     "ls": "lower",
     "q": "Convert 45<sub>8</sub> to binary.",
     "o": [
      "100101<sub>2</sub>",
      "101100<sub>2</sub>",
      "111001<sub>2</sub>",
      "100111<sub>2</sub>"
     ],
     "a": 0,
     "terms": [
      [
       "octal to binary",
       "من ثماني لثنائي"
      ],
      [
       "grouping",
       "تجميع"
      ]
     ],
     "explain": "45₈: الـ4 = 100 والـ5 = 101، فالناتج 100101₂. كل رقم ثماني بيتحوّل لوحده لثلاث بتات."
    },
    {
     "n": "24",
     "ls": "lower",
     "q": "To convert binary to octal, bits are grouped in:",
     "o": [
      "Twos",
      "Threes",
      "Fours",
      "Eights"
     ],
     "a": 1,
     "terms": [
      [
       "binary to octal",
       "من ثنائي لثماني"
      ],
      [
       "group of three",
       "مجموعة من ثلاثة"
      ]
     ],
     "explain": "لأن كل رقم ثماني = 3 بت، بتقسّم البتات لمجموعات تلاتة من اليمين، ولو ناقص بتات تكمّل أصفار على الشمال."
    },
    {
     "n": "25",
     "ls": "lower",
     "q": "Convert 10110111<sub>2</sub> to Octal.",
     "o": [
      "257<sub>8</sub>",
      "267<sub>8</sub>",
      "367<sub>8</sub>",
      "157<sub>8</sub>"
     ],
     "a": 1,
     "d": "السؤال في الملف فيه كلام زيادة من نسخ ولصق، اتشال والسياق زي ما هو.",
     "terms": [
      [
       "binary to octal",
       "تحويل لثماني"
      ],
      [
       "grouping",
       "تجميع"
      ]
     ],
     "explain": "10110111 → 010 110 111 → 2 6 7 = 267₈. من اليمين: 111=7، 110=6، 010=2."
    },
    {
     "n": "26",
     "ls": "lower",
     "q": "What is the 3-bit binary for Octal 0?",
     "o": [
      "000",
      "001",
      "010",
      "100"
     ],
     "a": 0,
     "terms": [
      [
       "zero",
       "صفر"
      ],
      [
       "3-bit",
       "ثلاث بتات"
      ]
     ],
     "explain": "الصفر في أي نظام بيتكتب 000 في التمثيل الثلاثي. أي رقم ثماني تاني بيبدأ من 001."
    },
    {
     "n": "27",
     "ls": "lower",
     "q": "When converting decimal fractions to octal, you multiply by:",
     "o": [
      "2",
      "16",
      "8",
      "10"
     ],
     "a": 2,
     "terms": [
      [
       "decimal fraction to octal",
       "كسر عشري لثماني"
      ],
      [
       "multiply",
       "ضرب"
      ]
     ],
     "explain": "الكسر بيتحوّل بالضرب في أساس النظام المطلوب، وهو هنا 8. الجزء الصحيح من الناتج هو الرقم، والباقي العشري تكمّل بيه."
    },
    {
     "n": "31",
     "ls": "lower",
     "q": "How many bits represent one Hexadecimal digit?",
     "o": [
      "2",
      "3",
      "4",
      "16"
     ],
     "a": 2,
     "terms": [
      [
       "hex digit",
       "رقم سادس عشري"
      ],
      [
       "4 bits",
       "أربع بتات"
      ]
     ],
     "explain": "كل رقم سادس عشري = 4 بت، لأن 2 أس 4 = 16. عشان كده التحويل بينهم سهل: كل 4 بتات = رقم hex."
    },
    {
     "n": "32",
     "ls": "lower",
     "q": "Convert 101110110010011<sub>2</sub> to Hexadecimal.",
     "o": [
      "5D93<sub>16</sub>",
      "A3C1<sub>16</sub>",
      "5E93<sub>16</sub>",
      "B923<sub>16</sub>"
     ],
     "a": 0,
     "d": "مفتاح الإجابة مكتوب فيه <bdi>d) 5D93</bdi>، لكن <bdi>5D93</bdi> هو الاختيار <bdi>a</bdi> في ورقة الأسئلة، والتحويل فعلًا بيطلع <bdi>5D93</bdi>. فالإجابة الصح هنا <bdi>a</bdi>.",
     "terms": [
      [
       "binary to hex",
       "من ثنائي لسادس عشري"
      ],
      [
       "nibble",
       "أربع بتات"
      ]
     ],
     "explain": "101110110010011 → 0101 1101 1001 0011 = 5 D 9 3 = 5D93₁₆. قسّم من اليمين 4 بتات 4 بتات."
    },
    {
     "n": "33",
     "ls": "lower",
     "q": "The Hexadecimal value 'D' corresponds to which decimal number?",
     "o": [
      "11",
      "12",
      "13",
      "14"
     ],
     "a": 2,
     "terms": [
      [
       "D",
       "ثلاثتاشر"
      ],
      [
       "hexadecimal",
       "سادس عشري"
      ]
     ],
     "explain": "A=10، B=11، C=12، D=13. عدّ من A = 10 لحد D = 13."
    },
    {
     "n": "34",
     "ls": "lower",
     "q": "What is the binary equivalent of Hex 'A'?",
     "o": [
      "1001",
      "1010",
      "1100",
      "1111"
     ],
     "a": 1,
     "terms": [
      [
       "A in binary",
       "حرف A ثنائي"
      ],
      [
       "4-bit",
       "أربع بتات"
      ]
     ],
     "explain": "A = 10 = 1010₂. في السادس عشري دايمًا 4 بتات: 8+2 = 10."
    },
    {
     "n": "35",
     "ls": "lower",
     "q": "Convert 7D.B<sub>16</sub> to Octal.",
     "o": [
      "175.54<sub>8</sub>",
      "125.44<sub>8</sub>",
      "713.11<sub>8</sub>",
      "205.54<sub>8</sub>"
     ],
     "a": 0,
     "terms": [
      [
       "hex to octal",
       "من سادس عشري لثماني"
      ],
      [
       "fraction conversion",
       "تحويل الكسور"
      ]
     ],
     "explain": "7D.B: الجزء الصحيح 0111 1101 = 001 111 101 = 175₈، والكسر B = 1011 → 101 100 = .54. الناتج 175.54₈."
    },
    {
     "n": "36",
     "ls": "lower",
     "q": "The Hexadecimal value 'C' is equal to which binary string?",
     "o": [
      "1011",
      "1100",
      "1101",
      "1110"
     ],
     "a": 1,
     "terms": [
      [
       "C",
       "اتناشر"
      ],
      [
       "binary",
       "ثنائي"
      ]
     ],
     "explain": "C = 12 = 1100₂ (8+4). في السادس عشري كل حرف بيتمثّل بـ4 بتات."
    },
    {
     "n": "37",
     "ls": "lower",
     "q": "What is the base of the Hexadecimal system?",
     "o": [
      "6",
      "8",
      "10",
      "16"
     ],
     "a": 3,
     "terms": [
      [
       "hexadecimal",
       "سادس عشري"
      ],
      [
       "base",
       "الأساس"
      ]
     ],
     "explain": "أساس السادس عشري 16: عشرة أرقام (0-9) وستة حروف (A-F)."
    }
   ]
  },
  {
   "id": "ppt",
   "num": "5",
   "name": "Microsoft PowerPoint",
   "sub": "L5 · Microsoft PowerPoint",
   "note": "بنك أسئلة بإجاباته. الملف ناقص فيه أرقام 6 و38 و46، فمفيش أسئلة بيها.",
   "q": [
    {
     "n": "1",
     "ls": "lower",
     "q": "When PowerPoint is already running, which menu path creates a new blank presentation?",
     "o": [
      "Insert menu -&gt; New Slide -&gt; Blank Presentation",
      "File menu -&gt; New -&gt; Blank Presentation",
      "View menu -&gt; New -&gt; Blank Presentation",
      "Format menu -&gt; Apply Design Template"
     ],
     "a": 1,
     "terms": [
      [
       "blank presentation",
       "عرض تقديمي فاضي"
      ],
      [
       "File menu",
       "قائمة ملف"
      ],
      [
       "menu path",
       "مسار القائمة"
      ]
     ],
     "explain": "الملف الجديد بيتعمل من قائمة File ← New ← Blank Presentation. الإدراج بضيف سلايد جوه عرض موجود، مش عرض جديد."
    },
    {
     "n": "2",
     "ls": "lower",
     "q": "In the New Slide dialog box, which layout is selected in the preview area?",
     "o": [
      "2 Column Text",
      "Title Slide",
      "Bulleted List",
      "Organization Chart"
     ],
     "a": 1,
     "terms": [
      [
       "Title Slide",
       "سلايد العنوان"
      ],
      [
       "layout",
       "تخطيط"
      ],
      [
       "preview area",
       "منطقة المعاينة"
      ]
     ],
     "explain": "أول سلايد في العرض الافتراضي تخطيطه Title Slide: مكان للعنوان ومكان للعنوان الفرعي."
    },
    {
     "n": "3",
     "ls": "lower",
     "q": "What is the sequence of actions to modify an existing slide's layout using the context menu?",
     "o": [
      "Double-click slide -&gt; Page Setup -&gt; Select layout -&gt; OK",
      "Right-click slide -&gt; Slide Layout... -&gt; Select layout -&gt; Apply",
      "Right-click slide -&gt; Background... -&gt; Select layout -&gt; OK",
      "File -&gt; Slide Layout... -&gt; Select layout -&gt; Apply"
     ],
     "a": 1,
     "terms": [
      [
       "Slide Layout",
       "تخطيط السلايد"
      ],
      [
       "right-click",
       "الزر الأيمن"
      ],
      [
       "Apply",
       "تطبيق"
      ]
     ],
     "explain": "تغيير التخطيط بيتعمل من قائمة الزر الأيمن على السلايد ← Slide Layout ← اختار ← Apply. Page Setup لإعدادات الورقة مش التخطيط."
    },
    {
     "n": "4",
     "ls": "lower",
     "q": "When adding text to a standard slide, where do you click to enter the first bullet point?",
     "o": [
      "Click to add title",
      "Click to add notes",
      "Click to add text",
      "Click to add subtitle"
     ],
     "a": 2,
     "terms": [
      [
       "Click to add text",
       "اضغط لإضافة نص"
      ],
      [
       "bullet point",
       "نقطة تعداد"
      ],
      [
       "placeholder",
       "مكان محجوز"
      ]
     ],
     "explain": "مكان النص العادي في السلايد مكتوب عليه «Click to add text». «Click to add title» للعنوان، و«notes» للملاحظات اللي تحت."
    },
    {
     "n": "5",
     "ls": "lower",
     "q": "Which toolbar contains the Insert Clip Art icon for adding an image from an image library?",
     "o": [
      "Standard toolbar",
      "Formatting toolbar",
      "Drawing toolbar",
      "Animation Effects toolbar"
     ],
     "a": 2,
     "terms": [
      [
       "Drawing toolbar",
       "شريط الرسم"
      ],
      [
       "Clip Art",
       "صور جاهزة"
      ],
      [
       "Standard toolbar",
       "الشريط القياسي"
      ]
     ],
     "explain": "في نسخ البوربوينت القديمة كان زر إدراج الصور الجاهزة (Clip Art) موجود في شريط الرسم (Drawing)."
    },
    {
     "n": "7",
     "ls": "lower",
     "q": "In the Insert ClipArt dialog, which category of clips is currently displayed under the Pictures tab?",
     "o": [
      "Nature",
      "Animals",
      "Business",
      "Technology"
     ],
     "a": 1,
     "terms": [
      [
       "Insert ClipArt",
       "إدراج صور جاهزة"
      ],
      [
       "category",
       "تصنيف"
      ],
      [
       "Pictures tab",
       "تاب الصور"
      ]
     ],
     "explain": "الإجابة من صورة الشاشة في المحاضرة: التصنيف المفتوح في تاب Pictures هو Animals."
    },
    {
     "n": "8",
     "ls": "lower",
     "q": "What file extension is shown in the 'Files of type' box of the Apply Design Template dialog?",
     "o": [
      ".ppt",
      ".pot",
      ".pps",
      ".doc"
     ],
     "a": 1,
     "terms": [
      [
       "Design Template",
       "قالب التصميم"
      ],
      [
       "file extension",
       "امتداد الملف"
      ],
      [
       "Files of type",
       "نوع الملفات"
      ]
     ],
     "explain": "قوالب التصميم امتدادها .pot، مش .ppt (اللي هو عرض عادي) ولا .pps (عرض بينعرض لوحده)."
    },
    {
     "n": "9",
     "ls": "lower",
     "q": "Which menu and command to duplicate a slide, along with the keyboard shortcut Ctrl+M for New Slide?",
     "o": [
      "Edit menu -&gt; Duplicate Slide",
      "Insert menu -&gt; Duplicate Slide",
      "Slide Show menu -&gt; Duplicate Slide",
      "Format menu -&gt; Duplicate Slide"
     ],
     "a": 1,
     "terms": [
      [
       "Duplicate Slide",
       "تكرار السلايد"
      ],
      [
       "Insert menu",
       "قائمة إدراج"
      ],
      [
       "Ctrl + M",
       "اختصار سلايد جديد"
      ]
     ],
     "explain": "تكرار السلايد من قائمة Insert ← Duplicate Slide. Ctrl+M بيعمل سلايد جديد فاضي مش نسخة من الحالي."
    },
    {
     "n": "10",
     "ls": "lower",
     "q": "Which view does the lecture specify for dragging and dropping slides to reorder them or pressing Delete to remove them?",
     "o": [
      "Outline View",
      "Slide View",
      "Slide Sorter view",
      "Slide Show View"
     ],
     "a": 2,
     "terms": [
      [
       "Slide Sorter view",
       "عرض مُرتِّب السلايدات"
      ],
      [
       "reorder",
       "إعادة الترتيب"
      ],
      [
       "drag and drop",
       "سحب وإفلات"
      ]
     ],
     "explain": "Slide Sorter بيعرض كل السلايدات صغيرة جنب بعض، فتقدر تسحب وتفلت لترتيبهم أو تحدد وتدوس Delete تحذف."
    },
    {
     "n": "11",
     "ls": "lower",
     "q": "When you select the Line icon from the Drawing toolbar, what happens to the mouse pointer over the slide?",
     "o": [
      "It becomes a hand pointer",
      "It becomes a cross-hair pointer",
      "It becomes an I-beam cursor",
      "It becomes a four-headed arrow"
     ],
     "a": 1,
     "terms": [
      [
       "cross-hair pointer",
       "مؤشر على شكل تقاطع"
      ],
      [
       "Line icon",
       "أيقونة الخط"
      ],
      [
       "I-beam",
       "مؤشر كتابة"
      ]
     ],
     "explain": "لما تختار أداة الخط، المؤشر بيتحول لعلامة زائد (cross-hair) عشان ترسم الخط من نقطة لنقطة بدقة."
    },
    {
     "n": "12",
     "ls": "lower",
     "q": "how do you open the Format AutoShape dialog box to change a line's color or modify its width?",
     "o": [
      "Right-click the line and select Slide Layout",
      "Click the line, then double-click it",
      "Select the line and press Ctrl+M",
      "Click File -&gt; Page Setup"
     ],
     "a": 1,
     "terms": [
      [
       "Format AutoShape",
       "تنسيق الشكل التلقائي"
      ],
      [
       "double-click",
       "دبل كليك"
      ],
      [
       "line color",
       "لون الخط"
      ]
     ],
     "explain": "تحدد الخط الأول (كليك)، وبعدين دبل كليك عليه، فيفتح مربع Format AutoShape اللي فيه اللون والسُمك والنوع."
    },
    {
     "n": "13",
     "ls": "lower",
     "q": "In the Format AutoShape dialog, which property controls line thickness and is shown set to 0.75 pt?",
     "o": [
      "Style",
      "Dashed",
      "Weight",
      "Connector"
     ],
     "a": 2,
     "terms": [
      [
       "Weight",
       "سُمك الخط"
      ],
      [
       "Dashed",
       "متقطّع"
      ],
      [
       "Style",
       "نمط"
      ]
     ],
     "explain": "Weight هو سُمك الخط (زي 0.75 pt). Style نوع الخط، وDashed بيخليه متقطّع."
    },
    {
     "n": "14",
     "ls": "lower",
     "q": "Which sub-menu items are visible under AutoShapes -&gt; Lines in the screenshot?",
     "o": [
      "Lines, Connectors, Basic Shapes, Block Arrows, Flowchart",
      "Line, Arrow, Double Arrow, Curve, Freeform, Scribble",
      "Rectangle, Oval, Triangle, Diamond, Hexagon",
      "Left Arrow, Right Arrow, Up Arrow, Down Arrow"
     ],
     "a": 1,
     "terms": [
      [
       "AutoShapes",
       "الأشكال التلقائية"
      ],
      [
       "Freeform",
       "شكل حر"
      ],
      [
       "Scribble",
       "رسم حر بالماوس"
      ]
     ],
     "explain": "قايمة AutoShapes ← Lines فيها: Line وArrow وDouble Arrow وCurve وFreeform وScribble. المستطيلات والأشكال الهندسية في Basic Shapes."
    },
    {
     "n": "15",
     "ls": "lower",
     "q": "which path accesses Flip Horizontal and Flip Vertical for a selected drawn object?",
     "o": [
      "Format menu -&gt; Rotate or Flip",
      "Draw button -&gt; Rotate or Flip",
      "Insert menu -&gt; Picture -&gt; Rotate",
      "View menu -&gt; Toolbars -&gt; Rotate"
     ],
     "a": 1,
     "terms": [
      [
       "Flip Horizontal",
       "قلب أفقي"
      ],
      [
       "Rotate or Flip",
       "تدوير أو قلب"
      ],
      [
       "Draw button",
       "زر الرسم"
      ]
     ],
     "explain": "القلب الأفقي والرأسي موجودين تحت زر Draw ← Rotate or Flip، مش في قائمة Format ولا Insert."
    },
    {
     "n": "16",
     "ls": "lower",
     "q": "Which of the following is listed in the 'Slides sized for' dropdown of the Page Setup dialog?",
     "o": [
      "On-screen Show",
      "Legal Paper (8.5x14 in)",
      "A3 Paper (297x420 mm)",
      "Widescreen (16:9)"
     ],
     "a": 0,
     "terms": [
      [
       "Page Setup",
       "إعداد الصفحة"
      ],
      [
       "On-screen Show",
       "عرض على الشاشة"
      ],
      [
       "Slides sized for",
       "مقاس السلايد"
      ]
     ],
     "explain": "خيارات مقاس السلايد في البوربوينت القديم: On-screen Show وLetter وA4 و35mm وCustom. الـWidescreen والأحجام الحديثة مش موجودة في القايمة دي."
    },
    {
     "n": "17",
     "ls": "lower",
     "q": "In the Page Setup dialog, what are the Width and Height values in inches for On-screen Show?",
     "o": [
      "Width 11 and Height 8.5",
      "Width 10 and Height 7.5",
      "Width 8.5 and Height 11",
      "Width 13.33 and Height 7.5"
     ],
     "a": 1,
     "terms": [
      [
       "Width",
       "العرض"
      ],
      [
       "Height",
       "الارتفاع"
      ],
      [
       "inch",
       "بوصة"
      ]
     ],
     "explain": "العرض على الشاشة مقاسه 10 × 7.5 بوصة (نسبة 4:3). لو مقلوب (11 × 8.5) ده مقاس ورقة A4 طولي مش السلايد."
    },
    {
     "n": "18",
     "ls": "lower",
     "q": "In the Page Setup dialog, how are Slides versus Notes, handouts &amp; outline?",
     "o": [
      "Both are set to Portrait",
      "Both are set to Landscape",
      "Slides Landscape; Notes, handouts &amp; outline Portrait",
      "Slides Portrait; Notes, handouts &amp; outline Landscape"
     ],
     "a": 2,
     "terms": [
      [
       "Landscape",
       "عرضي"
      ],
      [
       "Portrait",
       "طولي"
      ],
      [
       "handouts",
       "مطبوعات التسليم"
      ]
     ],
     "explain": "السلايدات بتتعمل عرضي (Landscape) لأنها بتتعرض على شاشة، والملاحظات والمطبوعات طولي (Portrait) لأنها ورق مكتوب."
    },
    {
     "n": "19",
     "ls": "lower",
     "q": "which view should you make sure you are in to add presenter notes in the 'Click to add notes' area?",
     "o": [
      "Slide Sorter View",
      "Slide Show View",
      "Normal View",
      "Outline View"
     ],
     "a": 2,
     "terms": [
      [
       "Normal View",
       "العرض العادي"
      ],
      [
       "presenter notes",
       "ملاحظات المُحاضر"
      ],
      [
       "Slide Sorter",
       "مرتّب السلايدات"
      ]
     ],
     "explain": "منطقة «Click to add notes» تحت السلايد ظاهرة في العرض العادي (Normal)، وهو الوضع اللي بتكتب فيه السلايد والملاحظات."
    },
    {
     "n": "20",
     "ls": "lower",
     "q": "how can you display a hidden slide during a slide show?",
     "o": [
      "Press Esc and double-click the slide",
      "Right-click preceding slide -&gt; Go -&gt; Hidden Slide, or press H",
      "Press Ctrl+H on the keyboard",
      "Click the Slide Sorter icon at the bottom left"
     ],
     "a": 1,
     "terms": [
      [
       "hidden slide",
       "سلايد مخفي"
      ],
      [
       "Slide Show",
       "عرض الشرائح"
      ],
      [
       "press H",
       "دوس H"
      ]
     ],
     "explain": "السلايد المخفي مابيظهرش في العرض، ولو عايز تعرضه: زر يمين على السلايد اللي قبله ← Go ← Hidden Slide، أو دوس H."
    },
    {
     "n": "21",
     "ls": "lower",
     "q": "Which presentation graphics programs alongside Microsoft PowerPoint?",
     "o": [
      "Adobe InDesign, QuarkXPress, Microsoft Publisher",
      "OpenOffice Impress, Apple Keynote, Google Slides",
      "CorelDRAW, Adobe Illustrator, Photoshop",
      "Microsoft Word, Excel, Access"
     ],
     "a": 1,
     "terms": [
      [
       "OpenOffice Impress",
       "أوبن أوفيس إمبريس"
      ],
      [
       "Keynote",
       "كينوت (أبل)"
      ],
      [
       "presentation graphics",
       "برامج العروض"
      ]
     ],
     "explain": "برامج العروض التقديمية المنافسة: Impress وKeynote وGoogle Slides. الباقي برامج تصميم جرافيك أو برامج مكتبية تانية."
    },
    {
     "n": "22",
     "ls": "lower",
     "q": "which feature is defined as built-in sets of colors, fonts, and effects that can be quickly applied to an entire presentation?",
     "o": [
      "Templates",
      "Animation",
      "Document Theme",
      "Slide Transition"
     ],
     "a": 2,
     "terms": [
      [
       "Document Theme",
       "سمة المستند"
      ],
      [
       "transition",
       "انتقال بين السلايدات"
      ],
      [
       "effects",
       "مؤثرات"
      ]
     ],
     "explain": "السمة (Theme) مجموعة ألوان وخطوط ومؤثرات جاهزة بتتطبق على العرض كله بضغطة. القالب (Template) ملف كامل بتخطيطاته."
    },
    {
     "n": "23",
     "ls": "lower",
     "q": "what does the lecture state about previewing a presentation before printing?",
     "o": [
      "Click the Print Preview icon on the Standard toolbar",
      "There is no Print Preview icon; use Slide Show to preview on screen",
      "Open File -&gt; Print Preview from the menu bar",
      "Switch to Outline View to preview printed colors"
     ],
     "a": 1,
     "terms": [
      [
       "Print Preview",
       "معاينة الطباعة"
      ],
      [
       "Slide Show",
       "عرض الشرائح"
      ]
     ],
     "explain": "المحاضرة بتقول مفيش زر معاينة طباعة في البوربوينت؛ المعاينة بتبقى بعرض الشرائح (Slide Show) على الشاشة قبل الطباعة."
    },
    {
     "n": "24",
     "ls": "lower",
     "q": "In the Print dialog box, what is 'Slides per page' set to under Handouts?",
     "o": [
      "2",
      "3",
      "6",
      "9"
     ],
     "a": 2,
     "terms": [
      [
       "Slides per page",
       "عدد السلايدات في الصفحة"
      ],
      [
       "Handouts",
       "مطبوعات التسليم"
      ],
      [
       "Print dialog",
       "نافذة الطباعة"
      ]
     ],
     "explain": "في خيار Handouts جوه الطباعة، عدد السلايدات في الصفحة محدد 6، وده أشهر اختيار لأنه موفّر للورق ومقروء."
    },
    {
     "n": "25",
     "ls": "lower",
     "q": "Which of the following is an option under the 'Print what' section of the Print dialog box?",
     "o": [
      "Slide Master",
      "Notes Pages",
      "Animation Effects",
      "Design Templates"
     ],
     "a": 1,
     "terms": [
      [
       "Print what",
       "اطبع إيه"
      ],
      [
       "Notes Pages",
       "صفحات الملاحظات"
      ],
      [
       "Slide Master",
       "السلايد الرئيسي"
      ]
     ],
     "explain": "خيارات «Print what» هي: Slides وHandouts وNotes Pages وOutline View. Notes Pages بتطبع السلايد ومعاها ملاحظات المحاضر."
    },
    {
     "n": "26",
     "ls": "lower",
     "q": "Which animation effect among the preset animation effects for slide shows?",
     "o": [
      "Blinds Horizontal",
      "Checkerboard Across",
      "Typewriter Text Effect",
      "Cover Down"
     ],
     "a": 2,
     "terms": [
      [
       "preset animation",
       "حركة جاهزة"
      ],
      [
       "Typewriter Text",
       "مؤثر الآلة الكاتبة"
      ],
      [
       "Blinds",
       "ستائر"
      ]
     ],
     "explain": "المؤثرات الجاهزة للنصوص زي Typewriter Text. Blinds وCheckerboard وCover دي انتقالات بين السلايدات (Transitions) مش حركات نص."
    },
    {
     "n": "27",
     "ls": "lower",
     "q": "what menu path displays the Animation Effects toolbar?",
     "o": [
      "Slide Show -&gt; Custom Animation -&gt; Toolbar",
      "View -&gt; Toolbars -&gt; Animation Effects",
      "Insert -&gt; Movies and Sounds -&gt; Animation",
      "Format -&gt; Slide Design -&gt; Animation Effects"
     ],
     "a": 1,
     "terms": [
      [
       "Animation Effects toolbar",
       "شريط مؤثرات الحركة"
      ],
      [
       "View menu",
       "قائمة عرض"
      ],
      [
       "Toolbars",
       "أشرطة الأدوات"
      ]
     ],
     "explain": "أشرطة الأدوات كلها بتظهر من View ← Toolbars، ومنها Animation Effects. مش من قائمة Slide Show."
    },
    {
     "n": "28",
     "ls": "lower",
     "q": "how do you change an existing preset animation effect on an item?",
     "o": [
      "Delete the item and reinsert it",
      "Select the item and pick another effect on the Animation Effects toolbar",
      "Right-click the slide and choose Slide Layout",
      "Open File -&gt; Page Setup and change the effect"
     ],
     "a": 1,
     "terms": [
      [
       "preset effect",
       "مؤثر جاهز"
      ],
      [
       "select",
       "تحديد"
      ]
     ],
     "explain": "عشان تغيّر مؤثر موجود: حدّد العنصر، وبعدين اختار مؤثر تاني من شريط Animation Effects. مش محتاج تحذفه وترجع تحطه."
    },
    {
     "n": "29",
     "ls": "lower",
     "q": "What is the purpose of slide show transitions?",
     "o": [
      "To animate individual bullet points inside a text box",
      "To determine how one slide moves or blends into the next slide",
      "To change the color scheme of the master slide",
      "To hide selected slides from the audience"
     ],
     "a": 1,
     "terms": [
      [
       "transition",
       "انتقال"
      ],
      [
       "slide",
       "سلايد"
      ],
      [
       "blend",
       "اندماج"
      ]
     ],
     "explain": "الـTransition بيتحكم في إزاي السلايد بتدخل وتظهر بعد اللي قبلها. تحريك النقط جوه السلايد اسمه Animation."
    },
    {
     "n": "30",
     "ls": "lower",
     "q": "which menu opens the Slide Transition dialog box after switching to Slide Sorter view?",
     "o": [
      "Format menu -&gt; Slide Transition",
      "Slide Show menu -&gt; Slide Transition",
      "View menu -&gt; Slide Transition",
      "Insert menu -&gt; Slide Transition"
     ],
     "a": 1,
     "terms": [
      [
       "Slide Transition dialog",
       "نافذة انتقال السلايد"
      ],
      [
       "Slide Show menu",
       "قائمة عرض الشرائح"
      ]
     ],
     "explain": "نافذة Slide Transition بتفتح من قائمة Slide Show ← Slide Transition (بعد ما تكون في Slide Sorter)."
    },
    {
     "n": "31",
     "ls": "lower",
     "q": "Which transition names are shown in the Effect drop-down?",
     "o": [
      "Drive-in, Flying, Camera, Flash Once",
      "Blinds Vertical, Box In, Box Out, Checkerboard Across",
      "Laser Text, Typewriter Text, Drop-in Text",
      "Dissolve, Fade Smoothly, Wipe Right"
     ],
     "a": 1,
     "terms": [
      [
       "Effect drop-down",
       "قائمة المؤثرات"
      ],
      [
       "Box In",
       "بوكس للداخل"
      ],
      [
       "Checkerboard",
       "رقعة شطرنج"
      ]
     ],
     "explain": "أسماء الانتقالات في القايمة: Blinds Vertical وBox In وBox Out وCheckerboard Across. أسماء زي Typewriter وLaser دي حركات نص مش انتقالات."
    },
    {
     "n": "32",
     "ls": "lower",
     "q": "what are the two ways to start a slide show once your presentation is open?",
     "o": [
      "Press Ctrl+S or click File -&gt; Open",
      "Click the Slide Show icon or choose Slide Show from the View menu",
      "Click Slide Sorter or choose Format -&gt; Slide Layout",
      "Double-click the status bar or press Ctrl+M"
     ],
     "a": 1,
     "terms": [
      [
       "Slide Show icon",
       "أيقونة عرض الشرائح"
      ],
      [
       "View menu",
       "قائمة عرض"
      ]
     ],
     "explain": "تبدأ العرض بطريقتين: أيقونة Slide Show أو Slide Show من قائمة View (وفي النسخ الحديثة F5). Ctrl+S حفظ مش عرض."
    },
    {
     "n": "33",
     "ls": "lower",
     "q": "Which four types of graphics programs?",
     "o": [
      "Word Processors, Spreadsheets, Databases, Browsers",
      "Desktop Publishing, Image Editing, Illustration, Video Editors",
      "Presentation, Animation, Audio, CAD Programs",
      "Compilers, Operating Systems, Utilities, Drivers"
     ],
     "a": 1,
     "terms": [
      [
       "Desktop Publishing",
       "النشر المكتبي"
      ],
      [
       "Image Editing",
       "تعديل الصور"
      ],
      [
       "Illustration",
       "الرسم التوضيحي"
      ],
      [
       "Video Editors",
       "محررات الفيديو"
      ]
     ],
     "explain": "أنواع برامج الجرافيك أربعة: نشر مكتبي، تعديل صور، رسم وتوضيح، ومحررات فيديو."
    },
    {
     "n": "34",
     "ls": "lower",
     "q": "Which popular desktop publishing programs are named?",
     "o": [
      "OpenOffice Impress, Apple Keynote, Google Slides",
      "Adobe InDesign, Microsoft Publisher, QuarkXPress",
      "Adobe Photoshop, GIMP, Corel PaintShop",
      "Microsoft Word, WordPerfect, Notepad"
     ],
     "a": 1,
     "terms": [
      [
       "Adobe InDesign",
       "أدوبي إن ديزاين"
      ],
      [
       "QuarkXPress",
       "كوارك إكسبريس"
      ],
      [
       "Microsoft Publisher",
       "مايكروسوفت بابليشر"
      ]
     ],
     "explain": "برامج النشر المكتبي المشهورة: InDesign وPublisher وQuarkXPress. Impress وKeynote برامج عروض، وفوتوشوب تعديل صور."
    },
    {
     "n": "35",
     "ls": "lower",
     "q": "what types of publications are desktop publishing programs used to create?",
     "o": [
      "Audio podcasts and video animations",
      "Brochures, newsletters, newspapers, and textbooks",
      "Financial spreadsheets and relational databases",
      "Slide transitions and custom animations"
     ],
     "a": 1,
     "terms": [
      [
       "brochures",
       "بروشورات"
      ],
      [
       "newsletters",
       "نشرات دورية"
      ],
      [
       "desktop publishing",
       "النشر المكتبي"
      ]
     ],
     "explain": "النشر المكتبي مخصص للمطبوعات: بروشورات ونشرات وصحف وكتب. الصوت والفيديو مش شغله."
    },
    {
     "n": "36",
     "ls": "lower",
     "q": "how do graphic artists typically populate desktop publishing programs?",
     "o": [
      "By writing code from scratch inside the page layout",
      "By importing text and graphics from other sources",
      "By recording live slide shows",
      "By converting spreadsheets into animations"
     ],
     "a": 1,
     "terms": [
      [
       "import",
       "استيراد"
      ],
      [
       "graphics",
       "رسومات"
      ],
      [
       "page layout",
       "تخطيط الصفحة"
      ]
     ],
     "explain": "الفنان بيجهّز النص والصور في برامج تانية وبيستوردها لبرنامج النشر المكتبي، بدل ما يرسم جوه الصفحة من الصفر."
    },
    {
     "n": "37",
     "ls": "lower",
     "q": "Suppose you want to show bullet points one after another or emphasize specific text on a slide; which feature should you apply?",
     "o": [
      "Document Theme",
      "Templates",
      "Animation",
      "Page Setup"
     ],
     "a": 2,
     "terms": [
      [
       "animation",
       "حركة"
      ],
      [
       "emphasize",
       "تأكيد على"
      ],
      [
       "bullet points",
       "نقاط التعداد"
      ]
     ],
     "explain": "إظهار النقط واحدة ورا التانية أو تأكيد كلمة معينة بيتعمل بالـAnimation. الـTheme شكل عام، والقالب تخطيط."
    },
    {
     "n": "39",
     "ls": "lower",
     "q": "Which checkbox option in the Print dialog box controls whether slides marked as hidden are printed?",
     "o": [
      "Frame slides",
      "Scale to fit paper",
      "Print hidden slides",
      "Include animations"
     ],
     "a": 2,
     "terms": [
      [
       "hidden slides",
       "السلايدات المخفية"
      ],
      [
       "Print dialog",
       "نافذة الطباعة"
      ]
     ],
     "explain": "في نافذة الطباعة فيه خيار Print hidden slides. لو مش محدّد، السلايدات المخفية مش هتتطبع."
    },
    {
     "n": "40",
     "ls": "lower",
     "q": "When creating a new presentation from scratch at startup, what is the final step after selecting Blank Presentation?",
     "o": [
      "Click Apply",
      "Click OK",
      "Press F5",
      "Click Cancel"
     ],
     "a": 1,
     "terms": [
      [
       "Blank Presentation",
       "عرض فاضي"
      ],
      [
       "OK",
       "موافق"
      ]
     ],
     "explain": "بعد ما تختار Blank Presentation بتدوس OK عشان العرض يتعمل. Apply بتستخدمها في تطبيق تخطيط على سلايد موجود."
    },
    {
     "n": "41",
     "ls": "lower",
     "q": "In the Apply Design Template dialog, which template is highlighted in the list?",
     "o": [
      "Global.pot",
      "High Voltage.pot",
      "Mountain.pot",
      "Radar.pot"
     ],
     "a": 1,
     "terms": [
      [
       "Apply Design Template",
       "تطبيق قالب تصميم"
      ],
      [
       "highlighted",
       "محدد"
      ]
     ],
     "explain": "الإجابة من صورة الشاشة في المحاضرة: القالب المحدد في القايمة هو High Voltage.pot."
    },
    {
     "n": "42",
     "ls": "lower",
     "q": "how do you move an existing line to a new location on a slide?",
     "o": [
      "Double-click the line and enter new coordinates",
      "Click to select it, press and hold the mouse button to drag, then release",
      "Right-click the line and select Slide Sorter",
      "Press Ctrl+M while the line is selected"
     ],
     "a": 1,
     "terms": [
      [
       "drag",
       "سحب"
      ],
      [
       "select",
       "تحديد"
      ],
      [
       "release",
       "إفلات"
      ]
     ],
     "explain": "نقل أي عنصر (خط، شكل، صورة): دوس عليه لتحديده، استمر ضاغط بالماوس وحرّكه، وبعدين سيب الزرار في المكان الجديد."
    },
    {
     "n": "43",
     "ls": "lower",
     "q": "Which two shape tools are explicitly named in the first bullet point for adding shapes to a slide?",
     "o": [
      "Triangle or Star",
      "Rectangle or Oval",
      "Cube or Cylinder",
      "Arrow or Callout"
     ],
     "a": 1,
     "terms": [
      [
       "Rectangle",
       "مستطيل"
      ],
      [
       "Oval",
       "بيضاوي / شكل بيضاوي"
      ],
      [
       "AutoShapes",
       "الأشكال التلقائية"
      ]
     ],
     "explain": "أدوات الأشكال الأساسية المذكورة: مستطيل وبيضاوي (دائرة). باقي الأشكال موجودة في قايمة AutoShapes."
    },
    {
     "n": "44",
     "ls": "lower",
     "q": "how do you free rotate a selected shape?",
     "o": [
      "Double-click the shape and set Weight to 0.75 pt",
      "Click the Free Rotate tool and drag one of the shape handles",
      "Right-click the shape and select Slide Layout",
      "Press the H key during Slide Show view"
     ],
     "a": 1,
     "terms": [
      [
       "Free Rotate",
       "تدوير حر"
      ],
      [
       "handle",
       "مقبض الشكل"
      ],
      [
       "rotate",
       "تدوير"
      ]
     ],
     "explain": "التدوير الحر: اختار أداة Free Rotate، وبعدين اسحب واحد من مقابض الشكل حوالين مركزه للزاوية اللي عايزها."
    },
    {
     "n": "45",
     "ls": "lower",
     "q": "In the Color dropdown of Format AutoShape, which extra options appear below the color swatches?",
     "o": [
      "Apply and Cancel",
      "More Colors... and Patterned Lines...",
      "Solid Fill and Gradient Fill",
      "Bold and Italic"
     ],
     "a": 1,
     "terms": [
      [
       "Color dropdown",
       "قائمة الألوان"
      ],
      [
       "More Colors",
       "ألوان أكتر"
      ],
      [
       "Patterned Lines",
       "خطوط منقّطة/بنقشة"
      ]
     ],
     "explain": "تحت مربعات الألوان فيه خيارين زيادة: More Colors وPatterned Lines، للتحكم الأدق في اللون والنقشة."
    },
    {
     "n": "47",
     "ls": "lower",
     "q": "What is the purpose of Templates when creating a presentation?",
     "o": [
      "To blend one slide smoothly into the next slide",
      "Provide predesigned styles, layouts, and suggested content to quickly create a presentation",
      "To print speaker notes in grayscale",
      "To hide confidential slides during a presentation"
     ],
     "a": 1,
     "terms": [
      [
       "Templates",
       "القوالب"
      ],
      [
       "predesigned",
       "مصمم مسبقًا"
      ],
      [
       "suggested content",
       "محتوى مقترح"
      ]
     ],
     "explain": "القالب بيديك تصميم وتخطيط ومحتوى مقترح جاهز تبدأ منه، فتوفر وقت التصميم. الانتقالات حاجة تانية خالص."
    },
    {
     "n": "48",
     "ls": "lower",
     "q": "In the Print dialog box, what is the Order setting shown under Handouts?",
     "o": [
      "Vertical",
      "Horizontal",
      "Reverse",
      "Custom"
     ],
     "a": 1,
     "terms": [
      [
       "Order",
       "الترتيب"
      ],
      [
       "Handouts",
       "مطبوعات التسليم"
      ],
      [
       "Horizontal",
       "أفقي"
      ]
     ],
     "explain": "في خيار Handouts الترتيب محدد Horizontal، يعني السلايدات بتترتب في الصفحة أفقي (سلايد جنب سلايد)."
    },
    {
     "n": "49",
     "ls": "lower",
     "q": "In the Slide Layout dialog, what is the label of the currently selected layout?",
     "o": [
      "Title Slide",
      "2 Column Text",
      "Chart &amp; Text",
      "Blank"
     ],
     "a": 1,
     "terms": [
      [
       "Slide Layout dialog",
       "نافذة تخطيط السلايد"
      ],
      [
       "2 Column Text",
       "نص في عمودين"
      ]
     ],
     "explain": "من صورة الشاشة في المحاضرة، التخطيط المحدد اسمه 2 Column Text: عنوان وتحته عمودين نص."
    },
    {
     "n": "50",
     "ls": "lower",
     "q": "Which of the following is NOT one of the preset animation effects?",
     "o": [
      "Drive-in Effect",
      "Camera Effect",
      "Checkerboard Across",
      "Drop-in Text Effect"
     ],
     "a": 2,
     "terms": [
      [
       "preset animation effects",
       "المؤثرات الجاهزة"
      ],
      [
       "transition",
       "انتقال"
      ],
      [
       "Checkerboard Across",
       "رقعة شطرنج عرضي"
      ]
     ],
     "explain": "السؤال بالنفي: Drive-in وCamera وDrop-in مؤثرات حركة جاهزة، أما Checkerboard Across فهو انتقال بين سلايدات، مش مؤثر حركة."
    }
   ]
  },
  {
   "id": "xl",
   "num": "7",
   "name": "Microsoft Excel",
   "sub": "L7 · Microsoft Excel",
   "note": "بنك أسئلة بإجاباته.",
   "q": [
    {
     "n": "1",
     "ls": "lower",
     "q": "What is the basic syntax of the IF function in Excel?",
     "o": [
      "=IF(condition, value_if_true)",
      "=IF(condition)",
      "=IF(condition, value_if_true, value_if_false)",
      "=IF(condition, value_if_false, value_if_true)"
     ],
     "a": 2,
     "terms": [
      [
       "IF function",
       "دالة الشرط"
      ],
      [
       "syntax",
       "صيغة الكتابة"
      ],
      [
       "condition",
       "الشرط"
      ],
      [
       "value_if_true",
       "القيمة لو الشرط صح"
      ]
     ],
     "explain": "شكل الدالة: =IF(الشرط, القيمة لو صح, القيمة لو غلط) — تلات أجزاء بالترتيب، والجزء التالت مش اختياري لو محتاج نتيجة للحالتين."
    },
    {
     "n": "2",
     "ls": "lower",
     "q": "Which of the following is a valid condition for the IF function?",
     "o": [
      "A1-B1",
      "A1+B1&gt;10",
      "A1+B1",
      "B1"
     ],
     "a": 1,
     "terms": [
      [
       "valid condition",
       "شرط صحيح"
      ],
      [
       "comparison",
       "مقارنة"
      ],
      [
       "expression",
       "تعبير"
      ]
     ],
     "explain": "الشرط لازم يكون مقارنة بتطلع صح أو غلط (True/False)، زي A1+B1>10. التعبير A1+B1 لوحده رقم مش شرط."
    },
    {
     "n": "3",
     "ls": "lower",
     "q": "What happens if the condition in the IF function evaluates to FALSE?",
     "o": [
      "The function returns 0.",
      "The function returns the value specified in value_if_false.",
      "The function returns an error.",
      "The function stops working."
     ],
     "a": 1,
     "terms": [
      [
       "FALSE",
       "خطأ / غير متحقق"
      ],
      [
       "value_if_false",
       "القيمة لو الشرط غلط"
      ]
     ],
     "explain": "لو الشرط غلط، الإكسل بيرجّع الجزء التالت في الدالة (value_if_false). مش صفر ولا خطأ، إلا لو انت اللي كتبت الصفر بنفسك."
    },
    {
     "n": "4",
     "ls": "lower",
     "q": "Which of the following will return \"Pass\" if cell A1 is greater than 50 and \"Fail\" otherwise?",
     "o": [
      "=IF(A1&gt;50 \"Pass\", \"Fail\")",
      "=IF(A1&gt;50, \"Pass\", \"Fail\")",
      "=IF(A1&gt;50, Pass, Fail)",
      "=IF(A1=50, \"Pass\", \"Fail\")"
     ],
     "a": 1,
     "terms": [
      [
       "quotation marks",
       "علامات التنصيص"
      ],
      [
       "text value",
       "قيمة نصية"
      ],
      [
       "comma",
       "فاصلة"
      ]
     ],
     "explain": "النصوص في الدالة لازم تكون بين علامتي تنصيص وبعدها فاصلة: =IF(A1>50, \"Pass\", \"Fail\"). من غير التنصيص الإكسل بيفتكرها أسماء خلايا."
    },
    {
     "n": "5",
     "ls": "lower",
     "q": "Which function is commonly used within an IF function for checking multiple conditions?",
     "o": [
      "SUM()",
      "OR()",
      "VLOOKUP()",
      "AVERAGE()"
     ],
     "a": 1,
     "terms": [
      [
       "OR()",
       "دالة أو"
      ],
      [
       "AND()",
       "دالة و"
      ],
      [
       "multiple conditions",
       "أكتر من شرط"
      ]
     ],
     "explain": "OR بتتحقق إن شرط واحد على الأقل صح، وAND إن كلهم صح. الدالتين دول أشهر اللي بيتستخدموا جوه IF لشروط متعددة."
    },
    {
     "n": "6",
     "ls": "lower",
     "q": "What does the formula =IF(A1&gt;100, \"High\", \"Low\") return if A1 contains the value 150?",
     "o": [
      "Low",
      "High",
      "100",
      "Error"
     ],
     "a": 1,
     "terms": [
      [
       "evaluate",
       "تقييم الشرط"
      ],
      [
       "return",
       "يرجّع"
      ]
     ],
     "explain": "A1 = 150 أكبر من 100، فالشرط صح، والدالة بترجّع الجزء التاني \"High\"."
    },
    {
     "n": "7",
     "ls": "lower",
     "q": "How many conditions can a basic IF function in Excel check?",
     "o": [
      "1",
      "2",
      "3",
      "4"
     ],
     "a": 0,
     "terms": [
      [
       "basic IF",
       "الشرط البسيط"
      ],
      [
       "nested IF",
       "شرط متداخل"
      ]
     ],
     "explain": "الـIF البسيط بيفحص شرط واحد بس. لو عايز أكتر من شرط بتستخدم تداخل (Nested IF) أو AND/OR."
    },
    {
     "n": "8",
     "ls": "lower",
     "q": "Which Excel approach/function is used to combine multiple IF conditions?",
     "o": [
      "CONCATENATE()",
      "NESTED()",
      "IFERROR()",
      "Nested IF functions"
     ],
     "a": 3,
     "terms": [
      [
       "Nested IF",
       "دوال IF متداخلة"
      ],
      [
       "combine",
       "دمج"
      ],
      [
       "CONCATENATE()",
       "دالة دمج النصوص"
      ]
     ],
     "explain": "تجميع أكتر من شرط في دالة واحدة بيتعمل بتداخل دوال IF جوه بعض (Nested IF). CONCATENATE بتلزق نصوص مش بتفحص شروط."
    },
    {
     "n": "9",
     "ls": "lower",
     "q": "In the formula =IF(A1=10, \"Yes\", \"No\"), what will Excel return if A1 is 5?",
     "o": [
      "Yes",
      "No",
      "10",
      "Error"
     ],
     "a": 1,
     "terms": [
      [
       "equals",
       "يساوي"
      ],
      [
       "comparison operator",
       "معامل مقارنة"
      ]
     ],
     "explain": "A1 = 5 مش 10، فالشرط غلط، فالدالة بترجّع \"No\"."
    },
    {
     "n": "10",
     "ls": "lower",
     "q": "What is the purpose of a nested IF function in Excel?",
     "o": [
      "To perform basic calculations",
      "To allow multiple conditions to be checked",
      "To format the text",
      "To reference other worksheets"
     ],
     "a": 1,
     "terms": [
      [
       "nested IF",
       "IF متداخلة"
      ],
      [
       "multiple conditions",
       "شروط متعددة"
      ]
     ],
     "explain": "الفكرة من تداخل IF إنك تفحص حالة ورا حالة، زي: لو الدرجة عالية → ممتاز، ولو لأ → شوف شرط تاني."
    },
    {
     "n": "11",
     "ls": "lower",
     "q": "Which function can be used with IF to check whether multiple conditions are all true?",
     "o": [
      "AVERAGE()",
      "AND()",
      "OR()",
      "MIN()"
     ],
     "a": 1,
     "terms": [
      [
       "AND()",
       "دالة و"
      ],
      [
       "all true",
       "كله صح"
      ],
      [
       "MIN()",
       "دالة أصغر قيمة"
      ]
     ],
     "explain": "AND بترجّع True بس لو كل الشروط صح، فبتستخدمها مع IF لما تحتاج إن كل الشروط تتحقق مع بعض."
    },
    {
     "n": "12",
     "ls": "lower",
     "q": "What will the following formula return if A1 is equal to 15? =IF(A1&lt;10, \"Low\", IF(A1&gt;20, \"High\", \"Medium\"))",
     "o": [
      "Low",
      "High",
      "Medium",
      "Error"
     ],
     "a": 2,
     "terms": [
      [
       "nested IF",
       "IF متداخلة"
      ],
      [
       "Medium",
       "متوسط"
      ],
      [
       "else",
       "غير كده"
      ]
     ],
     "explain": "A1 = 15: الشرط الأول (أقل من 10) غلط، فنروح للشرط التاني (أكبر من 20) وده كمان غلط، فننزل للقيمة التالتة \"Medium\"."
    },
    {
     "n": "13",
     "ls": "lower",
     "q": "Which of the following formulas will check if cell A1 is either greater than 50 or less than 10?",
     "o": [
      "=IF(A1&gt;50 OR A1&lt;10, \"Yes\", \"No\")",
      "=IF(OR(A1&gt;50,A1&lt;10), \"Yes\", \"No\")",
      "=IF(AND(A1&gt;50,A1&lt;10), \"Yes\", \"No\")",
      "=IF(A1&gt;50 AND A1&lt;10, \"Yes\", \"No\")"
     ],
     "a": 1,
     "terms": [
      [
       "OR()",
       "دالة أو"
      ],
      [
       "AND()",
       "دالة و"
      ],
      [
       "either",
       "أي واحد من الاتنين"
      ]
     ],
     "explain": "كلمة «أو» معناها OR، والدالة بتتكتب =IF(OR(A1>50,A1<10), \"Yes\", \"No\"). AND هتطلب الشرطين مع بعض وده مستحيل هنا."
    },
    {
     "n": "14",
     "ls": "lower",
     "q": "How does Excel interpret the formula =IF(A1=\"\",\"Empty\",\"Not Empty\")?",
     "o": [
      "Checks if A1 is blank",
      "Checks if A1 is a number",
      "Checks if A1 contains text",
      "Checks if A1 equals zero"
     ],
     "a": 0,
     "terms": [
      [
       "empty string",
       "نص فاضي"
      ],
      [
       "blank",
       "فاضي"
      ],
      [
       "\"\"",
       "علامتي تنصيص من غير حاجة جواهم"
      ]
     ],
     "explain": "علامتي التنصيص الملزوقين \"\" معناهم «فاضي»، فالدالة بتسأل: هل الخلية فاضية؟ لو أيوه \"Empty\"."
    },
    {
     "n": "15",
     "ls": "lower",
     "q": "What will =IF(A1=0, \"Zero\", \"Not Zero\") return if A1 is blank?",
     "o": [
      "Zero",
      "Not Zero",
      "Blank",
      "Error"
     ],
     "a": 0,
     "terms": [
      [
       "blank cell",
       "خلية فاضية"
      ],
      [
       "zero",
       "صفر"
      ],
      [
       "treat as",
       "يتعامل معاها كأنها"
      ]
     ],
     "explain": "الإكسل بيتعامل مع الخلية الفاضية كأنها صفر في المقارنات الرقمية، فالشرط A1=0 بيتحقق وبيرجّع \"Zero\"."
    },
    {
     "n": "16",
     "ls": "lower",
     "q": "Which of the following functions can handle errors in IF formulas?",
     "o": [
      "ISERROR()",
      "IFERROR()",
      "IFNA()",
      "All of the above"
     ],
     "a": 3,
     "terms": [
      [
       "IFERROR()",
       "دالة معالجة الأخطاء"
      ],
      [
       "ISERROR()",
       "هل فيه خطأ"
      ],
      [
       "IFNA()",
       "لو الخطأ من نوع NA"
      ]
     ],
     "explain": "التلاتة بيتعاملوا مع الأخطاء: ISERROR بتقول فيه خطأ ولا لأ، IFERROR بتديك بديل لو فيه خطأ، IFNA مخصصة لأخطاء #N/A. فالإجابة «كل ما سبق»."
    },
    {
     "n": "17",
     "ls": "lower",
     "q": "How can you use IF to check if a value in A1 is between 10 and 20?",
     "o": [
      "=IF(A1&gt;10 AND A1&lt;20, \"Yes\", \"No\")",
      "=IF(AND(A1&gt;10,A1&lt;20), \"Yes\", \"No\")",
      "=IF(A1&gt;10,\"Yes\",\"No\")",
      "=IF(A1&lt;10, \"Yes\", IF(A1&gt;20,\"No\"))"
     ],
     "a": 1,
     "terms": [
      [
       "between",
       "بين"
      ],
      [
       "AND()",
       "دالة و"
      ],
      [
       "logical test",
       "اختبار منطقي"
      ]
     ],
     "explain": "«بين 10 و20» معناه الشرطين مع بعض: أكبر من 10 وأصغر من 20، فبتتكتب =IF(AND(A1>10,A1<20), \"Yes\", \"No\")."
    },
    {
     "n": "18",
     "ls": "lower",
     "q": "What will the formula =IF(A1&gt;10, A1*2, A1+5) return if A1 is 8?",
     "o": [
      "8",
      "13",
      "16",
      "10"
     ],
     "a": 1,
     "terms": [
      [
       "false branch",
       "الفرع الغلط"
      ],
      [
       "arithmetic",
       "عمليات حسابية"
      ]
     ],
     "explain": "A1 = 8، والشرط (أكبر من 10) غلط، فبنروح للجزء التالت: A1+5 = 13."
    },
    {
     "n": "19",
     "ls": "lower",
     "q": "In a nested IF, how do you ensure all conditions are evaluated properly?",
     "o": [
      "By arranging conditions from most specific to most general",
      "By using the MATCH function",
      "By using SUMIF instead of IF",
      "By arranging the IF conditions randomly"
     ],
     "a": 0,
     "terms": [
      [
       "most specific",
       "الأكثر تحديدًا"
      ],
      [
       "most general",
       "الأعم"
      ],
      [
       "order of conditions",
       "ترتيب الشروط"
      ]
     ],
     "explain": "في التداخل الإكسل بيقف عند أول شرط صح، فترتب الشروط من الأخص للأعم عشان الحالات الخاصة تاخد حقها قبل العامة."
    },
    {
     "n": "20",
     "ls": "lower",
     "q": "If you want to display nothing when the condition is FALSE, what should be placed as the value_if_false?",
     "o": [
      "0",
      "\"\"",
      "\"False\"",
      "NULL"
     ],
     "a": 1,
     "terms": [
      [
       "empty text",
       "نص فاضي"
      ],
      [
       "value_if_false",
       "قيمة الحالة الغلط"
      ],
      [
       "display nothing",
       "يعرض لا شيء"
      ]
     ],
     "explain": "لو عايز الخلية تفضل فاضية لما الشرط غلط، حط \"\" (علامتي تنصيص من غير حاجة). الصفر بيتعرض كصفر، وNULL مش قيمة في الإكسل."
    },
    {
     "n": "21",
     "ls": "lower",
     "q": "Which of the following is a valid cell reference in Excel?",
     "o": [
      "A10",
      "10A",
      "Row 10",
      "10, A"
     ],
     "a": 0,
     "terms": [
      [
       "cell reference",
       "مرجع الخلية"
      ],
      [
       "column letter",
       "حرف العمود"
      ],
      [
       "row number",
       "رقم الصف"
      ]
     ],
     "explain": "مرجع الخلية = حرف العمود الأول وبعده رقم الصف: A10. الشكل 10A أو «Row 10» مش مرجع صحيح."
    },
    {
     "n": "22",
     "ls": "lower",
     "q": "Which function is used to find the sum of values in a range?",
     "o": [
      "AVERAGE",
      "MAX",
      "SUM",
      "MIN"
     ],
     "a": 2,
     "terms": [
      [
       "SUM",
       "دالة الجمع"
      ],
      [
       "range",
       "نطاق"
      ],
      [
       "AVERAGE",
       "المتوسط"
      ]
     ],
     "explain": "SUM بتجمع الأرقام في نطاق. AVERAGE للمتوسط، MAX لأكبر قيمة، MIN لأصغر قيمة."
    },
    {
     "n": "23",
     "ls": "lower",
     "q": "What is the shortcut key to save a workbook in Excel?",
     "o": [
      "Ctrl+S",
      "Ctrl+O",
      "Ctrl+P",
      "Ctrl+Z"
     ],
     "a": 0,
     "terms": [
      [
       "Ctrl + S",
       "اختصار الحفظ"
      ],
      [
       "workbook",
       "ملف العمل"
      ]
     ],
     "explain": "Ctrl+S بيحفظ ملف الإكسل (Workbook). Ctrl+O فتح، Ctrl+P طباعة، Ctrl+Z تراجع."
    },
    {
     "n": "24",
     "ls": "lower",
     "q": "Which symbol is used to start a formula in Excel?",
     "o": [
      "=",
      "+",
      "@",
      "#"
     ],
     "a": 0,
     "terms": [
      [
       "equals sign",
       "علامة يساوي"
      ],
      [
       "formula",
       "معادلة"
      ]
     ],
     "explain": "أي معادلة في الإكسل لازم تبدأ بعلامة = عشان البرنامج يعرف إن دي معادلة مش نص."
    },
    {
     "n": "25",
     "ls": "lower",
     "q": "Which function is used to calculate the average of a range of values?",
     "o": [
      "SUM",
      "AVERAGE",
      "MIN",
      "MAX"
     ],
     "a": 1,
     "terms": [
      [
       "AVERAGE",
       "دالة المتوسط"
      ],
      [
       "range",
       "نطاق الخلايا"
      ]
     ],
     "explain": "AVERAGE بتحسب متوسط الأرقام في النطاق (المجموع ÷ العدد). SUM بتجمع بس."
    },
    {
     "n": "26",
     "ls": "lower",
     "q": "How can you combine text from two cells into one?",
     "o": [
      "CONCATENATE function",
      "SUM function",
      "TEXT function",
      "ADD function"
     ],
     "a": 0,
     "terms": [
      [
       "CONCATENATE",
       "دالة دمج النصوص"
      ],
      [
       "combine text",
       "ضم نصين"
      ],
      [
       "TEXT",
       "دالة تنسيق النص"
      ]
     ],
     "explain": "CONCATENATE (أو الرمز & في النسخ الحديثة) بتلزق نص خليتين في خلية واحدة. SUM بتجمع أرقام مش نصوص."
    },
    {
     "n": "27",
     "ls": "lower",
     "q": "What is the maximum number of rows available in Excel 2016 and later versions?",
     "o": [
      "10,000",
      "65,536",
      "1,048,576",
      "104,857"
     ],
     "a": 2,
     "terms": [
      [
       "row",
       "صف"
      ],
      [
       "worksheet",
       "ورقة عمل"
      ],
      [
       "1,048,576",
       "مليون و٤٨ ألف و٥٧٦"
      ]
     ],
     "explain": "من إكسل 2007 لحد 2016 وما بعدها، أقصى عدد صفوف 1,048,576 صف (2 أس 20)، والأعمدة 16,384. الرقم 65,536 كان في النسخ القديمة."
    },
    {
     "n": "28",
     "ls": "lower",
     "q": "Which function will return the highest number in a range of values?",
     "o": [
      "MIN",
      "MAX",
      "SUM",
      "IF"
     ],
     "a": 1,
     "terms": [
      [
       "MAX",
       "دالة أكبر قيمة"
      ],
      [
       "MIN",
       "دالة أصغر قيمة"
      ]
     ],
     "explain": "MAX بترجّع أعلى رقم في النطاق، وMIN أقل رقم. الاتنين بيتسألوا مع بعض في الامتحان."
    },
    {
     "n": "29",
     "ls": "lower",
     "q": "What is the function of the \"IF\" statement in Excel?",
     "o": [
      "To sum values",
      "To return a value based on a condition",
      "To find the minimum value",
      "To calculate averages"
     ],
     "a": 1,
     "terms": [
      [
       "condition",
       "الشرط"
      ],
      [
       "return a value",
       "ترجّع قيمة"
      ]
     ],
     "explain": "شغل IF إنها تفحص شرط وترجّع قيمة على حسب النتيجة. الجمع والمتوسط ليهم دوال تانية."
    },
    {
     "n": "30",
     "ls": "lower",
     "q": "Which function returns the current date and time in Excel?",
     "o": [
      "DATE",
      "NOW",
      "TIME",
      "TODAY"
     ],
     "a": 1,
     "terms": [
      [
       "NOW",
       "التاريخ والوقت الحالي"
      ],
      [
       "TODAY",
       "تاريخ اليوم"
      ],
      [
       "TIME",
       "الوقت"
      ]
     ],
     "explain": "NOW بترجّع التاريخ والوقت مع بعض. TODAY التاريخ بس، وTIME بتبني وقت من ساعات ودقايق بتحددها."
    },
    {
     "n": "31",
     "ls": "lower",
     "q": "What does the formula =A1*$B$2 do?",
     "o": [
      "Adds A1 to B2",
      "Multiplies A1 with B2",
      "Subtracts B2 from A1",
      "Divides A1 by B2"
     ],
     "a": 1,
     "terms": [
      [
       "absolute reference",
       "مرجع مطلق"
      ],
      [
       "$",
       "تثبيت المرجع"
      ],
      [
       "multiply",
       "ضرب"
      ]
     ],
     "explain": "النجمة * ضرب، وال$ بتثبّت الخلية B2 فمتتغيرش لما تسحب المعادلة لأسفل. لو شلت ال$ المرجع بيتحرك."
    },
    {
     "n": "32",
     "ls": "lower",
     "q": "Which of the following is a valid cell range in Excel?",
     "o": [
      "A1-A5",
      "A1:A5",
      "A1 to A5",
      "1A:5A"
     ],
     "a": 1,
     "terms": [
      [
       "range",
       "نطاق"
      ],
      [
       "colon",
       "النقطتين الرأسيتين"
      ],
      [
       "A1:A5",
       "من A1 لـA5"
      ]
     ],
     "explain": "النطاق بيتكتب بنقطتين فوق بعض: A1:A5. الشرطة والكلمة «to» مش مستخدمين في الإكسل."
    },
    {
     "n": "33",
     "ls": "lower",
     "q": "What does the VLOOKUP function do?",
     "o": [
      "It searches for a value vertically in a table.",
      "It searches for a value horizontally in a table.",
      "It calculates the sum of values.",
      "It returns the lowest value in a range."
     ],
     "a": 0,
     "terms": [
      [
       "VLOOKUP",
       "بحث رأسي"
      ],
      [
       "vertically",
       "رأسيًا"
      ],
      [
       "table",
       "جدول"
      ]
     ],
     "explain": "VLOOKUP بيدوّر على قيمة في أول عمود من جدول ويرجّع قيمة من نفس الصف في عمود تاني (بحث رأسي). HLOOKUP هو الأفقي."
    },
    {
     "n": "34",
     "ls": "lower",
     "q": "Which of the following functions can be used to count the number of numeric values in a range?",
     "o": [
      "COUNTIF",
      "COUNT",
      "COUNTA",
      "COUNTBLANK"
     ],
     "a": 1,
     "terms": [
      [
       "COUNT",
       "عدّ الأرقام"
      ],
      [
       "COUNTA",
       "عدّ الخلايا غير الفاضية"
      ],
      [
       "COUNTIF",
       "عدّ بشرط"
      ],
      [
       "COUNTBLANK",
       "عدّ الفاضي"
      ]
     ],
     "explain": "COUNT بتعدّ الخلايا اللي فيها أرقام بس. COUNTA بتعدّ أي خلية مش فاضية، حتى لو نص. COUNTIF بتعدّ بشرط."
    },
    {
     "n": "35",
     "ls": "lower",
     "q": "What is the default file extension for an Excel workbook?",
     "o": [
      ".docx",
      ".xlsx",
      ".xls",
      ".pptx"
     ],
     "a": 1,
     "terms": [
      [
       "file extension",
       "امتداد الملف"
      ],
      [
       "workbook",
       "ملف العمل"
      ],
      [
       "xlsx",
       "إكسل الحديث"
      ]
     ],
     "explain": ".xlsx هو امتداد ملف الإكسل من 2007. .xls نسخة أقدم، وdocx ورد وpptx بوربوينت."
    },
    {
     "n": "36",
     "ls": "lower",
     "q": "Which of the following is used to create a chart in Excel?",
     "o": [
      "Insert Table",
      "Insert Chart",
      "Insert Formula",
      "Insert Picture"
     ],
     "a": 1,
     "terms": [
      [
       "chart",
       "رسم بياني"
      ],
      [
       "Insert tab",
       "تاب إدراج"
      ]
     ],
     "explain": "الرسم البياني بيتعمل من Insert ← Chart (أو أيقونة Charts)، وبعدين تختار نوع الرسم والبيانات."
    },
    {
     "n": "37",
     "ls": "lower",
     "q": "Which of these functions rounds a number to the nearest integer/specified digits?",
     "o": [
      "ROUND",
      "FLOOR",
      "CEILING",
      "TRUNC"
     ],
     "a": 0,
     "terms": [
      [
       "ROUND",
       "تقريب لعدد محدد من الخانات"
      ],
      [
       "TRUNC",
       "قطع الكسر"
      ],
      [
       "CEILING",
       "تقريب لأعلى"
      ]
     ],
     "explain": "ROUND بتقرّب لعدد الخانات اللي تحدده (أو لأقرب صحيح لو كتبت 0). TRUNC بتشيل الكسر من غير تقريب، وCEILING بترفع لأعلى مضاعف."
    },
    {
     "n": "38",
     "ls": "lower",
     "q": "Which Excel feature allows you to hide a portion of data and display only what meets specific criteria?",
     "o": [
      "Sorting",
      "Filtering",
      "Conditional Formatting",
      "Charting"
     ],
     "a": 1,
     "terms": [
      [
       "Filter",
       "الفلترة"
      ],
      [
       "Sorting",
       "الترتيب"
      ],
      [
       "Conditional Formatting",
       "تنسيق شرطي"
      ]
     ],
     "explain": "الفلترة بتخفي الصفوف اللي مش مطابقة لشرط وتوريك المطابق بس. الترتيب بيغيّر ترتيب الصفوف، والتنسيق الشرطي بيلوّن بس."
    },
    {
     "n": "39",
     "ls": "lower",
     "q": "Which of the following functions will return the minimum value in a range?",
     "o": [
      "MAX",
      "IF",
      "AVERAGE",
      "MIN"
     ],
     "a": 3,
     "terms": [
      [
       "MIN",
       "أصغر قيمة"
      ],
      [
       "MAX",
       "أكبر قيمة"
      ]
     ],
     "explain": "MIN بترجّع أقل رقم في النطاق. MAX أعلى رقم، وAVERAGE متوسط."
    },
    {
     "n": "40",
     "ls": "lower",
     "q": "What function can be used to count non-empty cells in a range?",
     "o": [
      "COUNTBLANK",
      "COUNTIF",
      "COUNTA",
      "SUM"
     ],
     "a": 2,
     "terms": [
      [
       "COUNTA",
       "عدّ غير الفاضي"
      ],
      [
       "COUNTBLANK",
       "عدّ الفاضي"
      ],
      [
       "COUNTIF",
       "عدّ بشرط"
      ]
     ],
     "explain": "COUNTA بتعدّ كل خلية مش فاضية، سواء رقم أو نص. COUNT الأرقام بس، وCOUNTBLANK الفاضي."
    },
    {
     "n": "41",
     "ls": "lower",
     "q": "Which of the following is a logical function?",
     "o": [
      "AND",
      "SUM",
      "AVERAGE",
      "COUNT"
     ],
     "a": 0,
     "terms": [
      [
       "logical function",
       "دالة منطقية"
      ],
      [
       "AND",
       "و"
      ],
      [
       "SUM",
       "جمع"
      ]
     ],
     "explain": "الدوال المنطقية بترجّع True/False: AND وOR وNOT وIF. SUM وAVERAGE وCOUNT دوال حسابية."
    },
    {
     "n": "42",
     "ls": "lower",
     "q": "Which Excel function can calculate the future value of an investment based on periodic payments?",
     "o": [
      "PMT",
      "FV",
      "PV",
      "NPV"
     ],
     "a": 1,
     "terms": [
      [
       "FV",
       "القيمة المستقبلية"
      ],
      [
       "PMT",
       "القسط الدوري"
      ],
      [
       "PV",
       "القيمة الحالية"
      ]
     ],
     "explain": "FV (Future Value) بتحسب قيمة الاستثمار بعد فترة بدفعات منتظمة. PMT للقسط، وPV للقيمة الحالية."
    },
    {
     "n": "43",
     "ls": "lower",
     "q": "Which function in Excel is used to calculate monthly loan repayments?",
     "o": [
      "FV",
      "PMT",
      "RATE",
      "NPV"
     ],
     "a": 1,
     "terms": [
      [
       "PMT",
       "دالة القسط"
      ],
      [
       "loan",
       "قرض"
      ],
      [
       "RATE",
       "معدل الفائدة"
      ]
     ],
     "explain": "PMT بتحسب القسط الشهري (أو الدوري) لقرض بمعدل فايدة ومدة محددة. FV للاستثمار مش للقرض."
    },
    {
     "n": "44",
     "ls": "lower",
     "q": "What does the MATCH function do in Excel?",
     "o": [
      "It finds the largest value in a range.",
      "It returns the position of a value within a range.",
      "It counts cells that match a condition.",
      "It sums values that match a condition."
     ],
     "a": 1,
     "terms": [
      [
       "MATCH",
       "دالة تحديد الموقع"
      ],
      [
       "position",
       "الترتيب / الموقع"
      ],
      [
       "range",
       "نطاق"
      ]
     ],
     "explain": "MATCH بترجّع رقم مكان القيمة جوه النطاق (مثلاً: القيمة موجودة في الخانة الرابعة)، مش القيمة نفسها. بتتستخدم كتير مع INDEX وVLOOKUP."
    },
    {
     "n": "45",
     "ls": "lower",
     "q": "Which Excel function is used to remove extra spaces from text?",
     "o": [
      "TRIM",
      "CLEAN",
      "SUBSTITUTE",
      "LEFT"
     ],
     "a": 0,
     "terms": [
      [
       "TRIM",
       "حذف المسافات الزيادة"
      ],
      [
       "CLEAN",
       "حذف الأحرف غير المطبوعة"
      ],
      [
       "SUBSTITUTE",
       "استبدال نص"
      ]
     ],
     "explain": "TRIM بتشيل المسافات الزيادة من أول وآخر النص وبين الكلمات تخلّيها واحدة. CLEAN بتشيل أحرف تحكم مش مسافات."
    },
    {
     "n": "46",
     "ls": "lower",
     "q": "How do you lock cell references in a formula in Excel?",
     "o": [
      "Use $ before the cell reference.",
      "Use # before the cell reference.",
      "Use * before the cell reference.",
      "Use &amp; before the cell reference."
     ],
     "a": 0,
     "terms": [
      [
       "absolute reference",
       "مرجع مطلق"
      ],
      [
       "$",
       "علامة التثبيت"
      ],
      [
       "lock",
       "تثبيت"
      ]
     ],
     "explain": "علامة $ قبل حرف العمود أو رقم الصف بتثبّت الجزء ده من المرجع لما تسحب المعادلة ($A$1 تثبيت كامل)."
    },
    {
     "n": "47",
     "ls": "lower",
     "q": "Which function returns the remainder after a number is divided by a divisor?",
     "o": [
      "MOD",
      "DIV",
      "IF",
      "INT"
     ],
     "a": 0,
     "terms": [
      [
       "MOD",
       "باقي القسمة"
      ],
      [
       "INT",
       "الجزء الصحيح"
      ],
      [
       "divisor",
       "المقسوم عليه"
      ]
     ],
     "explain": "MOD بترجّع باقي القسمة: =MOD(7,3) = 1. INT بتشيل الكسر وترجّع الجزء الصحيح بس."
    },
    {
     "n": "48",
     "ls": "lower",
     "q": "What function would you use to find the number of workdays between two dates?",
     "o": [
      "TODAY",
      "NETWORKDAYS",
      "WORKDAY",
      "DATEDIF"
     ],
     "a": 1,
     "terms": [
      [
       "NETWORKDAYS",
       "أيام العمل بين تاريخين"
      ],
      [
       "WORKDAY",
       "تاريخ بعد عدد أيام عمل"
      ],
      [
       "DATEDIF",
       "الفرق بين تاريخين"
      ]
     ],
     "explain": "NETWORKDAYS بتحسب عدد أيام العمل (من غير الجمعة والسبت أو الويك إند) بين تاريخين. WORKDAY بتديك تاريخ بعد عدد أيام عمل."
    },
    {
     "n": "49",
     "ls": "lower",
     "q": "Which of the following is an Excel error code?",
     "o": [
      "#DIV/0!",
      "#NUM!",
      "#VALUE!",
      "All of the above"
     ],
     "a": 3,
     "terms": [
      [
       "error code",
       "رمز الخطأ"
      ],
      [
       "#DIV/0!",
       "قسمة على صفر"
      ],
      [
       "#VALUE!",
       "قيمة غلط"
      ]
     ],
     "explain": "#DIV/0! و#NUM! و#VALUE! كلهم أكواد أخطاء حقيقية في الإكسل، فالإجابة «كل ما سبق»."
    },
    {
     "n": "50",
     "ls": "lower",
     "q": "Which feature automatically adjusts the width of a column based on its contents?",
     "o": [
      "Autofill",
      "Autosum",
      "Autofit",
      "Format Cells"
     ],
     "a": 2,
     "terms": [
      [
       "Autofit",
       "ملاءمة تلقائية"
      ],
      [
       "column width",
       "عرض العمود"
      ],
      [
       "Autosum",
       "جمع تلقائي"
      ]
     ],
     "explain": "Autofit بيوسّع العمود على قد أطول محتوى فيه بدبل كليك على حد العمود. Autosum بيجمع، وAutofill بيكمّل السلاسل."
    },
    {
     "n": "51",
     "ls": "lower",
     "q": "In the lecture's first spreadsheet dataset (A1:A9 and B1:B9), which formula calculates the arithmetic mean of column A?",
     "o": [
      "=SUM(A1:A9)",
      "=AVERAGE(A1:A9)",
      "=COUNT(A1:A9)",
      "=MEAN(A1:A9)"
     ],
     "a": 1,
     "terms": [
      [
       "AVERAGE",
       "المتوسط الحسابي"
      ],
      [
       "arithmetic mean",
       "المتوسط الحسابي"
      ],
      [
       "COUNT",
       "العدّ"
      ]
     ],
     "explain": "متوسط العمود = AVERAGE(A1:A9). دالة MEAN مش موجودة في الإكسل أصلاً، دي في برامج تانية."
    },
    {
     "n": "52",
     "ls": "lower",
     "q": "In the lecture's formula =(2*D1*E1)/(D1+E1), what mathematical quantity is computed from two paired values D1 and E1?",
     "o": [
      "Arithmetic mean",
      "Harmonic mean",
      "Geometric mean",
      "Standard deviation"
     ],
     "a": 1,
     "terms": [
      [
       "harmonic mean",
       "المتوسط التوافقي"
      ],
      [
       "arithmetic mean",
       "المتوسط الحسابي"
      ],
      [
       "geometric mean",
       "المتوسط الهندسي"
      ]
     ],
     "explain": "الصيغة (2×D×E)/(D+E) هي قانون المتوسط التوافقي لعددين، وبتستخدم في المحاضرة لحساب متوسط معدلين."
    },
    {
     "n": "53",
     "ls": "lower",
     "q": "Using the lecture's formula =(2*D1*E1)/(D1+E1) on row 1 where D1 is 89.61 and E1 is 88.48, what value appears in G1?",
     "o": [
      "89.0450",
      "89.0414",
      "88.4800",
      "89.6100"
     ],
     "a": 1,
     "terms": [
      [
       "harmonic mean",
       "المتوسط التوافقي"
      ],
      [
       "decimal places",
       "الخانات العشرية"
      ]
     ],
     "explain": "(2×89.61×88.48) ÷ (89.61+88.48) = 15857.3856 ÷ 178.09 = 89.0414. الناتج أقل شوية من المتوسط العادي لأن التوافقي بيأثر فيه الرقم الأصغر."
    },
    {
     "n": "54",
     "ls": "lower",
     "q": "If cell A17 contains \"ahmEd HamEd\", what text does =PROPER(A17) return?",
     "o": [
      "\"ahmed hamed\"",
      "\"AHMED HAMED\"",
      "\"Ahmed Hamed\"",
      "\"ahmEd HamEd\""
     ],
     "a": 2,
     "terms": [
      [
       "PROPER",
       "أول حرف كابيتال"
      ],
      [
       "LOWER",
       "كله صغير"
      ],
      [
       "UPPER",
       "كله كابيتال"
      ]
     ],
     "explain": "PROPER بتخلي أول حرف من كل كلمة كابيتال وباقي الحروف صغيرة: \"Ahmed Hamed\"."
    },
    {
     "n": "55",
     "ls": "lower",
     "q": "If cell A17 contains \"ahmEd HamEd\", what text does =LOWER(A17) produce?",
     "o": [
      "\"Ahmed Hamed\"",
      "\"ahmed hamed\"",
      "\"AHMED HAMED\"",
      "\"Ahmed hamed\""
     ],
     "a": 1,
     "terms": [
      [
       "LOWER",
       "تحويل لحروف صغيرة"
      ],
      [
       "case",
       "حالة الحرف"
      ]
     ],
     "explain": "LOWER بتحوّل كل حروف النص لصغيرة: \"ahmed hamed\"."
    },
    {
     "n": "56",
     "ls": "lower",
     "q": "If cell A17 contains \"ahmEd HamEd\", what text does =UPPER(A17) produce?",
     "o": [
      "\"Ahmed Hamed\"",
      "\"ahmed hamed\"",
      "\"AHMED HAMED\"",
      "\"AHMED hamed\""
     ],
     "a": 2,
     "terms": [
      [
       "UPPER",
       "تحويل لحروف كابيتال"
      ],
      [
       "capital letters",
       "حروف كبيرة"
      ]
     ],
     "explain": "UPPER بتحوّل كل الحروف لكابيتال: \"AHMED HAMED\"."
    },
    {
     "n": "57",
     "ls": "lower",
     "q": "In the lecture's Data Bars conditional formatting example on sales values (2,000 to 41,000), how does bar length relate to cell value?",
     "o": [
      "Higher values produce shorter bars",
      "All cells get equal-length bars",
      "Higher values produce longer bars",
      "Bar length depends on text case"
     ],
     "a": 2,
     "terms": [
      [
       "Data Bars",
       "أشرطة البيانات"
      ],
      [
       "conditional formatting",
       "تنسيق شرطي"
      ]
     ],
     "explain": "أشرطة البيانات بتمثّل القيمة بطول الشريط جوه الخلية: القيمة الأعلى شريطها أطول. ده تنسيق شرطي بيقرأ الأرقام."
    },
    {
     "n": "58",
     "ls": "lower",
     "q": "In the Edit Formatting Rule dialog shown in the lecture, what does checking \"Show Bar Only\" do?",
     "o": [
      "Displays numbers in bold without bars",
      "Hides the underlying cell numbers so only the bar is shown",
      "Deletes negative values",
      "Converts bars into pie charts"
     ],
     "a": 1,
     "terms": [
      [
       "Show Bar Only",
       "إظهار الشريط بس"
      ],
      [
       "Edit Formatting Rule",
       "تعديل قاعدة التنسيق"
      ]
     ],
     "explain": "خيار Show Bar Only بيخفي الرقم اللي جوه الخلية ويسيب الشريط لوحده، عشان الشكل يبقى أنضف."
    },
    {
     "n": "59",
     "ls": "lower",
     "q": "In the lecture's pass/fail formula =IF(B57&lt;50,\"Fail\",\"Pass\") applied to student grades (B57:B64), what does it return for Ali EBRAHIM whose grade in B59 is 49?",
     "o": [
      "\"Pass\"",
      "\"Fail\"",
      "\"Accepted\"",
      "\"Good\""
     ],
     "a": 1,
     "terms": [
      [
       "IF",
       "دالة الشرط"
      ],
      [
       "less than",
       "أصغر من"
      ],
      [
       "Fail",
       "راسب"
      ]
     ],
     "explain": "B59 = 49، والشرط «أصغر من 50» صح، فالدالة بترجّع \"Fail\"."
    },
    {
     "n": "60",
     "ls": "lower",
     "q": "In the lecture's nested grading formula =IF(B57&lt;50,\"Fail\",IF(B57&lt;60,\"Accepted\",IF(B57&lt;70,\"Good\",\"Exl\"))), what output is produced for a grade of 68?",
     "o": [
      "\"Fail\"",
      "\"Accepted\"",
      "\"Good\"",
      "\"Exl\""
     ],
     "a": 2,
     "terms": [
      [
       "nested IF",
       "IF متداخلة"
      ],
      [
       "grade",
       "تقدير"
      ],
      [
       "range",
       "مدى الدرجات"
      ]
     ],
     "explain": "68 مش أقل من 50، ومش أقل من 60، لكن أقل من 70 → التقدير \"Good\". كل شرط بيتفحص بالترتيب وأول شرط صح بيوقف."
    },
    {
     "n": "61",
     "ls": "lower",
     "q": "Using the same nested grading formula =IF(B57&lt;50,\"Fail\",IF(B57&lt;60,\"Accepted\",IF(B57&lt;70,\"Good\",\"Exl\"))), what does it return for MoHameD AhMed with a grade of 96?",
     "o": [
      "\"Fail\"",
      "\"Accepted\"",
      "\"Good\"",
      "\"Exl\""
     ],
     "a": 3,
     "terms": [
      [
       "nested IF",
       "IF متداخلة"
      ],
      [
       "else branch",
       "الفرع الأخير"
      ]
     ],
     "explain": "96 أكبر من كل الحدود، فبيعدّي الشروط التلاتة وينزل على القيمة الأخيرة \"Exl\" (يعني Excellent)."
    },
    {
     "n": "62",
     "ls": "lower",
     "q": "In the lecture's formula =IF((A75+B75)&gt;50,\"High Value\", \"Low Value\"), what result appears on row 78 where A78 is 6.7 and B78 is 66?",
     "o": [
      "\"Low Value\"",
      "\"High Value\"",
      "72.7",
      "Error"
     ],
     "a": 1,
     "terms": [
      [
       "sum of cells",
       "مجموع خليتين"
      ],
      [
       "High Value",
       "قيمة عالية"
      ]
     ],
     "explain": "A78+B78 = 6.7+66 = 72.7، وده أكبر من 50، فالدالة بترجّع \"High Value\"."
    },
    {
     "n": "63",
     "ls": "lower",
     "q": "In =IF((A75+B75)&gt;50,\"High Value\", \"Low Value\"), what result appears on row 75 where A75 is 10 and B75 is 11?",
     "o": [
      "\"High Value\"",
      "\"Low Value\"",
      "21",
      "Error"
     ],
     "a": 1,
     "terms": [
      [
       "threshold",
       "الحد الفاصل"
      ],
      [
       "Low Value",
       "قيمة منخفضة"
      ]
     ],
     "explain": "A75+B75 = 10+11 = 21، وده مش أكبر من 50، فبترجّع \"Low Value\"."
    },
    {
     "n": "64",
     "ls": "lower",
     "q": "What does =IF(A1&gt;100, \"High\", \"Low\") return if A1 contains 100?",
     "o": [
      "\"High\"",
      "\"Low\"",
      "100",
      "Error"
     ],
     "a": 1,
     "terms": [
      [
       "greater than",
       "أكبر من"
      ],
      [
       "equal to",
       "يساوي"
      ]
     ],
     "explain": "A1 = 100، والشرط «أكبر من 100» مش متحقق (مفيش علامة يساوي في الشرط)، فبترجّع \"Low\". دي نقطة بتتسأل كتير."
    },
    {
     "n": "65",
     "ls": "lower",
     "q": "What does =IF(A1=10, \"Yes\", \"No\") return if A1 is 10?",
     "o": [
      "\"No\"",
      "\"Yes\"",
      "10",
      "Error"
     ],
     "a": 1,
     "terms": [
      [
       "equals",
       "يساوي"
      ],
      [
       "value_if_true",
       "قيمة الحالة الصح"
      ]
     ],
     "explain": "A1 = 10 بالظبط، فالشرط صح، فالدالة بترجّع \"Yes\"."
    },
    {
     "n": "66",
     "ls": "lower",
     "q": "What does =IF(A1&lt;10, \"Low\", IF(A1&gt;20, \"High\", \"Medium\")) return if A1 is 25?",
     "o": [
      "\"Low\"",
      "\"Medium\"",
      "\"High\"",
      "Error"
     ],
     "a": 2,
     "terms": [
      [
       "nested IF",
       "IF متداخلة"
      ],
      [
       "greater than 20",
       "أكبر من ٢٠"
      ]
     ],
     "explain": "A1 = 25: مش أقل من 10، لكن أكبر من 20، فبترجّع \"High\" من الشرط التاني."
    },
    {
     "n": "67",
     "ls": "lower",
     "q": "What does =IF(A1&gt;10, A1*2, A1+5) return if A1 is 12?",
     "o": [
      "17",
      "24",
      "12",
      "60"
     ],
     "a": 1,
     "terms": [
      [
       "true branch",
       "فرع الشرط الصح"
      ],
      [
       "multiply",
       "ضرب"
      ]
     ],
     "explain": "A1 = 12 أكبر من 10، فالشرط صح، فبنفّذ A1*2 = 24."
    },
    {
     "n": "68",
     "ls": "lower",
     "q": "In the lecture's Conditional Formatting Rules Manager, which column displays the cell range to which a rule is applied (such as =$C$31:$C$36)?",
     "o": [
      "Format",
      "Stop If True",
      "Applies to",
      "Rule"
     ],
     "a": 2,
     "terms": [
      [
       "Applies to",
       "مطبَّق على"
      ],
      [
       "Rules Manager",
       "مدير القواعد"
      ],
      [
       "cell range",
       "نطاق الخلايا"
      ]
     ],
     "explain": "عمود Applies to بيوريك النطاق اللي القاعدة شغالة عليه (زي =$C$31:$C$36). عمود Format بيوصف التنسيق، وRule اسم القاعدة."
    },
    {
     "n": "69",
     "ls": "lower",
     "q": "In the Conditional Formatting Rules Manager dialog from the lecture, which button opens the window containing \"Show Bar Only\"?",
     "o": [
      "New Rule...",
      "Edit Rule...",
      "Delete Rule",
      "Close"
     ],
     "a": 1,
     "terms": [
      [
       "Edit Rule...",
       "تعديل القاعدة"
      ],
      [
       "New Rule...",
       "قاعدة جديدة"
      ]
     ],
     "explain": "تعديل قاعدة موجودة (وتغيير خيار Show Bar Only) بيتعمل من زر Edit Rule... بعد ما تحدد القاعدة."
    },
    {
     "n": "70",
     "ls": "lower",
     "q": "Which Excel feature automatically continues a series or copies formulas and patterns across adjacent cells?",
     "o": [
      "Autosum",
      "Autofit",
      "Autofill",
      "Flash Filter"
     ],
     "a": 2,
     "terms": [
      [
       "Autofill",
       "التعبئة التلقائية"
      ],
      [
       "series",
       "سلسلة"
      ],
      [
       "handle",
       "مقبض التعبئة"
      ]
     ],
     "explain": "Autofill بيكمّل السلاسل والمعادلات والأنماط لما تسحب المربع الصغير في ركن الخلية. Autosum بيجمع بس."
    }
   ]
  }
 ]
};
