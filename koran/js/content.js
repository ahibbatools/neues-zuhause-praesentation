// ============================================================
//  Alahibba Koranakademie · Präsentation · nur Arabisch (Texte DE bleiben als Referenz)
//  عرض أكاديمية الأحبة للقرآن الكريم · بالألمانية والعربية
//  Quellen: Akademie-Webseite (Programme, Stufen, Anmeldung, Kontakt) + Angaben des Lehrers
// ============================================================
const T = (de, ar) => ({ de, ar });

window.SLIDES = [
  // 1 ── Titel
  { type: 'hero', img: 'mosque.jpg',
    kicker: T('ALAHIBBA-MOSCHEE · MÜNCHEN', 'مسجد الأحبّة · ميونخ'),
    title: T('Alahibba Koranakademie', 'أكاديمية الأحبة للقرآن الكريم'),
    sub: T('Unsere Schüler, unser Wettbewerb, unsere Ehrung', 'طلابنا ومسابقتنا وتكريمنا'),
    tag: T('Schuljahr 2026/2027', 'العام الدراسي ٢٠٢٦ / ٢٠٢٧'),
    notes: T('Herzlich willkommen. Heute stellen wir die Alahibba Koranakademie vor: wer bei uns lernt, wie der Wettbewerb aussieht und welche Schüler wir ehren.',
             'أهلاً بكم. نقدّم اليوم أكاديمية الأحبة للقرآن الكريم: من يتعلّم عندنا، وكيف ستكون المسابقة، ومن هم الطلاب الذين سنكرّمهم.') },

  // 2 ── Zahlen
  { type: 'numbers',
    kicker: T('DIE AKADEMIE IN ZAHLEN', 'الأكاديمية بالأرقام'),
    title: T('Eine wachsende Koran-Familie', 'أسرة قرآنية تكبر'),
    stats: [
      { v: 160, pre: T('über', 'أكثر من'), plus: true, h: T('Schüler:innen', 'طالب وطالبة'), p: T('lernen in diesem Jahr bei uns', 'يتعلّمون عندنا هذا العام') },
      { v: 5, h: T('Lehrkräfte', 'معلّمين'), p: T('begleiten die Kurse', 'يقودون الحلقات') },
      { v: 6, h: T('Lehrassistent:innen', 'مساعدين للمعلّمين'), p: T('unterstützen im Unterricht', 'يساندون في الحصص') },
      { v: 6, h: T('Programme', 'برامج دراسية'), p: T('für Kinder, Frauen und Männer', 'للأطفال والنساء والرجال') }
    ],
    items: [T('Von den Buchstaben bis zum Auswendiglernen und Wiederholen', 'من تعلّم الحروف إلى الحفظ والمراجعة'),
            T('Kurse für Kinder, Frauen und Männer in der Moschee', 'حلقات للصغار والكبار في رحاب المسجد'),
            T('Familienportal mit Terminen, Fortschritt und Übungen für zu Hause', 'بوابة للأسرة: المواعيد والتقدّم والتدريب في البيت'),
            T('Für Einsteiger und Fortgeschrittene', 'للمبتدئين وللمتقدّمين')],
    notes: T('Über 160 Schülerinnen und Schüler lernen in diesem Jahr bei uns. Dazu kommen fünf Lehrkräfte und sechs Assistentinnen und Assistenten, die den Unterricht unterstützen.',
             'يتعلّم عندنا هذا العام أكثر من ١٦٠ طالباً وطالبة. ويقود الحلقات خمسة معلّمين، ويساندهم ستة مساعدين في الحصص.') },

  // 3 ── Programme
  { type: 'cards',
    kicker: T('UNSERE PROGRAMME', 'برامجنا'),
    title: T('Sechs Programme, ein Ziel', 'ستة برامج وهدف واحد'),
    items: [
      { n: '١', h: T('Al-Qaida Al-Makkiya', 'القاعدة المكية'), p: T('Buchstaben und Vokalzeichen kennenlernen und das Lesen mit kurzen Suren üben.', 'لمن يبدأ بالحروف والحركات ويتمرّن على القراءة مع قصار السور.') },
      { n: '٢', h: T('Auswendiglernen durch Nachsprechen', 'الحفظ بالتلقين'), p: T('Die Lernenden hören der Lehrkraft zu, sprechen die Verse nach und lernen so Suren aus dem Dschuz’ ʿAmma.', 'يسمع الطالب الآيات من المعلّم ويردّدها، ويتدرّج في حفظ سور جزء عمّ.') },
      { n: '٣', h: T('Individuelles Auswendiglernen', 'الحفظ الفردي'), p: T('Die Lehrkraft begleitet jede:n Lernende:n, Sure für Sure und Vers für Vers.', 'يتابع المعلّم مع كل طالب موضع حفظه ومراجعته، سورةً سورة وآيةً آية.') },
      { n: '٤', h: T('Tadsch Al-Waqar', 'تاج الوقار'), p: T('Zwei Termine pro Woche, in getrennten Gruppen für Jüngere und Erwachsene.', 'مسار بحصّتين أسبوعيًّا، مع مجموعة للصغار وأخرى للكبار.') },
      { n: '٥', h: T('Kurse für Frauen und Mädchen', 'حلقات النساء والفتيات'), p: T('Kurse für erwachsene Frauen und eine eigene Gruppe für Mädchen im Jugendalter.', 'حلقات للدارسات البالغات ومجموعة مخصّصة لليافعات.') },
      { n: '٦', h: T('Kurse für Männer', 'حلقات الرجال'), p: T('Für Erwachsene, die an ihrer Rezitation und ihrem Auswendiglernen arbeiten möchten.', 'للبالغ الذي يريد أن يلتحق بحلقة لنفسه ويتابع قراءته وحفظه.') }
    ],
    notes: T('Sechs Programme: vom ersten Buchstaben mit der Al-Qaida Al-Makkiya über das Auswendiglernen durch Nachsprechen und individuelles Auswendiglernen bis zu den Kursen für Frauen, Mädchen und Männer. Tippt auf eine Karte, um sie hervorzuheben.',
             'ستة برامج: من الحرف الأول مع القاعدة المكية، مروراً بالحفظ بالتلقين والحفظ الفردي، وحتى حلقات النساء والفتيات والرجال. اضغطوا على أي بطاقة لإبرازها.') },

  // 4 ── Wettbewerb letztes Jahr
  { type: 'numbers', cols: 2,
    kicker: T('DER WETTBEWERB IM LETZTEN JAHR', 'مسابقة العام الماضي'),
    title: T('Ein Fest des Korans', 'عُرس قرآني'),
    stats: [
      { v: 120, pre: T('mehr als', 'أكثر من'), h: T('Teilnehmende', 'متسابق'), p: T('haben im letzten Jahr am Wettbewerb teilgenommen', 'شاركوا في مسابقة العام الماضي') },
      { v: 4000, pre: T('mehr als', 'أكثر من'), eur: true, h: T('Preise', 'جوائز'), p: T('wurden an die Teilnehmenden vergeben', 'وُزّعت على المتسابقين') }
    ],
    items: [],
    notes: T('Im letzten Jahr haben mehr als 120 Teilnehmende mitgemacht, und es wurden Preise im Wert von über 4.000 Euro vergeben. Dieses Jahr wollen wir daran anknüpfen.',
             'في العام الماضي شارك أكثر من ١٢٠ متسابقاً، ووُزّعت جوائز تتجاوز قيمتها ٤٠٠٠ يورو. ونريد هذا العام أن نبني على ذلك.') },

  // 5 ── Stufen dieses Jahr
  { type: 'levels',
    kicker: T('RAMADAN-WETTBEWERB 1448', 'مسابقة رمضان ١٤٤٨'),
    title: T('Die Stufen in diesem Jahr', 'مستويات هذا العام'),
    h1: T('Stufe', 'المستوى'), h2: T('Suren', 'المقرر'),
    rows: [
      { a: T('Unter 7 Jahren', 'أقل من ٧ سنوات'), b: T('Von Al-Fil bis An-Nas', 'من سورة الفيل إلى سورة الناس') },
      { a: T('Unter 10 Jahren', 'أقل من ١٠ سنوات'), b: T('Al-Balad, Asch-Schams und Al-Lail', 'البلد والشمس والليل') },
      { a: T('Unter 15 Jahren', 'أقل من ١٥ سنة'), b: T('Al-Mulk, Al-Qalam und Al-Haqqa', 'الملك والقلم والحاقة') },
      { a: T('Unter 18 Jahren', 'أقل من ١٨ سنة'), b: T('Al-Dschumuʿa, Al-Munafiqun und At-Taghabun', 'الجمعة والمنافقون والتغابن') },
      { a: T('Frauen', 'النساء'), b: T('Sure An-Nisa', 'سورة النساء'), hot: true },
      { a: T('Männer', 'الرجال'), b: T('Sure An-Nisa', 'سورة النساء'), hot: true }
    ],
    note: T('Es zählt das Alter am 1. Februar 2027. Wer an diesem Tag zehn wird, kann nicht mehr in der Stufe „unter 10“ antreten, aber eine höhere Stufe wählen.',
            'العبرة بعمر المتسابق يوم ١ فبراير ٢٠٢٧. فمن أتمّ العاشرة في ذلك اليوم لا يدخل فئة «أقل من ١٠ سنوات»، ويمكنه اختيار فئة أعلى تناسبه.'),
    notes: T('Dieses Jahr gibt es sechs Stufen – von den kurzen Suren für die Kleinsten bis zur Sure An-Nisa für Frauen und Männer. Für das Alter zählt der 1. Februar 2027.',
             'هذا العام ستة مستويات: من قصار السور للصغار وحتى سورة النساء للنساء والرجال. والعبرة في العمر بيوم ١ فبراير ٢٠٢٧.') },

  // 6 ── Hauptpreis: Umra
  { type: 'prize',
    kicker: T('DER HAUPTPREIS', 'الجائزة الكبرى'),
    title: T('Eine Umra für den ersten Platz', 'رحلة عمرة للمركز الأول'),
    text: T('Wer in der Stufe „Sure An-Nisa“ den ersten Platz belegt – bei den Männern und bei den Frauen –, gewinnt eine Umra.',
            'الفائز بالمركز الأول في مستوى «سورة النساء» فقط – من الرجال ومن النساء – يفوز برحلة عمرة.'),
    big: T('عمرة', 'عمرة'), lab: T('Umra', 'رحلة عمرة'),
    notes: T('Der Hauptpreis: Wer in der Stufe Sure An-Nisa den ersten Platz belegt, bei Männern und Frauen, gewinnt eine Umra.',
             'الجائزة الكبرى: الفائز بالمركز الأول في مستوى سورة النساء فقط، من الرجال ومن النساء، يفوز برحلة عمرة.') },

  // 7 ── Ehrung (Abschnitt)
  { type: 'section',
    kicker: T('EHRUNG', 'التكريم'),
    title: T('Wir ehren unsere herausragenden Schüler', 'نكرّم طلابنا المتميّزين'),
    text: T('Menschen, die mit Ausdauer und Liebe zum Koran gelernt haben.', 'طلاب تعلّموا بالصبر وحبّ القرآن.'),
    notes: T('Nun kommen wir zu den Menschen, die wir heute ehren möchten.', 'والآن نأتي إلى الذين نودّ تكريمهم اليوم.') },

  // 8 ── Ehrentafel
  { type: 'board',
    kicker: T('EHRENTAFEL', 'لوحة الشرف'),
    title: T('Unsere Geehrten', 'المكرَّمون'),
    people: [
      { name: T('Hussein Qatamesh', 'حسين قطامش'), what: T('Den gesamten Koran abgeschlossen', 'ختم القرآن كاملاً'), f: 1 },
      { name: T('Bilal Shaaban', 'بلال شعبان'), what: T('Die Hälfte des Korans gelernt', 'حفظ نصف القرآن'), f: .5 },
      { name: T('Yusuf Abdelrahim', 'يوسف عبدالرحيم'), what: T('Ein Viertel des Korans gelernt', 'حفظ ربع القرآن'), f: .25 },
      { name: T('Leen Hamad', 'لين حمد'), what: T('Fünf Dschuz des Korans gelernt', 'حفظ ٥ أجزاء من القرآن'), f: 5 / 30, ic: '٥' },
      { name: T('Mohammed Abu Warda', 'محمد أبو وردة'), what: T('Von den Buchstaben zum Lesen und Auswendiglernen', 'من الحروف إلى القراءة والحفظ'), f: 0, ic: '★' },
      { name: T('Valentin', 'ڤالنتين'), what: T('Von den Buchstaben zu den kleinen Suren', 'من الحروف إلى السور الصغيرة'), f: 0, ic: '★' }
    ],
    notes: T('Sechs Schüler ehren wir heute: Hussein Qatamesh, Bilal Shaaban, Yusuf Abdelrahim, Leen Hamad, Mohammed Abu Warda und Valentin.',
             'نكرّم اليوم ستة طلاب: حسين قطامش، وبلال شعبان، ويوسف عبدالرحيم، ولين حمد، ومحمد أبو وردة، وڤالنتين.') },

  // 9 ── Hussein
  { type: 'honor', f: 1, video: { src: 'assets/video/hussein.mp4', poster: 'assets/video/hussein-poster.jpg',
      hint: T('Zum Ansehen auf Play tippen – das Video wird erst dann geladen.', 'اضغط تشغيل للمشاهدة – لن يُحمَّل الفيديو إلا عندئذٍ.') },
    kicker: T('EHRUNG', 'التكريم'),
    name: T('Hussein Qatamesh', 'حسين قطامش'),
    what: T('Den gesamten Koran abgeschlossen', 'ختم القرآن كاملاً'),
    ring: T('Ganzer Koran', 'القرآن كاملاً'),
    text: T('Ein besonderer Moment für unsere Akademie: Hussein hat den gesamten Koran abgeschlossen. Hört selbst.', 'لحظة مميّزة لأكاديميتنا: أتمّ حسين ختم القرآن الكريم كاملاً. استمعوا إليه.'),
    notes: T('Wir ehren Hussein Qatamesh: Er hat den gesamten Koran abgeschlossen. Dazu zeigen wir ein kurzes Video.', 'نكرّم حسين قطامش الذي ختم القرآن كاملاً. وسنعرض فيديو قصيراً له.') },

  // 10 ── Bilal
  { type: 'honor', f: .5,
    kicker: T('EHRUNG', 'التكريم'),
    name: T('Bilal Shaaban', 'بلال شعبان'),
    what: T('Die Hälfte des Korans gelernt', 'حفظ نصف القرآن'),
    ring: T('Hälfte', 'النصف'),
    text: T('Mit Ausdauer und Disziplin hat Bilal die Hälfte des Korans gelernt – ein großer Schritt auf dem Weg.', 'بصبر وانضباط حفظ بلال نصف القرآن الكريم – خطوة كبيرة على الطريق.'),
    notes: T('Wir ehren Bilal Shaaban: Er hat die Hälfte des Korans gelernt.', 'نكرّم بلال شعبان الذي حفظ نصف القرآن.') },

  // 11 ── Yusuf
  { type: 'honor', f: .25,
    kicker: T('EHRUNG', 'التكريم'),
    name: T('Yusuf Abdelrahim', 'يوسف عبدالرحيم'),
    what: T('Ein Viertel des Korans gelernt', 'حفظ ربع القرآن'),
    ring: T('Viertel', 'الربع'),
    text: T('Yusuf hat ein Viertel des Korans gelernt und geht seinen Weg mit Freude weiter.', 'حفظ يوسف ربع القرآن الكريم ويواصل طريقه بفرح.'),
    notes: T('Wir ehren Yusuf Abdelrahim: Er hat ein Viertel des Korans gelernt.', 'نكرّم يوسف عبدالرحيم الذي حفظ ربع القرآن.') },

  // 11b ── Leen
  { type: 'honor', f: 5 / 30, ic: '٥',
    kicker: T('EHRUNG', 'التكريم'),
    name: T('Leen Hamad', 'لين حمد'),
    what: T('Fünf Dschuz des Korans gelernt', 'حفظ ٥ أجزاء من القرآن'),
    ring: T('5 Dschuz', '٥ أجزاء'),
    text: T('Leen hat fünf Dschuz des Korans gelernt und geht ihren Weg mit Eifer weiter.', 'حفظت لين خمسة أجزاء من القرآن الكريم وتواصل طريقها باجتهاد.'),
    notes: T('Wir ehren Leen Hamad: Sie hat fünf Dschuz des Korans gelernt.', 'نكرّم لين حمد التي حفظت خمسة أجزاء من القرآن.') },

  // 12 ── Mohammed Abu Warda
  { type: 'honor', journey: [T('Buchstaben', 'الحروف'), T('Lesen', 'القراءة'), T('Auswendiglernen', 'الحفظ'), T('Wettbewerb', 'المسابقة')],
    kicker: T('EHRUNG', 'التكريم'),
    name: T('Mohammed Abu Warda', 'محمد أبو وردة'),
    what: T('Ein junger Mann der Akademie mit einem besonderen Weg', 'أحد شباب الأكاديمية وله رحلة مميّزة'),
    text: T('Mohammed hat in kurzer Zeit lesen gelernt – fast von den Buchstaben an. Heute liest und lernt er auswendig und möchte in diesem Jahr am Wettbewerb in der Stufe „Sure An-Nisa“ teilnehmen.',
            'تعلّم محمد القراءة في وقت قصير، وبدأ تقريباً من الحروف. والآن يقرأ ويحفظ ويحاول أن يشارك في المسابقة هذا العام في فئة «سورة النساء».'),
    extra: T('Am Festtag rezitiert er etwa zwei Minuten lang Verse aus der Sure An-Nisa – er liest sehr gut und hat eine schöne Stimme.',
             'وفي يوم الحفل سيقرأ آيات من سورة النساء لمدة دقيقتين تقريباً – فقراءته جيدة وله صوت حسن.'),
    notes: T('Mohammed Abu Warda hat in kurzer Zeit lesen gelernt, fast von den Buchstaben an. Heute liest und lernt er auswendig. Wir bereiten Verse aus der Sure An-Nisa vor, die er heute etwa zwei Minuten lang rezitiert.',
             'محمد أبو وردة تعلّم القراءة في وقت قصير وبدأ تقريباً من الحروف. والآن يقرأ ويحفظ. وقد جهّزنا آيات من سورة النساء سيقرؤها الآن لمدة دقيقتين تقريباً.') },

  // 13 ── Valentin
  { type: 'honor', journey: [T('Buchstaben', 'الحروف'), T('Al-Makkiya', 'القاعدة المكية'), T('Kurze Suren', 'السور الصغيرة')],
    kicker: T('EHRUNG', 'التكريم'),
    name: T('Valentin', 'ڤالنتين'),
    what: T('Ein deutscher Schüler mit großem Eifer', 'طالب ألماني مجتهد'),
    text: T('Valentin hat bei uns das Buch Al-Qaida Al-Makkiya gelernt und begann bei den Buchstaben. Jetzt fängt er an, kurze Suren auswendig zu lernen.',
            'تعلّم ڤالنتين عندنا كتاب القاعدة المكية وبدأ من الحروف، والآن بدأ في تعلّم حفظ السور الصغيرة.'),
    notes: T('Valentin, ein deutscher Schüler, hat mit den Buchstaben begonnen, Al-Qaida Al-Makkiya gelernt und fängt nun an, kurze Suren auswendig zu lernen.',
             'ڤالنتين، طالب ألماني، بدأ من الحروف وتعلّم القاعدة المكية، والآن بدأ في حفظ السور الصغيرة.') },

  // 14 ── Anmeldung
  { type: 'steps',
    kicker: T('MITMACHEN', 'انضم إلينا'),
    title: T('So melden Sie sich an', 'كيف تلتحق بالأكاديمية'),
    steps: [
      { h: T('Niveau wählen und Antrag stellen', 'اختيار المستوى وإرسال الطلب'), p: T('Geben Sie die Kontakt- und Lerndaten an und wählen Sie das passende Niveau.', 'أدخل بيانات التواصل والدارس واختر المستوى الأقرب إليه.') },
      { h: T('Prüfung des Antrags', 'مراجعة الطلب'), p: T('Die Akademie kann Sie zur Einstufung einladen. Anträge auf der Warteliste werden berücksichtigt, sobald ein Platz frei wird.', 'قد تدعوك الأكاديمية إلى لقاء لتحديد المستوى. وإذا كان التسجيل على قائمة الانتظار، يبقى الطلب للمراجعة عند توفر مكان.') },
      { h: T('Bestätigung von Gruppe und Termin', 'تأكيد الفصل والموعد'), p: T('Nach Aufnahme und Gruppenzuteilung steht der Stundenplan bereit – die Familie sieht ihn im Portal.', 'بعد القبول والتسكين يظهر جدول الدارس، وتتابعه الأسرة من البوابة.') }
    ],
    note: T('Ein Antrag pro Lernende:n. Die Gebühren hängen vom Programm und von der Zahl der Termine ab.', 'طلب لكل دارس. وتتوقف الرسوم على البرنامج وعدد الحصص.'),
    notes: T('Die Anmeldung ist einfach: Antrag stellen, Prüfung, Bestätigung von Gruppe und Termin. Ein Antrag pro Lernender oder Lernendem.',
             'التسجيل بسيط: تقديم الطلب، ثم المراجعة، ثم تأكيد الفصل والموعد. طلب لكل دارس.') },

  // 15 ── Abschluss
  { type: 'closing',
    title: T('Wir freuen uns auf euch!', 'نسعد بانضمامكم!'),
    dua: T('جزاكم الله خيراً', 'جزاكم الله خيراً'),
    thanks: T('Herzlichen Glückwunsch allen Geehrten – und vielen Dank für Ihre Unterstützung.', 'مبارك لجميع المكرَّمين – وشكراً جزيلاً على دعمكم.'),
    phoneL: T('Telefon der Akademie', 'هاتف الأكاديمية'), addrL: T('Anschrift des Trägers', 'عنوان الجهة المشغّلة'),
    notes: T('Vielen Dank! Bei Fragen zur Anmeldung erreichen Sie uns telefonisch oder direkt hier in der Moschee.', 'شكراً لكم! للاستفسار عن التسجيل تواصلوا معنا هاتفياً أو هنا في المسجد.') }
];

// Oberfläche · واجهة التطبيق
window.UI = {
  de: { choose: 'Sprache wählen', chooseSub: 'Bitte wähle deine Sprache für die Präsentation.', live: 'Live', offline: 'Verbindung wird aufgebaut …',
        follow: 'Zurück zum Vortrag', prev: 'Zurück', next: 'Weiter', lang: 'Sprache', of: 'von', slide: 'Folie',
        footer: 'Alahibba Koranakademie', waiting: 'Warte auf den Vortragenden …', browsing: 'Du blätterst selbst' },
  ar: { choose: 'اختر اللغة', chooseSub: 'يرجى اختيار لغة العرض.', live: 'مباشر', offline: 'جارٍ الاتصال …',
        follow: 'العودة إلى العرض', prev: 'السابق', next: 'التالي', lang: 'اللغة', of: 'من', slide: 'شريحة',
        footer: 'أكاديمية الأحبة للقرآن الكريم', waiting: 'بانتظار المحاضر …', browsing: 'أنت تتصفّح بنفسك' }
};
