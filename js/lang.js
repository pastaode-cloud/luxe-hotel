/* SPACE TECH - LANGUAGE SWITCH (EN / AR) */
(function () {
    'use strict';

    var STORAGE_KEY = 'spacetech-lang';
    var PHONE = '9647750401150';

    /* Arabic texts. English texts are read from index.html itself. */
    var ar = {
        'nav.home': 'الرئيسية',
        'nav.products': 'المنتجات',
        'nav.gallery': 'المعرض',
        'nav.process': 'كيف نشتغل',
        'nav.about': 'من نحن',
        'nav.contact': 'تواصل معنا',
        'header.explore': 'استكشف',

        'hero.sub': 'المستقبل يبدأ من هنا',
        'hero.title': 'ما وراء<br><span>الخيال</span>',
        'hero.desc': 'نحوّل الأفكار الإبداعية إلى منتجات استثنائية بالتقنية والابتكار.',
        'hero.cta': 'اكتشف عالمنا ←',

        'about.tag': 'من نحن',
        'about.title': 'الابتكار<br><span>بلا حدود.</span>',
        'about.text': 'سبايس تيك مشروع تقني إبداعي هدفه تحويل الخيال إلى حقيقة. نجمع بين التصميم والتقنية والابتكار لنصنع شيئاً استثنائياً.',
        'about.cta': 'اكتشف رؤيتنا ←',

        'products.tag': 'عالمنا',
        'products.title': 'ابدع بلا حدود',
        'products.sub': 'اكتشف بُعداً جديداً من الإبداع.',
        'card1.num': 'مجموعة 01',
        'card1.title': 'التصميم',
        'card1.text': 'حيث يتحول الخيال إلى واقع.',
        'card2.num': 'مجموعة 02',
        'card2.title': 'التقنية',
        'card2.text': 'ابتكار يتجاوز الحدود المعتادة.',
        'card3.num': 'مجموعة 03',
        'card3.title': 'الإبداع',
        'card3.text': 'نحوّل الأفكار الجريئة إلى أشياء ملموسة.',
        'card.explore': 'استكشف ↗',

        'gallery.tag': 'أعمالنا',
        'gallery.title': 'صُنعت بإتقان',
        'gallery.sub': 'حفر بالليزر وطباعة ثلاثية الأبعاد، مصنوعة خصيصاً لك.',
        'gallery.soon': 'الصورة قريباً',
        'tag.print3d': 'طباعة 3D',
        'tag.laserMetal': 'ليزر / معدن',
        'tag.laserWood': 'ليزر / خشب',
        'work.pendant': 'قلادة جمجمة الغراب',
        'work.pendant.price': '5,000 د.ع',
        'work.pen': 'قلم منقوش',
        'work.box': 'علبة هدايا خشبية',
        'work.keychain': 'ميدالية مفاتيح بالاسم',
        'work.order': 'اطلب ↗',

        'process.tag': 'كيف نشتغل',
        'process.title': 'من الفكرة<br><span>إلى الواقع</span>',
        'step1.title': 'اختر',
        'step1.text': 'اختر منتجاً من معرضنا، أو أخبرنا بفكرتك الخاصة.',
        'step2.title': 'أرسل',
        'step2.text': 'أرسل لنا الاسم أو الشعار أو التصميم الذي تريده عبر الواتساب.',
        'step3.title': 'استلم',
        'step3.text': 'نصنعه بدقة ونوصله لك.',

        'contact.tag': 'تواصل معنا',
        'contact.title': 'لنصنع<br><span>شيئاً معاً.</span>',
        'contact.text': 'هل لديك فكرة؟ تواصل معنا مباشرة ولنحوّلها إلى حقيقة.',
        'contact.whatsapp': 'واتساب ↗',
        'contact.instagram': 'انستغرام ↗',

        'footer.text': 'سبايس تيك © 2026 — بلا حدود',

        'modal.tag': 'سبايس تيك / مجموعة',
        'modal.status': 'متاح للتصميم الخاص',
        'modal.action': 'اطلب التفاصيل ↗',

        'req.tag': 'سبايس تيك / طلب خاص',
        'req.title': 'لنصنع<br><span>فكرتك.</span>',
        'req.desc': 'أخبرنا بما تتخيله ولنحوّله إلى حقيقة.',
        'req.name': 'اسمك',
        'req.name.ph': 'اكتب اسمك',
        'req.contact': 'معلومات التواصل',
        'req.contact.ph': 'البريد الإلكتروني أو رقم الهاتف',
        'req.category': 'نوع الطلب',
        'req.opt.choose': 'اختر النوع',
        'req.opt.design': 'التصميم',
        'req.opt.tech': 'التقنية',
        'req.opt.creation': 'الإبداع',
        'req.opt.custom': 'مشروع خاص',
        'req.idea': 'صف فكرتك',
        'req.idea.ph': 'صف ما تريد أن نصنعه لك...',
        'req.submit': 'إرسال الطلب ↗',

        'ok.tag': 'سبايس تيك / تم بنجاح',
        'ok.title': 'تم استلام<br><span>طلبك!</span>',
        'ok.text': 'تم تسجيل طلبك بنجاح. شكراً لاختيارك سبايس تيك.',
        'ok.btn': 'تابع الاستكشاف'
    };

    /* WhatsApp order messages, one per product */
    var orders = {
        pendant: {
            en: 'Hello SPACE TECH, I want to order: Raven Skull Pendant (5,000 IQD)',
            ar: 'مرحباً سبايس تيك، أريد طلب: قلادة جمجمة الغراب (5,000 د.ع)'
        },
        pen: {
            en: 'Hello SPACE TECH, I want to order: Engraved Pen',
            ar: 'مرحباً سبايس تيك، أريد طلب: قلم منقوش'
        },
        box: {
            en: 'Hello SPACE TECH, I want to order: Wood Gift Box',
            ar: 'مرحباً سبايس تيك، أريد طلب: علبة هدايا خشبية'
        },
        keychain: {
            en: 'Hello SPACE TECH, I want to order: Name Keychain',
            ar: 'مرحباً سبايس تيك، أريد طلب: ميدالية مفاتيح بالاسم'
        }
    };

    /* Save the original English text before changing anything */
    function cacheOriginals() {
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            el.setAttribute('data-en', el.textContent);
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            el.setAttribute('data-en-html', el.innerHTML);
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            el.setAttribute('data-en-placeholder', el.getAttribute('placeholder') || '');
        });
    }

    function applyLanguage(lang) {
        var isAr = lang === 'ar';

        document.documentElement.lang = isAr ? 'ar' : 'en';
        document.documentElement.dir = isAr ? 'rtl' : 'ltr';

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            el.textContent = (isAr && ar[key] !== undefined) ? ar[key] : el.getAttribute('data-en');
        });

        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-html');
            el.innerHTML = (isAr && ar[key] !== undefined) ? ar[key] : el.getAttribute('data-en-html');
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-placeholder');
            el.setAttribute('placeholder', (isAr && ar[key] !== undefined) ? ar[key] : el.getAttribute('data-en-placeholder'));
        });

        document.querySelectorAll('[data-order]').forEach(function (a) {
            var item = orders[a.getAttribute('data-order')];
            if (item) {
                a.href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(isAr ? item.ar : item.en);
            }
        });

        var btn = document.getElementById('langToggle');
        if (btn) {
            btn.textContent = isAr ? 'EN' : 'عربي';
        }

        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) { /* storage may be blocked, ignore */ }
    }

    function getInitialLanguage() {
        try {
            var saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'ar' || saved === 'en') {
                return saved;
            }
        } catch (e) { /* ignore */ }

        var browserLang = (navigator.language || '').toLowerCase();
        return browserLang.indexOf('ar') === 0 ? 'ar' : 'en';
    }

    cacheOriginals();

    var toggle = document.getElementById('langToggle');
    if (toggle) {
        toggle.addEventListener('click', function () {
            applyLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar');
        });
    }

    applyLanguage(getInitialLanguage());
})();