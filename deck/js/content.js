// ============================================================
//  Inhalt aller 23 Folien · Deutsch + Arabisch
//  محتوى الشرائح الثلاث والعشرين · بالألمانية والعربية
// ============================================================
const T = (de, ar) => ({ de, ar });

window.SLIDES = [
  // 1 ── Titelbild (Einladungsplakat)
  { type: 'cover', img: 'cover.jpg',
    notes: T('Herzlich willkommen zur Jahreskonferenz „Mihrab & Wirkung“ – 16 Jahre Alahibba.',
             'أهلاً وسهلاً بكم في الملتقى السنوي «محراب وأثر» – ستة عشر عاماً من عمر الأحبّة.') },

  // 2 ── Titel
  { type: 'title',
    title: T('Unser neues Zuhause', 'بيتنا الجديد'),
    sub: T('Das neue Gebäude der Al-Ahibba Moschee', 'المبنى الجديد لمسجد الأحبّة'),
    tag: T('مستقبلنا يبدأ الآن!', 'مستقبلنا يبدأ الآن!'),
    conf: T('Jahreskonferenz „Mihrab & Wirkung“ · 13.12.2026', 'الملتقى السنوي «محراب وأثر» · 13.12.2026'),
    notes: T('Heute zeigen wir, wo die Reise hingeht: unser neues Gebäude, wie es aussehen soll, wie wir planen und wo wir finanziell stehen.',
             'اليوم نُريكم وجهة رحلتنا: مبنانا الجديد، وكيف نتصوّره، وكيف نخطّط له، وأين نقف مالياً.') },

  // 2a ── Zum Einstieg: Die Hummel (neu aus der überarbeiteten PowerPoint)
  { type: 'story', img: 'hummel.png',
    kicker: T('ZUM EINSTIEG', 'للتمهيد'),
    title: T('Die Hummel fliegt trotzdem', 'النحلة الطنّانة تطير رغم ذلك'),
    lines: [
      T('Der Legende nach dürfte die Hummel gar nicht fliegen: Ihr Körper ist zu schwer, ihre Flügel sind zu klein.',
        'يُحكى أنّ النحلة الطنّانة لا يُفترض أن تطير أصلاً: فجسمها ثقيل جداً وجناحاها صغيران.'),
      T('Sie fliegt trotzdem – weil sie nicht weiß, dass sie es angeblich nicht kann.',
        'لكنها تطير رغم ذلك – لأنها لا تعلم أنها «لا تستطيع».'),
      T('Und sie hört nie auf, mit den Flügeln zu schlagen.',
        'وهي لا تتوقف أبداً عن رفرفة جناحيها.')
    ],
    theory: T('Theorie:', 'النظرية:'), theory2: T('kann nicht fliegen', 'لا تستطيع الطيران'), reality: T('Realität: sie fliegt!', 'الواقع: إنها تطير!'),
    lw: T('Kleine Flügel', 'جناحان صغيران'), lb: T('Schwerer Körper', 'جسم ثقيل'),
    notes: T('Kennt ihr die Geschichte von der Hummel? Man erzählt sich, dass sie nach den Regeln der Physik eigentlich gar nicht fliegen könnte – zu schwerer Körper, zu kleine Flügel. Aber die Hummel weiß davon nichts. Sie schlägt mit den Flügeln und fliegt trotzdem.',
             'هل تعرفون قصة النحلة الطنّانة؟ يُقال إنها بحسب قوانين الفيزياء لا يُفترض أن تطير أصلاً – جسم ثقيل وجناحان صغيران. لكنها لا تعلم بذلك. فترفرف بجناحيها وتطير رغم ذلك.') },

  // 2b ── Und wir? Die Hummel und unsere Gemeinde
  { type: 'compare',
    kicker: T('UND WIR?', 'ونحن؟'),
    title: T('Unser Projekt ist wie die Hummel', 'مشروعنا مثل النحلة الطنّانة'),
    h1: T('DIE HUMMEL', 'النحلة الطنّانة'), h2: T('UNSERE GEMEINDE', 'جماعتنا'),
    rows: [
      [T('Schwerer Körper', 'جسم ثقيل'), T('Ein großes Projekt: über 3 Mio. € Gesamtkosten', 'مشروع كبير: أكثر من 3 ملايين يورو إجمالي التكاليف')],
      [T('Kleine Flügel', 'جناحان صغيران'), T('Begrenzte eigene Mittel – wir sind eine Gemeinde, kein Konzern', 'إمكانات ذاتية محدودة – نحن جماعة لا شركة كبرى')],
      [T('Unermüdlicher Flügelschlag', 'رفرفة لا تتوقف'), T('Unser Einsatz: Spenden, Planung und Ehrenamt', 'جهدنا: التبرعات والتخطيط والعمل التطوعي')],
      [T('Sie fliegt trotzdem', 'ومع ذلك تطير'), T('Das Gebäude ist gekauft – 965.500 € sind bereits bezahlt', 'المبنى مُشترى – وقد دُفع منه 965.500 يورو')]
    ],
    ayah: 'وَمَن يَتَوَكَّلْ عَلَى ٱللَّهِ فَهُوَ حَسْبُهُۥ',
    ayahTr: T('Wer auf Allah vertraut, dem genügt Er. (sinngemäß, Sure 65, Vers 3)', 'سورة الطلاق، الآية 3'),
    notes: T('Genau wie die Hummel: Auf dem Papier ist unser Projekt eigentlich zu groß für uns. Aber wir haben schon so viel geschafft – das Gebäude ist gekauft. Wir schlagen weiter mit den Flügeln, und den Rest legen wir in Allahs Hände. Wer auf Allah vertraut, dem genügt Er.',
             'تماماً مثل النحلة: على الورق مشروعنا أكبر منا. لكننا أنجزنا الكثير – المبنى مُشترى. سنواصل الرفرفة ونترك الباقي بيد الله. ومن يتوكل على الله فهو حسبه.') },

  // 2b ── Alahibba in Zahlen (Quelle: alahibba.de/de/donation)
  { type: 'numbers',
    kicker: T('ALAHIBBA IN ZAHLEN', 'الأحبّة بالأرقام'),
    title: T('Eine lebendige Gemeinde', 'جماعة نابضة بالحياة'),
    stats: [
      { v: 2010, plain: true, h: T('Gegründet', 'تأسّس'), p: T('als gemeinnütziger Verein', 'كجمعية غير ربحية') },
      { v: 400, pre: T('bis zu', 'حتى'), h: T('Besucher', 'مصلٍّ'), p: T('beim Freitagsgebet', 'في صلاة الجمعة') },
      { v: 287, h: T('Mitglieder', 'عضواً'), p: T('aktive Vereinsmitglieder', 'نشطاً في الجمعية') },
      { v: 120, h: T('Schüler:innen', 'طالب وطالبة'), p: T('besuchen jährlich unsere Akademien', 'يلتحقون سنوياً بأكاديمياتنا') }
    ],
    items: [T('Freitagsgebet auf Deutsch und Arabisch', 'خطبة وصلاة الجمعة بالألمانية والعربية'), T('Tarawih und Qiyam im Ramadan', 'التراويح والقيام في رمضان'),
            T('Vorträge, Konferenzen, Kurse und Feste', 'محاضرات ومؤتمرات ودورات واحتفالات'), T('Unterricht mit Simultanübersetzung', 'دروس بترجمة فورية لغير الناطقين بالعربية')],
    notes: T('Bevor wir über das Gebäude sprechen: Das ist die Gemeinde, für die wir bauen. Seit 2010 gewachsen, mit bis zu 400 Betenden am Freitag, 287 aktiven Mitgliedern und 120 Schülerinnen und Schülern in unseren Akademien.',
             'قبل أن نتحدث عن المبنى: هذه هي الجماعة التي نبني من أجلها. نمَت منذ عام 2010، ويحضر الجمعة حتى 400 مصلٍّ، ولدينا 287 عضواً نشطاً و120 طالباً وطالبة في أكاديمياتنا.') },

  // 3 ── Highlight: Fläche
  { type: 'area',
    kicker: T('DAS HIGHLIGHT', 'الأبرز'),
    title: T('Mehr Fläche, mehr Möglichkeiten', 'مساحة أكبر وفرص أوسع'),
    before: T('Bisher', 'حتى الآن'), after: T('Neues Gebäude', 'المبنى الجديد'),
    from: 610, to: 780, diff: 170, approx: T('ca.', 'حوالي'), unit: T('m²', 'م²'),
    text: T('Rund 28 % mehr Platz für Gebet, Bildung, Familien und Jugend – und einer der Hauptgründe, warum die Baukosten steigen.',
            'نحو 28٪ مساحة إضافية للصلاة والتعليم والأسر والشباب، وهي من أهم أسباب ارتفاع تكاليف البناء.'),
    notes: T('Das ist unser Highlight: Wir wachsen von 610 auf rund 780 Quadratmeter. 170 Quadratmeter mehr Raum für unsere Gemeinde. Natürlich bedeutet die Erweiterung auch höhere Kosten – dazu später mehr.',
             'هذا هو الأبرز: ننتقل من 610 إلى نحو 780 متراً مربعاً، أي 170 متراً مربعاً إضافية لجماعتنا. وطبعاً تعني التوسعة تكاليف أعلى، وسنعود إلى ذلك لاحقاً.') },

  // 4 ── Vision (Foto)
  { type: 'photo', img: 'vision.jpg', pos: 'center',
    kicker: T('ENTWURF · UNSERE VISION', 'تصميم أوّلي · رؤيتنا'),
    title: T('So soll unsere Moschee aussehen', 'هكذا نتخيّل مسجدنا'),
    text: T('Modern, schön und einladend – ein Ort, an dem sich jeder willkommen fühlt.',
            'عصري وجميل ومُرحِّب، مكان يشعر فيه كل إنسان بأنه مرحَّب به.'),
    notes: T('Das ist unsere Vision vom neuen Gebäude. Wie viel davon wir umsetzen können, hängt von den finanziellen Möglichkeiten ab – und damit auch von eurer Unterstützung.',
             'هذه رؤيتنا للمبنى الجديد. وما نستطيع تنفيذه منها يتوقف على إمكاناتنا المالية، وبالتالي على دعمكم.') },

  // 5 ── Seitenansicht
  { type: 'photo', img: 'side.jpg', pos: 'center',
    kicker: T('ENTWURF · SEITENANSICHT', 'تصميم أوّلي · منظر جانبي'),
    title: T('Offen, hell und gut erreichbar', 'مفتوح ومضيء وسهل الوصول'),
    text: T('Im Erdgeschoss der Speiseraum mit Zugang zur Terrasse.',
            'في الطابق الأرضي قاعة الطعام مع منفذ إلى الشرفة.'),
    notes: T('Hier die Seitenansicht. Unten seht ihr den Speiseraum, in dem wir gemeinsam Iftar machen und feiern können.',
             'هذا هو المنظر الجانبي. في الأسفل ترون قاعة الطعام التي سنفطر فيها ونحتفل معاً.') },

  // 6 ── Mihrab
  { type: 'photo', img: 'mihrab.jpg', pos: 'center', badge: T('8 × 5 m', '8 × 5 م'),
    kicker: T('ENTWURF · MIHRAB & WIRKUNG', 'تصميم أوّلي · محراب وأثر'),
    title: T('Das Herz unseres Gebetsraums', 'قلب مصلّانا'),
    text: T('Die Gebetswand mit Mihrab und Minbar – ein würdiger Ort für das tägliche Gebet und das Freitagsgebet.',
            'جدار القبلة مع المحراب والمنبر، مكان يليق بالصلاة اليومية وصلاة الجمعة.'),
    notes: T('Passend zum Motto unserer Konferenz, „Mihrab & Wirkung“: So stellen wir uns die Gebetswand vor, acht Meter breit und fünf Meter hoch.',
             'وانسجاماً مع شعار ملتقانا «محراب وأثر»، هكذا نتصوّر جدار القبلة: بعرض ثمانية أمتار وارتفاع خمسة أمتار.') },

  // 7 ── Räume
  { type: 'rooms',
    kicker: T('WAS ENTSTEHT', 'ما الذي سيُبنى'),
    title: T('Räume für die ganze Gemeinschaft', 'مساحات للمجتمع كله'),
    items: [
      { h: T('Gebetsbereich', 'قاعة الصلاة'), p: T('Ein würdiger Ort für das tägliche Gebet, das Freitagsgebet und Veranstaltungen.', 'مكان يليق بالصلاة اليومية وصلاة الجمعة والفعاليات.'), go: 5 },
      { h: T('Frauenbereich · ca. 180 m²', 'قسم النساء · حوالي 180 م²'), p: T('Mit separatem Eingang, kleiner Teeküche und eigenem Waschbereich.', 'بمدخل منفصل ومطبخ شاي صغير ومكان وضوء خاص.'), go: 7 },
      { h: T('Fünf Unterrichtsräume', 'خمس قاعات دراسية'), p: T('Für Koran- und Arabischunterricht und islamische Bildung.', 'لتعليم القرآن واللغة العربية والعلوم الإسلامية.'), go: 8 },
      { h: T('Kinder & Jugend', 'الأطفال والشباب'), p: T('Mehrzweckraum mit Spielmöglichkeiten, Krabbelraum und Raum für Jugendarbeit.', 'غرفة متعددة الأغراض مع ألعاب، وغرفة للزحف، ومساحة للعمل الشبابي.'), go: 10 },
      { h: T('Professionelle Küche', 'مطبخ احترافي'), p: T('Groß und gut ausgestattet für Veranstaltungen und gemeinsames Essen.', 'واسع ومجهّز جيداً للفعاليات والطعام المشترك.'), go: 11 },
      { h: T('Speiseraum mit Terrasse', 'قاعة طعام مع شرفة'), p: T('Für gemeinsame Iftars, Feiern und Begegnungen.', 'لإفطارات جماعية وأفراح ولقاءات.'), go: 11 }
    ],
    more: T('Mehr dazu', 'المزيد'),
    notes: T('Ein Gebäude für alle: Männer, Frauen, Kinder, Jugendliche und Familien finden hier ihren Platz.',
             'مبنى للجميع: الرجال والنساء والأطفال والشباب والأسر، لكلٍّ منهم هنا مكانه.') },

  // 7b ── Grundrisse (Quelle: campaign.alahibba.de)
  { type: 'floors',
    kicker: T('GRUNDRISSE', 'مخططات الطوابق'),
    title: T('Drei Etagen, viele Möglichkeiten', 'ثلاثة طوابق وإمكانات كثيرة'),
    warn: T('Visualisierung einer möglichen Aufteilung – nicht der endgültige Plan.', 'تصوّر لتوزيع محتمل، وليس المخطط النهائي.'),
    floors: [
      { tab: T('Erdgeschoss', 'الطابق الأرضي'), img: 'plan-eg.jpg', w: 1344, h: 800, badges: true,
        legend: [
          [1, T('Gebetssaal', 'قاعة الصلاة'), [[870, 400]]], [2, T('Mihrab', 'المحراب'), [[1190, 390]]],
          [3, T('Wasch- und WC-Bereich', 'مكان الوضوء ودورات المياه'), [[215, 215], [210, 300], [410, 255]]],
          [4, T('Büro und Technik', 'المكتب وغرفة التقنية'), [[545, 300]]], [5, T('Treppenhaus', 'الدرج'), [[220, 395]]],
          [6, T('Arbeits- und Lernräume', 'غرف العمل والدراسة'), [[215, 495], [215, 600], [520, 530]]],
          [7, T('Wendeltreppe', 'الدرج الحلزوني'), [[675, 575]]], [8, T('Garage', 'المرآب'), [[520, 690]]] ] },
      { tab: T('1. Obergeschoss', 'الطابق الأول'), img: 'floor-1.jpg', w: 1200, h: 1007,
        legend: [
          [1, T('Gebetssaal der Frauen', 'قاعة صلاة النساء'), [[286, 524], [862, 745]]], [2, T('Sanitär und Waschbereich', 'دورات المياه والوضوء'), [[559, 823]]],
          [3, T('Lounge', 'صالة استراحة'), [[822, 333]]], [4, T('Küche', 'المطبخ'), [[1017, 378]]], [5, T('Treppenhaus', 'الدرج'), [[568, 525]]] ] },
      { tab: T('2. Obergeschoss', 'الطابق الثاني'), img: 'plan-og2.jpg', w: 1232, h: 864, badges: true,
        legend: [
          [1, T('Drei Unterrichtsräume', 'ثلاث قاعات دراسية'), [[255, 265], [470, 265], [665, 265]]], [2, T('Lounge', 'صالة استراحة'), [[905, 265]]],
          [3, T('Bibliothek', 'المكتبة'), [[705, 585]]], [4, T('Küche', 'المطبخ'), [[480, 585]]],
          [5, T('Sanitär', 'دورات المياه'), [[150, 540], [295, 545]]], [6, T('Treppenhaus', 'الدرج'), [[255, 395]]],
          [7, T('Terrasse', 'الشرفة'), [[1020, 610]]], [8, T('Flur', 'الممر'), [[560, 385]]] ] }
    ],
    notes: T('Und so könnte das Haus innen aussehen: im Erdgeschoss der Gebetssaal, im ersten Stock der Gebetssaal der Frauen, ganz oben Unterrichtsräume und Terrasse. Tippt auf die Etagen und auf die Räume. Wichtig: Das ist eine Visualisierung, nicht der endgültige Plan.',
             'وهكذا يمكن أن يبدو المبنى من الداخل: في الطابق الأرضي قاعة الصلاة، وفي الأول قاعة صلاة النساء، وفي الأعلى القاعات الدراسية والشرفة. المسوا الطوابق والغرف. مهم: هذا تصوّر وليس المخطط النهائي.') },

  // 8–12 ── Beispielbilder
  { type: 'feature', img: 'women.jpg', tag: T('BEISPIELBILD', 'صورة توضيحية'),
    kicker: T('FRAUENBEREICH · CA. 180 M²', 'قسم النساء · حوالي 180 م²'),
    title: T('Ein eigener Raum für Frauen', 'مساحة خاصة بالنساء'),
    sub: T('Selbstständig, geschützt und gut ausgestattet.', 'مستقلّة ومحميّة ومجهّزة جيداً.'),
    bullets: [T('Separater Eingang', 'مدخل منفصل'), T('Kleine Teeküche', 'مطبخ شاي صغير'), T('Eigener Waschbereich', 'مكان وضوء خاص')],
    notes: T('Unsere Schwestern bekommen einen eigenen Bereich von rund 180 Quadratmetern: mit eigenem Eingang, Teeküche und Waschbereich – für Gebet, Unterricht und Begegnung.',
             'لأخواتنا قسم خاص بمساحة نحو 180 متراً مربعاً: بمدخل خاص ومطبخ شاي ومكان وضوء، للصلاة والتعلّم واللقاء.') },
  { type: 'feature', img: 'school.jpg', tag: T('BEISPIELBILD', 'صورة توضيحية'),
    kicker: T('BILDUNG', 'التعليم'),
    title: T('Fünf moderne Unterrichtsräume', 'خمس قاعات دراسية حديثة'),
    sub: T('Lernen mit zeitgemäßer Ausstattung.', 'تعلّم بتجهيزات عصرية.'),
    bullets: [T('Digitale Tafeln', 'سبّورات رقمية'), T('Koran- und Arabischunterricht', 'دروس القرآن واللغة العربية'), T('Islamische Bildung für alle Altersgruppen', 'تعليم إسلامي لجميع الأعمار')],
    notes: T('Fünf Klassenzimmer, modern ausgestattet, zum Beispiel mit digitalen Tafeln. So wird Lernen für unsere Kinder und Erwachsenen anschaulich und zeitgemäß.',
             'خمس قاعات دراسية بتجهيزات حديثة، مثل السبّورات الرقمية. وهكذا يصبح التعلّم لأطفالنا وكبارنا أوضح وأقرب إلى العصر.') },
  { type: 'feature', img: 'youth.jpg', tag: T('BEISPIELBILD', 'صورة توضيحية'),
    kicker: T('JUGEND', 'الشباب'),
    title: T('Ein Raum für unsere Jugend', 'مكان لشبابنا'),
    sub: T('Damit Jugendliche gerne kommen und bleiben.', 'ليحبّ الشباب القدوم ويبقوا معنا.'),
    bullets: [T('Begegnung und Gemeinschaft', 'لقاء وجماعة'), T('Freizeit und gemeinsame Aktivitäten', 'أوقات فراغ وأنشطة مشتركة'), T('Orientierung und Jugendarbeit', 'توجيه وعمل شبابي')],
    notes: T('Unsere Jugendlichen brauchen einen Ort, an dem sie sich wohlfühlen – zum Treffen, Spielen und Lernen.',
             'شبابنا يحتاجون إلى مكان يشعرون فيه بالراحة، للقاء واللعب والتعلّم.') },
  { type: 'feature', img: 'kids.jpg', tag: T('BEISPIELBILD', 'صورة توضيحية'),
    kicker: T('KINDER', 'الأطفال'),
    title: T('Platz für die Kleinsten', 'مكان لأصغرنا'),
    sub: T('Sicher, hell und kindgerecht.', 'آمن ومضيء ومناسب للأطفال.'),
    bullets: [T('Mehrzweckraum mit Spielmöglichkeiten', 'غرفة متعددة الأغراض مع أماكن للعب'), T('Eigener Krabbelraum für Kleinkinder', 'غرفة خاصة لزحف الأطفال الصغار'), T('Eltern können in Ruhe beten und lernen', 'يستطيع الأهل الصلاة والتعلّم بطمأنينة')],
    notes: T('Auch an die Kleinsten ist gedacht: ein Spielraum und ein eigener Krabbelraum. So können Eltern in Ruhe beten und am Unterricht teilnehmen.',
             'فكّرنا أيضاً بالصغار: غرفة للعب وغرفة خاصة للزحف، ليصلّي الأهل ويحضروا الدروس بطمأنينة.') },
  { type: 'feature', img: 'kitchen.jpg', tag: T('BEISPIELBILD', 'صورة توضيحية'),
    kicker: T('GEMEINSCHAFT', 'المجتمع'),
    title: T('Küche und Speiseraum', 'المطبخ وقاعة الطعام'),
    sub: T('Ein Ort, an dem wir zusammenkommen.', 'مكان نجتمع فيه.'),
    bullets: [T('Professionell ausgestattete Küche', 'مطبخ مجهّز باحتراف'), T('Gemeinsame Iftars und Feiern', 'إفطارات واحتفالات مشتركة'), T('Direkter Zugang zur Terrasse', 'منفذ مباشر إلى الشرفة')],
    notes: T('Eine große, professionelle Küche und ein Speiseraum mit Terrasse – für unsere gemeinsamen Iftars, Feste und Begegnungen.',
             'مطبخ كبير واحترافي وقاعة طعام مع شرفة، لإفطاراتنا وأفراحنا ولقاءاتنا المشتركة.') },

  // 13 ── Klima
  { type: 'cards4',
    kicker: T('KLIMATISIERUNG & DÄMMUNG · CA. 100.000 €', 'التكييف والعزل · حوالي 100.000 €'),
    title: T('Ein Wohlfühlklima für alle', 'أجواء مريحة للجميع'),
    items: [
      { ic: 'i13-1', h: T('Im Winter warm', 'دافئ شتاءً'), p: T('Damit Kinder im Unterricht und Betende nicht frieren.', 'كي لا يشعر الأطفال في الدروس والمصلّون بالبرد.') },
      { ic: 'i13-2', h: T('Im Sommer angenehm', 'لطيف صيفاً'), p: T('Kein Hitzestau in Klassenräumen und Gebetsraum.', 'بلا احتباس حراري في الفصول وقاعة الصلاة.') },
      { ic: 'i13-3', h: T('Angenehm beim Gebet', 'مريح في الصلاة'), p: T('Ruhig und konzentriert beten – auch wenn es beim Freitagsgebet voll wird.', 'صلاة هادئة وخاشعة، حتى حين تمتلئ القاعة في صلاة الجمعة.') },
      { ic: 'i13-4', h: T('Energetisch besser', 'أفضل طاقياً'), p: T('Gute Dämmung senkt den Energieverbrauch und die laufenden Kosten.', 'العزل الجيد يخفّض استهلاك الطاقة والتكاليف الجارية.') }
    ],
    notes: T('Klimatisierung und Dämmung sind keine Extras. Sie sorgen dafür, dass es unseren Kindern im Winter nicht kalt und im Sommer nicht zu heiß wird, dass das Gebet angenehm ist – und dass wir energetisch gut dastehen.',
             'التكييف والعزل ليسا من الكماليات. بهما لا يبرد أطفالنا شتاءً ولا يحرّ عليهم صيفاً، وتكون الصلاة مريحة، ونكون في وضع جيد من حيث الطاقة.') },

  // 14 ── Team
  { type: 'team',
    kicker: T('SORGFÄLTIGE PLANUNG', 'تخطيط دقيق'),
    title: T('Ein großes Team von Fachleuten', 'فريق كبير من المختصين'),
    items: [
      { ic: 'i13-1', h: T('Architektur', 'الهندسة المعمارية') }, { ic: 'i14-2', h: T('Ingenieurwesen', 'الهندسة') },
      { ic: 'i13-4', h: T('Elektrik', 'الكهرباء') }, { ic: 'i13-2', h: T('Klimatechnik', 'تقنيات التكييف') },
      { ic: 'i14-5', h: T('Sanitär', 'السباكة والصحيات') }, { ic: 'i14-6', h: T('Trockenbau', 'البناء الجاف') },
      { ic: 'i14-7', h: T('Brandschutz', 'الحماية من الحرائق') }, { ic: 'i13-3', h: T('und weitere', 'وغيرها') }
    ],
    note: T('Lieber gründlich als schnell: Jedes Detail wird geplant, bevor gebaut wird.', 'الأفضل الدقة لا السرعة: كل تفصيل يُخطَّط قبل البدء بالبناء.'),
    notes: T('Warum dauert das so lange? Weil wir sehr genau planen – mit Fachleuten für Architektur, Ingenieurwesen, Elektrik, Klimatechnik, Sanitär, Trockenbau und Brandschutz. Jeder Bereich wird bis ins Detail durchdacht.',
             'لماذا يستغرق الأمر وقتاً طويلاً؟ لأننا نخطّط بدقة كبيرة مع مختصين في العمارة والهندسة والكهرباء وتقنيات التكييف والسباكة والبناء الجاف والحماية من الحرائق. وكل مجال يُدرس حتى أدق تفاصيله.') },

  // 15 ── Zeitplan
  { type: 'timeline',
    kicker: T('DER ZEITPLAN', 'الجدول الزمني'),
    title: T('Stufe für Stufe ins neue Zuhause', 'خطوة بخطوة نحو بيتنا الجديد'),
    steps: [
      { d: T('Jetzt', 'الآن'), h: T('Fachplanung', 'التخطيط الفني'), p: T('Gründlich, mit allen Gewerken.', 'بدقة ومع جميع الاختصاصات.') },
      { d: T('16.12.2026', '16.12.2026'), h: T('Bauantrag', 'طلب البناء'), p: T('Bau- und Nutzungsänderung bei der LBK.', 'طلب البناء وتغيير الاستخدام لدى لجنة البناء المحلية (LBK).') },
      { d: T('Ramadan 2027', 'رمضان 2027'), h: T('Baubeginn', 'بدء الأعمال'), p: T('Rückbau und Vorbereitung.', 'الهدم والتحضير.') },
      { d: T('ca. 12 Wochen', 'حوالي 12 أسبوعاً'), h: T('Bauphase', 'مرحلة البناء'), p: T('Umbau und Erweiterung.', 'التحويل والتوسعة.') },
      { d: T('Ende Juni 2027', 'نهاية يونيو 2027'), h: T('Einzug', 'الانتقال'), p: T('In sha Allah.', 'إن شاء الله.') }
    ],
    note: T('Die Planungszeit gibt uns auch die Gelegenheit, die noch nötigen Mittel zu sammeln. Der Zeitplan hängt von Genehmigung und Bauablauf ab.',
            'تمنحنا مدّة التخطيط أيضاً فرصة لجمع الأموال المتبقية. ويعتمد الجدول الزمني على الترخيص وسير أعمال البناء.'),
    notes: T('Jede Stufe baut auf der vorherigen auf. Die gründliche Planung kostet Zeit – aber sie kommt uns auch entgegen, denn wir brauchen noch mehr Mittel, bevor der Umbau starten kann.',
             'كل مرحلة تبنى على سابقتها. التخطيط الدقيق يستغرق وقتاً، لكنه يخدمنا أيضاً، فنحن نحتاج إلى مزيد من الأموال قبل أن يبدأ التحويل.') },

  // 2c ── Karte
  { type: 'map',
    kicker: T('DER NEUE STANDORT', 'الموقع الجديد'),
    title: T('Augustin-Rösch-Straße 25', 'Augustin-Rösch-Straße 25'),
    addr: T('80935 München', '80935 ميونخ'),
    facts: [[863, T('m² Grundstück', 'م² مساحة الأرض')], [610, T('m² Nutzfläche', 'م² مساحة الاستخدام')]],
    reach: T('Erreichbarkeit in Minuten', 'مدة الوصول بالدقائق'),
    modes: [[T('Auto', 'سيارة'), 7], [T('Rad', 'دراجة'), 6], [T('zu Fuß', 'مشياً'), 17]],
    reset: T('Gesamtansicht', 'عرض الكل'),
    groups: [
      { h: T('U-Bahn U2', 'مترو U2'), pts: [
        { ll: [48.1959252, 11.5718148], t: T('Am Hart', 'Am Hart'), k: 'sub' },
        { ll: [48.2043435, 11.5693933], t: T('Harthof', 'Harthof'), k: 'sub' },
        { ll: [48.2122973, 11.5636448], t: T('Dülferstraße', 'Dülferstraße'), k: 'sub' } ] },
      { h: T('Bus', 'الحافلات'), pts: [
        { ll: [48.2011946, 11.563485], t: T('Augustin-Rösch-Straße', 'Augustin-Rösch-Straße'), k: 'bus' },
        { ll: [48.2001069, 11.5604401], t: T('Olschewskibogen', 'Olschewskibogen'), k: 'bus' } ] },
      { h: T('In der Nähe', 'بالقرب منّا'), pts: [
        { ll: [48.2128152, 11.5636914], t: T('MIRA Einkaufszentrum', 'مركز MIRA التجاري'), k: 'shop' } ] }
    ],
    home: { ll: [48.2009684, 11.5593053], t: T('Neue Al-Ahibba Moschee', 'مسجد الأحبّة الجديد') },
    notes: T('Hier steht unser neues Zuhause: Augustin-Rösch-Straße 25 in München. Mit der U2 bis Dülferstraße, Harthof oder Am Hart, oder mit dem Bus bis Augustin-Rösch-Straße. Tippt auf die Haltestellen, dann zoomt die Karte dorthin.',
             'هنا بيتنا الجديد: Augustin-Rösch-Straße 25 في ميونخ. بالمترو U2 حتى Dülferstraße أو Harthof أو Am Hart، أو بالحافلة حتى Augustin-Rösch-Straße. المسوا المحطات لتقترب الخريطة منها.') },

  // 2d ── Rundgang-Video
  { type: 'video', kicker: T('RUNDGANG', 'جولة'), title: T('Ein Blick in unser neues Zuhause', 'نظرة على بيتنا الجديد'),
    src: 'assets/video/rundgang.mp4', poster: 'assets/video/rundgang-poster.jpg',
    cap: T('Rundgang durch die Moschee · Video mit deutschem Ton', 'جولة داخل المسجد · الفيديو بصوت ألماني'),
    hint: T('Zum Ansehen auf Play tippen – das Video wird erst dann geladen.', 'اضغط تشغيل للمشاهدة – لن يُحمَّل الفيديو إلا عندئذٍ.'),
    notes: T('Zum Abschluss ein Rundgang durch unser zukünftiges Zuhause (ca. 3 Minuten). Auf Play drücken; das Video läuft auf Deutsch.',
             'في الختام جولة داخل بيتنا المستقبلي (حوالي ٣ دقائق). اضغط تشغيل؛ الفيديو بصوت ألماني.') },

  // 16 ── Teil 2
  { type: 'section',
    kicker: T('TEIL 2', 'الجزء الثاني'),
    title: T('Die finanzielle Situation', 'الوضع المالي'),
    text: T('Transparent und ehrlich: was vorhanden ist, was bereits bezahlt wurde und welche Kosten noch auf uns zukommen.',
            'بشفافية وصدق: ما هو متوفّر، وما تم دفعه، وما ينتظرنا من تكاليف.'),
    notes: T('Jetzt kommen wir zu den Zahlen. Wir möchten euch offen zeigen, wo wir stehen.',
             'ننتقل الآن إلى الأرقام. نريد أن نريكم بصراحة أين نقف.') },

  // 17 ── Finanzen 1
  { type: 'funds',
    kicker: T('FINANZEN · 1', 'المالية · 1'),
    title: T('Aktuell vorhandene Mittel', 'الأموال المتوفرة حالياً'),
    big: 747000, bigLabel: T('tatsächlich vorhandenes Guthaben', 'رصيد متوفّر فعلياً'),
    note: T('Zugesagte Spenden und der Kredit sind hier nicht enthalten. Sie stehen getrennt rechts.',
            'التبرعات الموعودة والقرض غير مشمولين هنا، وهما مبيّنان على حدة.'),
    colSource: T('Quelle', 'المصدر'), colAmount: T('Betrag', 'المبلغ'), totalLabel: T('Gesamt', 'المجموع'),
    rows: [[T('KT Bank', 'بنك KT'), 575000], [T('Postbank', 'بوستبانك'), 32000], [T('Bargeld', 'نقداً'), 140000]],
    side: [
      { h: T('Zugesagte Spenden (noch nicht eingegangen)', 'تبرعات موعودة (لم تصل بعد)'), v: 90000 },
      { h: T('KT-Bank-Kredit (Finanzierung)', 'قرض بنك KT (تمويل)'), v: 1000000 }
    ],
    notes: T('Wichtig: Der Kredit der KT Bank ist eine Finanzierung, kein Guthaben. Und die zugesagten Spenden zählen wir erst, wenn sie eingegangen sind.',
             'مهم: قرض بنك KT تمويل وليس رصيداً. والتبرعات الموعودة لا نحتسبها إلا بعد وصولها.') },

  // 18 ── Finanzen 2
  { type: 'paid',
    kicker: T('FINANZEN · 2', 'المالية · 2'),
    title: T('Bereits geleistete Zahlungen', 'المدفوعات المنجزة'),
    big: 965500, bigLabel: T('bisher bezahlt', 'المبلغ المدفوع حتى الآن'),
    note: T('Die Notarkosten sind noch offen und hier nicht enthalten.', 'رسوم الكاتب العدل ما زالت مستحقة وغير مشمولة هنا.'),
    colSource: T('Position', 'البند'), colAmount: T('Betrag', 'المبلغ'), totalLabel: T('Bisher bezahlt', 'المدفوع حتى الآن'),
    rows: [[T('Zahlung an den Verkäufer', 'الدفعة للبائع'), 805000], [T('Makler', 'الوسيط العقاري'), 80000], [T('Grunderwerbsteuer', 'ضريبة شراء العقار'), 80500]],
    open: [T('Notarkosten', 'رسوم الكاتب العدل'), T('noch offen', 'مستحقة لاحقاً')],
    notes: T('Fast eine Million Euro haben wir bereits gemeinsam aufgebracht und bezahlt. Alhamdulillah.',
             'جمعنا ودفعنا معاً ما يقارب المليون يورو. الحمد لله.') },

  // 19 ── Finanzen 3
  { type: 'build',
    kicker: T('FINANZEN · 3', 'المالية · 3'),
    title: T('Was der Umbau kostet', 'كم تبلغ تكلفة التحويل'),
    steps: [
      { v: 250000, l: T('Umbauarbeiten', 'أعمال التحويل') },
      { v: 100000, l: T('Klimatisierung und Dämmung', 'التكييف والعزل') },
      { v: 170000, l: T('Erweiterung um ca. 170 m²', 'توسعة بحوالي 170 م²') }
    ],
    totalLabel: T('Bauinvestitionen gesamt', 'إجمالي استثمارات البناء'),
    notes: T('Hier sieht man, wie sich die Baukosten aufbauen: der Umbau, dann Klima und Dämmung, dann die Erweiterung – zusammen rund 520.000 Euro. Fenster und Einrichtung sind darin noch nicht enthalten.',
             'هنا نرى كيف تتكوّن تكاليف البناء: التحويل، ثم التكييف والعزل، ثم التوسعة، والمجموع نحو 520.000 يورو. النوافذ والأثاث غير مشمولة فيها بعد.') },

  // 20 ── Finanzen 4
  { type: 'costs',
    kicker: T('FINANZEN · 4', 'المالية · 4'),
    title: T('Die bisher bekannten Projektkosten', 'تكاليف المشروع المعروفة حتى الآن'),
    left: { h: T('Erwerb und Planung', 'الشراء والتخطيط'), colA: T('Betrag', 'المبلغ'),
      rows: [[T('Gebäude', 'المبنى'), 2300000], [T('Makler', 'الوسيط العقاري'), 80000], [T('Grunderwerbsteuer', 'ضريبة شراء العقار'), 80500], [T('Architekt', 'المهندس المعماري'), 25000], [T('Statiker', 'المهندس الإنشائي'), 5000]],
      sum: T('Zwischensumme', 'المجموع الجزئي') },
    right: { h: T('Bevorstehende Bauarbeiten', 'أعمال البناء القادمة'), colA: T('geschätzt', 'تقديري'),
      rows: [[T('Umbauarbeiten', 'أعمال التحويل'), 250000], [T('Klimatisierung und Isolierung', 'التكييف والعزل'), 100000], [T('Erweiterung (ca. 170 m²)', 'التوسعة (حوالي 170 م²)'), 170000]],
      sum: T('Zwischensumme', 'المجموع الجزئي') },
    totalLabel: T('Bisher bekannte Gesamtkosten', 'إجمالي التكاليف المعروفة حتى الآن'),
    note: T('Noch nicht enthalten: neue Fenster, Ausstattung und Einrichtung, Notar und weitere Nebenkosten.',
            'غير مشمول بعد: النوافذ الجديدة والتجهيزات والأثاث والكاتب العدل وتكاليف جانبية أخرى.'),
    notes: T('Die 3,01 Millionen Euro sind ein vorläufiger Stand. Fenster, Einrichtung und weitere Nebenkosten kommen noch dazu.',
             'مبلغ 3,01 مليون يورو حصيلة مبدئية. والنوافذ والأثاث وتكاليف جانبية أخرى ستُضاف إليه.') },

  // 21 ── Herausforderung
  { type: 'challenge',
    kicker: T('DIE HERAUSFORDERUNG', 'التحدّي'),
    title: T('Unsere gemeinsame Aufgabe', 'مهمتنا المشتركة'),
    text: T('Mit dem Kauf ist das Projekt noch nicht abgeschlossen. Der nächste große Schritt ist der Umbau – und dafür brauchen wir weiterhin euch: unsere Mitglieder, Förderer und Spender.',
            'لم ينتهِ المشروع بالشراء. الخطوة الكبيرة التالية هي التحويل، ونحن ما زلنا نحتاج إليكم: أعضاءنا وداعمينا ومتبرعينا.'),
    items: [T('Den Umbau erfolgreich finanzieren', 'تمويل التحويل بنجاح'), T('Die Erweiterung verwirklichen', 'إنجاز التوسعة'), T('Klima, Dämmung und Technik einbauen', 'تركيب التكييف والعزل والتقنيات'),
            T('Unterrichts- und Gemeinschaftsräume ausstatten', 'تجهيز القاعات الدراسية وقاعات المجتمع'), T('Das Gebäude ganz für die Gemeinde nutzbar machen', 'جعل المبنى كله جاهزاً لخدمة الجماعة')],
    notes: T('Jeder Beitrag zählt, ob groß oder klein. Gemeinsam schaffen wir das, in sha Allah.',
             'كل مساهمة لها قيمتها، كبيرة كانت أم صغيرة. وسنُنجز ذلك معاً بإذن الله.') },

  // 22 ── Vision
  { type: 'vision',
    kicker: T('UNSERE VISION', 'رؤيتنا'),
    title: T('Mehr als eine Moschee', 'أكثر من مسجد'),
    words: [T('modern', 'عصري'), T('schön', 'جميل'), T('komfortabel', 'مريح'), T('nützlich', 'نافع')],
    items: [T('Kinder lernen den Islam kennen und wachsen hier auf', 'يتعرّف الأطفال هنا على الإسلام وينشؤون فيه'), T('Jugendliche finden Gemeinschaft und Orientierung', 'يجد الشباب هنا الصحبة والتوجيه'),
            T('Frauen haben eigenen Raum für Bildung und Begegnung', 'للنساء مساحتهن الخاصة للتعلّم واللقاء'), T('Familien kommen zusammen', 'تجتمع الأسر')],
    final: T('Jeder, der hereinkommt, soll sich wohlfühlen.', 'كل من يدخل يجب أن يشعر بالراحة.'),
    notes: T('Unsere Vision: eine moderne, schöne, komfortable und nützliche Moschee – für Kinder, Erwachsene, für alle. Jeder, der hereinkommt, soll sich wohlfühlen. Was wir heute aufbauen, dient auch den kommenden Generationen.',
             'رؤيتنا: مسجد عصري وجميل ومريح ونافع، للأطفال والكبار وللجميع. وكل من يدخله يجب أن يشعر بالراحة. وما نبنيه اليوم يخدم الأجيال القادمة أيضاً.') },

  // 23 ── Schluss
  { type: 'closing',
    title: T('Unsere Zukunft beginnt jetzt!', 'مستقبلنا يبدأ الآن!'),
    dua: T('جزاكم الله خيراً', 'جزاكم الله خيراً'),
    thanks: T('Vielen Dank für eure Unterstützung.', 'شكراً جزيلاً على دعمكم.'),
    donate: T('Spendenkonto / IBAN oder Spenden-QR-Code', 'حساب التبرعات / IBAN أو رمز QR للتبرع'),
    holder: T('Kontoinhaber', 'صاحب الحساب'), online: T('Online spenden', 'تبرّع عبر الإنترنت'), ref: T('Verwendungszweck', 'سبب التحويل'),
    notes: T('Möge Allah euch alle belohnen. Wer das Projekt unterstützen möchte, findet hier unser Spendenkonto.',
             'جزاكم الله جميعاً خيراً. من أراد دعم المشروع فسيجد هنا حساب التبرعات.') }
];

// Oberfläche · واجهة التطبيق
window.UI = {
  de: { choose: 'Sprache wählen', chooseSub: 'Bitte wähle deine Sprache für die Präsentation.', live: 'Live', offline: 'Verbindung wird aufgebaut …',
        follow: 'Zurück zum Vortrag', prev: 'Zurück', next: 'Weiter', lang: 'Sprache', of: 'von', slide: 'Folie',
        footer: 'Unser neues Zuhause · Al-Ahibba Moschee', waiting: 'Warte auf den Vortragenden …', browsing: 'Du blätterst selbst' },
  ar: { choose: 'اختر اللغة', chooseSub: 'يرجى اختيار لغة العرض.', live: 'مباشر', offline: 'جارٍ الاتصال …',
        follow: 'العودة إلى العرض', prev: 'السابق', next: 'التالي', lang: 'اللغة', of: 'من', slide: 'شريحة',
        footer: 'بيتنا الجديد · مسجد الأحبّة', waiting: 'بانتظار المحاضر …', browsing: 'أنت تتصفّح بنفسك' }
};
