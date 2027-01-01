(() => {
  'use strict';

  // 1) Copy button for code/YAML snippet inside Services Bento card
  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    const defaultLabel = btn.textContent;
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.getAttribute('data-copy-target'));
      if (!target) return;
      const text = target.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = document.documentElement.lang === 'ar' ? 'تم النسخ ✓' : 'Copied ✓';
      } catch (_) {
        btn.textContent = document.documentElement.lang === 'ar' ? 'انسخ يدوياً' : 'Select & copy';
      }
      setTimeout(() => { btn.textContent = defaultLabel; }, 1800);
    });
  });

  // 2) Pre-fill inquiry form from Architecture Explorer CTAs
  document.querySelectorAll('[data-prefill-brief]').forEach((link) => {
    link.addEventListener('click', () => {
      const radioId = link.getAttribute('data-select-radio');
      const radio = radioId ? document.getElementById(radioId) : null;
      if (radio) radio.checked = true;
      const brief = document.getElementById('fx-brief');
      const text = link.getAttribute('data-prefill-brief');
      if (brief && text) {
        brief.value = `${text}\nGoal / timeline: `;
      }
    });
  });

  // 3) EN / AR Instant Language Switcher (persisted in localStorage)
  const dict = {
    en: {
      'nav.services': 'Services',
      'nav.arch': 'Blueprints',
      'nav.packages': 'Packages',
      'nav.cases': 'Case Studies',
      'nav.start': 'Start a Project',
      'hero.eyebrow': 'Cairo, Egypt · Remote Worldwide',
      'hero.h1': 'Ship your app with deployments you can repeat',
      'hero.lead': 'Flynixes Tech sets up Docker, CI/CD, Linux and monitoring for startups and engineering teams, and builds MVPs when you need the product too.',
      'hero.cta1': 'Request a Project Scope',
      'hero.cta2': 'Capabilities Sheet (PDF)',
      'hero.status': 'Open for MVP sprints, DevOps setups, and technical partnerships.',
      'services.kicker': '// CORE CAPABILITIES',
      'services.h2': 'Engineering built for production, not just demos',
      'services.intro': 'Clean application code paired with solid Linux and DevOps fundamentals from day one.',
      'arch.kicker': '// INTERACTIVE ARCHITECTURE BLUEPRINTS',
      'arch.h2': 'How we wire systems for reliability',
      'arch.intro': 'Switch between our three verified public setups to see how traffic, containers, CI checks, and monitoring connect.',
      'pkg.kicker': '// ENGAGEMENT MODELS',
      'pkg.h2': 'Clear ways to work together',
      'pkg.intro': 'Pick the track that fits your stage — we send a tailored milestone plan and transparent quote after a brief discovery chat.',
      'est.kicker': '// INTERACTIVE SCOPE ESTIMATOR',
      'est.h2': 'Plan your deliverables in 30 seconds',
      'est.intro': 'Choose your engineering track and optional modules to generate a tailored scope summary, then attach it directly to your inquiry.',
      'work.kicker': '// VERIFIED PUBLIC WORK',
      'work.h2': 'Code you can inspect',
      'review.h2': 'Start with a deployment review',
      'review.intro': 'In one or two days we check how your app is deployed, then give you a written list of risks and a plan to fix them.',
      'review.fee': 'A small fixed fee, deducted from the DevOps package if you continue with us.',
      'review.cta': 'Request a deployment review',
      'work.intro': 'Public repositories behind our engineering work.',
      'ventures.h2': 'Our product concepts',
      'ventures.intro': 'Early ideas we are designing ourselves. They are not client projects.',
      'faq.kicker': '// FAQ',
      'faq.h2': 'Common questions before we kick off',
      'inq.kicker': '// START A PROJECT',
      'inq.h2': 'Let’s map out your build',
      'inq.intro': 'Send a brief summary of your product, infrastructure, or timeline — or reach us directly on WhatsApp for a quick reply.',
      'inq.wa': 'Chat on WhatsApp',
      'inq.btn': 'Prepare Project Inquiry',
      'readiness.kicker': '// FREE SELF-AUDIT',
      'readiness.h2': 'Check your production readiness in 15 seconds',
      'readiness.intro': 'Tick what your app already has running today to spot gaps before launch week.',
      'readiness.cta': 'Send Gap Report to Inquiry',
      'readiness.open': 'Open the self-audit',
      'form.legend': 'What do you need help with?',
      'form.name': 'Full Name *',
      'form.email': 'Work Email *',
      'form.brief': 'Project Summary & Timeline *',
      'toggle.label': 'عربي',
    },
    ar: {
      'nav.services': 'الخدمات',
      'nav.arch': 'المعماريات',
      'nav.packages': 'الباقات',
      'nav.cases': 'دراسات الحالة',
      'nav.start': 'ابدأ مشروعك',
      'hero.eyebrow': 'القاهرة، مصر · نعمل عن بُعد عالمياً',
      'hero.h1': 'انشر تطبيقك بخطوات ثابتة تقدر تكررها',
      'hero.lead': 'Flynixes Tech بتجهز Docker وCI/CD وLinux والمراقبة للشركات الناشئة والفرق التقنية، وبتبني الـ MVP لو محتاج المنتج نفسه كمان.',
      'hero.cta1': 'اطلب نطاق مشروعك',
      'hero.cta2': 'ملف القدرات (PDF)',
      'hero.status': 'متاحون حالياً لـ MVP Sprints وإعداد DevOps والشراكات التقنية.',
      'services.kicker': '// القدرات الأساسية',
      'services.h2': 'هندسة مبنية للتشغيل الفعلي، مش مجرد ديمو',
      'services.intro': 'كود تطبيقي نظيف مع أساسيات Linux وDevOps قوية من اليوم الأول.',
      'arch.kicker': '// مخططات معمارية تفاعلية',
      'arch.h2': 'كيف نربط الأنظمة لتعمل باستقرار',
      'arch.intro': 'بدّل بين ثلاثة مخططات حقيقية وموثّقة لدينا لترى كيف يتصل الترافيك والحاويات وفحوصات الـ CI والمراقبة.',
      'pkg.kicker': '// باقات العمل',
      'pkg.h2': 'طرق واضحة للتعاون معنا',
      'pkg.intro': 'اختر المسار المناسب لمرحلتك — نرسل لك خطة مراحل واضحة وعرض سعر مخصص بعد دردشة قصيرة.',
      'est.kicker': '// حاسبة نطاق العمل التفاعلية',
      'est.h2': 'خطّط مخرجات مشروعك في 30 ثانية',
      'est.intro': 'اختر المسار الهندسي والإضافات المطلوبة لتوليد ملخص نطاق جاهز وإرفاقه مباشرة في نموذج التواصل.',
      'work.kicker': '// أعمال عامة موثّقة',
      'work.h2': 'كود تقدر تراجعه',
      'review.h2': 'ابدأ بمراجعة نشر',
      'review.intro': 'في يوم أو يومين بنراجع طريقة نشر تطبيقك، وبنسلمك تقرير مكتوب بالمخاطر وخطة لإصلاحها.',
      'review.fee': 'بسعر ثابت صغير، بيتخصم من باقة DevOps لو كملت معانا.',
      'review.cta': 'اطلب مراجعة نشر',
      'work.intro': 'مستودعات عامة من شغلنا الهندسي.',
      'ventures.h2': 'أفكارنا ومنتجاتنا',
      'ventures.intro': 'أفكار بنصممها بنفسنا ولسه في بدايتها، ومش مشاريع لعملاء.',
      'faq.kicker': '// الأسئلة الشائعة',
      'faq.h2': 'أسئلة مهمة قبل أن نبدأ',
      'inq.kicker': '// ابدأ مشروعك',
      'inq.h2': 'لنخطط بناء مشروعك القادم',
      'inq.intro': 'أرسل ملخصاً سريعاً عن مشروعك أو بنيتك التحتية والمدة المطلوبة — أو راسلنا مباشرة على واتساب لرد سريع.',
      'inq.wa': 'تواصل عبر واتساب',
      'inq.btn': 'تجهيز طلب المشروع',
      'readiness.kicker': '// فحص ذاتي مجاني',
      'readiness.h2': 'افحص جاهزية مشروعك للتشغيل الفعلي في 15 ثانية',
      'readiness.intro': 'علّم على ما يتوفر لديك حالياً لاكتشاف النواقص قبل أسبوع الإطلاق.',
      'readiness.cta': 'أرسل تقرير النواقص لطلب العرض',
      'readiness.open': 'افتح الفحص الذاتي',
      'form.legend': 'كيف يمكننا مساعدتك؟',
      'form.name': 'الاسم الكامل *',
      'form.email': 'البريد الإلكتروني للعمل *',
      'form.brief': 'ملخص المشروع والمدة المتوقعة *',
      'toggle.label': 'EN',
    },
  };

  const langBtn = document.getElementById('lang-toggle');
  const applyLang = (lang) => {
    const safeLang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = safeLang;
    document.documentElement.dir = safeLang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = dict[safeLang]?.[key];
      if (val) el.textContent = val;
    });
    if (langBtn) {
      langBtn.textContent = dict[safeLang]['toggle.label'];
      langBtn.setAttribute('aria-label', safeLang === 'ar' ? 'Switch language to English' : 'تبديل اللغة إلى العربية');
    }
    try {
      localStorage.setItem('flynixes_lang', safeLang);
    } catch (_) {
      // Ignore private browsing storage restrictions
    }
  };

  if (langBtn) {
    let saved = 'en';
    try { saved = localStorage.getItem('flynixes_lang') || 'en'; } catch (_) { saved = 'en'; }
    if (saved === 'ar') applyLang('ar');
    langBtn.addEventListener('click', () => {
      applyLang(document.documentElement.lang === 'ar' ? 'en' : 'ar');
    });
  }

  // 4) Interactive Production Readiness Self-Audit (v6)
  const auditBox = document.getElementById('readiness-audit');
  if (auditBox) {
    const checks = [...auditBox.querySelectorAll('input[type="checkbox"][data-gap]')];
    const scoreEl = document.getElementById('audit-score');
    const meterEl = document.getElementById('audit-meter');
    const badgeEl = document.getElementById('audit-badge');
    const tipEl = document.getElementById('audit-tip');
    const sendBtn = document.getElementById('audit-send');
    const briefEl = document.getElementById('fx-brief');

    const updateAudit = () => {
      const total = checks.length;
      const done = checks.filter((c) => c.checked).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const isAr = document.documentElement.lang === 'ar';

      if (scoreEl) scoreEl.textContent = `${pct}%`;
      if (meterEl) meterEl.value = pct;

      if (badgeEl && tipEl) {
        if (pct === 100) {
          badgeEl.textContent = isAr ? 'جاهز للإطلاق' : 'PRODUCTION READY';
          badgeEl.dataset.level = 'high';
          tipEl.textContent = isAr
            ? 'ممتاز! مشروعك يغطي كل أساسيات الاستقرار والمراقبة.'
            : 'Solid baseline — your deployment covers core stability and monitoring.';
        } else if (pct >= 50) {
          badgeEl.textContent = isAr ? 'يحتاج تقوية' : 'NEEDS HARDENING';
          badgeEl.dataset.level = 'mid';
          tipEl.textContent = isAr
            ? `متبقي ${total - done} عناصر أساسية لتقليل مخاطر الأعطال.`
            : `${total - done} core safeguard${total - done > 1 ? 's' : ''} missing before scaling confidently.`;
        } else {
          badgeEl.textContent = isAr ? 'مخاطر مرتفعة' : 'HIGH LAUNCH RISK';
          badgeEl.dataset.level = 'low';
          tipEl.textContent = isAr
            ? `ينقصك ${total - done} أساسيات — نساعدك تغلقها خلال 1–2 أسبوع.`
            : `${total - done} essentials missing — a 1–2 week DevOps sprint can close these gaps.`;
        }
      }
    };

    checks.forEach((c) => c.addEventListener('change', updateAudit));
    langBtn?.addEventListener('click', updateAudit);

    sendBtn?.addEventListener('click', () => {
      const devopsRadio = document.getElementById('fx-devops');
      if (devopsRadio) devopsRadio.checked = true;
      const gaps = checks.filter((c) => !c.checked).map((c) => c.dataset.gap);
      if (briefEl) {
        briefEl.value = gaps.length
          ? `Production Readiness Audit (${scoreEl?.textContent || ''})\nMissing items:\n- ${gaps.join('\n- ')}\nTarget timeline: `
          : 'Production Readiness Audit (100%) — interested in ongoing DevOps/K8s support.\nTarget timeline: ';
        briefEl.focus();
      }
    });

    updateAudit();
  }
})();
