import { z } from 'zod';
import type { Locale } from '@/config/site';

export const categories = ['web', 'mobile', 'desktop', 'design', 'product'] as const;
const translated = z.object({ en: z.string().min(1), ar: z.string().min(1) });
const translatedList = z.object({ en: z.array(z.string()).min(1), ar: z.array(z.string()).min(1) });
const safeUrl = z.url().refine((value) => value.startsWith('https://'), 'Use HTTPS URLs');
const imagePath = z.string().refine((value) => /^\/(projects|uploads)\//.test(value) || /^https:\/\/raw\.githubusercontent\.com\//.test(value), 'Use an image under /projects/, /uploads/, or a repository raw URL');
export const projectSchema = z.object({
  id: z.string(), slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: translated, description: translated, category: z.enum(categories),
  cover: imagePath,
  gallery: z.array(z.object({ src: imagePath, alt: translated })).min(1),
  technologies: z.array(z.string()).default([]), features: translatedList,
  overview: translated, challenge: translated, solution: z.object({ en: z.string().default(''), ar: z.string().default('') }).default({ en: '', ar: '' }), contributions: z.object({ en: z.array(z.string()).default([]), ar: z.array(z.string()).default([]) }).default({ en: [], ar: [] }),
  liveUrl: safeUrl.optional(), githubUrl: safeUrl.optional(), documentationUrl: safeUrl.optional(),
  featured: z.boolean(), publishedAt: z.iso.date().optional(),
  seoTitle: translated, seoDescription: translated,
  sample: z.boolean(), color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  draft: z.boolean().optional(),
});
export type Project = z.infer<typeof projectSchema>;

const input: Project[] = [
  {
    id: 'forma', slug: 'forma-objects', category: 'web',
    title: { en: 'Forma', ar: 'فورما' },
    description: { en: 'A quieter kind of commerce. An editorial storefront for objects made to last.', ar: 'تجارة بإيقاع أهدأ. واجهة متجر تحكي قصة الأشياء المصمّمة لتدوم.' },
    cover: '/projects/forma-cover.webp', color: '#E6E2D9', featured: true, sample: true,
    gallery: [ { src: '/projects/forma-detail.webp', alt: { en: 'Illustrative Forma collection page with sculptural furniture and a neutral palette', ar: 'تصوّر لصفحة مجموعة فورما بأثاث منحوت وألوان محايدة' } }, { src: '/projects/forma-mobile.webp', alt: { en: 'Illustrative mobile product view for Forma', ar: 'تصوّر لصفحة منتج فورما على الهاتف' } } ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe'],
    overview: { en: 'Forma is a fictional homeware storefront concept. It explores how a product catalogue can feel like a considered editorial experience while keeping the route to a product clear. The proposed audience is people looking for a small, curated collection of everyday objects.', ar: 'فورما نموذج تخيّلي لمتجر أدوات وأثاث منزلي. يستكشف تقديم الكتالوج كتجربة تحريرية مدروسة، مع الحفاظ على وضوح الوصول إلى المنتج. الجمهور المقترح هو من يبحث عن مجموعة منتقاة من الأشياء اليومية.' },
    challenge: { en: 'The design exercise asks a simple question: how can a shop make room for a product’s story without adding friction? The concept needs a clear hierarchy, useful product information, and a mobile layout that gives imagery space.', ar: 'ينطلق تمرين التصميم من سؤال: كيف يفسح المتجر مجالًا لقصة المنتج دون تعقيد الشراء؟ يحتاج النموذج إلى تسلسل بصري واضح، ومعلومات مفيدة، وتخطيط للهاتف يمنح الصور مساحة مناسبة.' },
    solution: { en: 'A warm material palette, generous product imagery, and restrained typography set the direction. Collection and product views share a consistent information structure. A production implementation would validate inventory, checkout, and payment requirements before integration.', ar: 'يقترح التصميم ألوانًا دافئة وصور منتجات واسعة وخطوطًا هادئة. وتشترك صفحات المجموعة والمنتج في بنية معلومات ثابتة. يتطلب التنفيذ الفعلي التحقق من احتياجات المخزون والدفع قبل أي تكامل.' },
    features: { en: ['Editorial collection navigation', 'Responsive product presentation', 'Clear material and care information', 'Proposed accessible checkout flow'], ar: ['تصفح المجموعات بأسلوب تحريري', 'عرض منتجات متجاوب', 'معلومات واضحة عن المواد والعناية', 'مسار دفع مقترح يراعي إمكانية الوصول'] },
    contributions: { en: ['Original illustrative storefront artwork', 'Sample information architecture and visual direction', 'Reusable bilingual case-study presentation'], ar: ['رسوم أصلية توضيحية لواجهة المتجر', 'بنية معلومات واتجاه بصري نموذجيان', 'عرض دراسة حالة قابل لإعادة الاستخدام باللغتين'] },
    seoTitle: { en: 'Forma — Editorial commerce concept', ar: 'فورما — نموذج متجر تحريري' },
    seoDescription: { en: 'Explore Forma, a clearly labeled illustrative storefront concept with a considered product journey and warm visual direction.', ar: 'اكتشف فورما، نموذجًا توضيحيًا لمتجر برحلة منتجات مدروسة واتجاه بصري دافئ.' },
  },
  {
    id: 'saha', slug: 'saha-daily', category: 'mobile',
    title: { en: 'Saha', ar: 'سَعة' },
    description: { en: 'A little space for yourself. A gentle mobile experience for everyday routines.', ar: 'مساحة صغيرة لنفسك. تجربة هاتف هادئة للعادات اليومية.' },
    cover: '/projects/saha-cover.webp', color: '#DFE6DA', featured: true, sample: true,
    gallery: [ { src: '/projects/saha-detail.webp', alt: { en: 'Illustrative Saha routine and reflection screens on mobile devices', ar: 'شاشات توضيحية للعادات والتأمل في تطبيق سعة' } }, { src: '/projects/saha-mobile.webp', alt: { en: 'Close-up of the illustrative Saha daily check-in screen', ar: 'لقطة مقرّبة لتصوّر شاشة المتابعة اليومية في سعة' } } ],
    technologies: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
    overview: { en: 'Saha is a fictional mobile companion for simple daily routines. This interface concept explores a calm alternative to competitive streaks and crowded dashboards. It is a design study, not a health service or a released application.', ar: 'سعة نموذج تخيّلي لتطبيق يساعد على تنظيم عادات يومية بسيطة. يستكشف تجربة هادئة بعيدًا عن التنافس ولوحات البيانات المزدحمة. هو دراسة تصميمية، وليس خدمة صحية أو تطبيقًا منشورًا.' },
    challenge: { en: 'The concept needs to encourage reflection without creating another obligation. The visual language must stay readable, the daily action must be easy to find, and personal notes need a privacy-conscious implementation plan.', ar: 'يهدف النموذج إلى تشجيع التأمل دون أن يصبح التزامًا إضافيًا. يجب أن تبقى الواجهة مقروءة، والخطوة اليومية واضحة، وأن تتبع الملاحظات الشخصية خطة تنفيذ تراعي الخصوصية.' },
    solution: { en: 'One focused action anchors each screen. Muted greens, simple progress indicators, and generous touch targets create a quiet rhythm. The proposed architecture starts with local storage and explicit decisions about any future synchronization.', ar: 'يركّز كل مشهد على خطوة واحدة. تمنح الدرجات الخضراء الهادئة ومؤشرات التقدم البسيطة ومساحات اللمس الواسعة إيقاعًا مريحًا. تبدأ البنية المقترحة بالتخزين المحلي، مع قرارات واضحة بشأن أي مزامنة مستقبلية.' },
    features: { en: ['Focused daily check-in', 'Personal routine list', 'Private reflection space', 'Proposed offline-first experience'], ar: ['متابعة يومية مركّزة', 'قائمة عادات شخصية', 'مساحة تأمل خاصة', 'تجربة مقترحة تعمل دون اتصال أولًا'] },
    contributions: { en: ['Original mobile screen illustrations', 'Sample routine flow and interaction direction', 'Bilingual project narrative'], ar: ['رسوم أصلية لشاشات الهاتف', 'مسار نموذجي للعادات والتفاعلات', 'عرض المشروع بالعربية والإنجليزية'] },
    seoTitle: { en: 'Saha — A calm mobile concept', ar: 'سعة — نموذج تجربة هاتف هادئة' },
    seoDescription: { en: 'A fictional mobile design study exploring gentle routines, focused interfaces, and a thoughtful offline-first approach.', ar: 'دراسة تصميمية تخيّلية للهاتف تستكشف العادات الهادئة والواجهات المركّزة والعمل دون اتصال.' },
  },
  {
    id: 'ledger', slug: 'ledger-workspace', category: 'desktop',
    title: { en: 'Ledger', ar: 'ليدجر' },
    description: { en: 'Less noise. More perspective. A focused workspace for everyday operations.', ar: 'ضجيج أقل. رؤية أوضح. مساحة عمل مركّزة للعمليات اليومية.' },
    cover: '/projects/ledger-cover.webp', color: '#DDE4EB', featured: true, sample: true,
    gallery: [ { src: '/projects/ledger-detail.webp', alt: { en: 'Illustrative Ledger desktop workspace with a sample activity list', ar: 'مساحة عمل ليدجر التوضيحية مع قائمة نشاط تجريبية' } }, { src: '/projects/ledger-mobile.webp', alt: { en: 'Illustrative detail view of Ledger workspace panels', ar: 'عرض تفصيلي توضيحي للوحات مساحة عمل ليدجر' } } ],
    technologies: ['Electron', 'React', 'TypeScript', 'SQLite'],
    overview: { en: 'Ledger is a fictional desktop operations workspace. The concept brings a list of tasks, lightweight records, and recent activity into one legible view. All figures shown in the artwork are sample interface data.', ar: 'ليدجر نموذج تخيّلي لمساحة عمل مكتبية للعمليات. يجمع المهام والسجلات البسيطة والنشاط الحديث في عرض واضح. جميع الأرقام الظاهرة في الرسوم بيانات واجهة تجريبية.' },
    challenge: { en: 'Dense tools can make even a routine task feel difficult. This study explores how to organize information without hiding useful detail, and how to keep keyboard workflows efficient.', ar: 'قد تجعل الأدوات المزدحمة المهام البسيطة صعبة. يستكشف هذا النموذج تنظيم المعلومات دون إخفاء التفاصيل المهمة، والحفاظ على كفاءة العمل بلوحة المفاتيح.' },
    solution: { en: 'A persistent navigation rail, a disciplined type scale, and progressive detail give each task a place. A real desktop build would require sandboxed rendering, narrow IPC permissions, secure update signing, and backup planning.', ar: 'يمنح شريط تنقل ثابت ومقياس خط منضبط وتفاصيل تدريجية مكانًا واضحًا لكل مهمة. يتطلب التطبيق الفعلي عزل العرض، وتقييد الاتصال بين العمليات، وتوقيع التحديثات، وخطة نسخ احتياطي.' },
    features: { en: ['Organized records and activity', 'Keyboard-oriented navigation', 'Focused detail panels', 'Proposed local data export'], ar: ['تنظيم السجلات والنشاط', 'تنقل مهيّأ للوحة المفاتيح', 'لوحات تفاصيل مركّزة', 'تصدير محلي مقترح للبيانات'] },
    contributions: { en: ['Original desktop dashboard illustration', 'Sample navigation and information hierarchy', 'Documented implementation considerations'], ar: ['رسم أصلي للوحة عمل مكتبية', 'تنقل وتسلسل معلومات نموذجيان', 'توثيق اعتبارات التنفيذ'] },
    seoTitle: { en: 'Ledger — Desktop workspace concept', ar: 'ليدجر — نموذج مساحة عمل مكتبية' },
    seoDescription: { en: 'An illustrative desktop workspace study focused on clear information hierarchy and everyday operations.', ar: 'دراسة توضيحية لمساحة عمل مكتبية تركّز على وضوح المعلومات والعمليات اليومية.' },
  },
  {
    id: 'index', slug: 'index-editorial', category: 'design',
    title: { en: 'Index', ar: 'إندكس' },
    description: { en: 'Culture, collected. An editorial identity with room for a different point of view.', ar: 'الثقافة في مساحة واحدة. هوية تحريرية تتّسع لوجهة نظر مختلفة.' },
    cover: '/projects/index-cover.webp', color: '#E7DDD4', featured: false, sample: true,
    gallery: [ { src: '/projects/index-detail.webp', alt: { en: 'Illustrative Index magazine spread with sculptural shapes and oversized typography', ar: 'تصوّر لصفحة مجلة إندكس بأشكال منحوتة وعناوين كبيرة' } }, { src: '/projects/index-mobile.webp', alt: { en: 'Illustrative mobile reading layout for Index', ar: 'تخطيط قراءة توضيحي لإندكس على الهاتف' } } ],
    technologies: ['Figma', 'Design tokens', 'React', 'CSS'],
    overview: { en: 'Index is a fictional editorial design concept for a cultural publication. It explores the relationship between expressive headlines, quiet reading layouts, and a flexible visual identity.', ar: 'إندكس نموذج تصميم تحريري تخيّلي لمنصة ثقافية. يستكشف العلاقة بين العناوين التعبيرية، وتخطيطات القراءة الهادئة، والهوية البصرية المرنة.' },
    challenge: { en: 'A publication needs personality without making every page compete for attention. The exercise balances a strong opening with a readable article rhythm and coherent navigation.', ar: 'تحتاج المنصة الثقافية إلى شخصية دون أن تتنافس صفحاتها على الانتباه. يوازن التمرين بين افتتاحية قوية وإيقاع قراءة مريح وتنقل متّسق.' },
    solution: { en: 'A modular grid supports oversized titles and generous margins. Article layouts use a more restrained scale. The proposed system defines reusable spacing, type, and color tokens rather than a collection of isolated page designs.', ar: 'تدعم شبكة مرنة العناوين الكبيرة والهوامش الواسعة، بينما تستخدم المقالات مقياسًا أكثر هدوءًا. يحدّد النظام المقترح قيمًا قابلة لإعادة الاستخدام للمسافات والخطوط والألوان بدل صفحات منفصلة.' },
    features: { en: ['Editorial landing direction', 'Readable article templates', 'Reusable design tokens', 'Responsive layout studies'], ar: ['اتجاه تحريري للصفحة الرئيسية', 'قوالب مقالات مريحة للقراءة', 'قيم تصميم قابلة لإعادة الاستخدام', 'دراسات تخطيط متجاوب'] },
    contributions: { en: ['Original editorial concept artwork', 'Sample typography and layout system', 'Concept presentation and documentation'], ar: ['رسوم أصلية للنموذج التحريري', 'نظام نموذجي للخطوط والتخطيط', 'عرض النموذج وتوثيقه'] },
    seoTitle: { en: 'Index — Editorial design concept', ar: 'إندكس — نموذج تصميم تحريري' },
    seoDescription: { en: 'An illustrative editorial identity exploring expressive type, structured layouts, and a calm reading experience.', ar: 'هوية تحريرية توضيحية تستكشف الخطوط التعبيرية والتخطيطات المنظّمة وتجربة قراءة هادئة.' },
  },
  {
    id: 'orbit', slug: 'orbit-product', category: 'product',
    title: { en: 'Orbit', ar: 'أوربت' },
    description: { en: 'Give the next idea a place to grow. A shared canvas for product planning.', ar: 'مكان تنمو فيه الفكرة القادمة. مساحة مشتركة لتخطيط المنتجات.' },
    cover: '/projects/orbit-cover.webp', color: '#E8E4D5', featured: false, sample: true,
    gallery: [ { src: '/projects/orbit-detail.webp', alt: { en: 'Illustrative Orbit planning board with example task cards', ar: 'لوحة تخطيط أوربت التوضيحية مع بطاقات مهام تجريبية' } }, { src: '/projects/orbit-mobile.webp', alt: { en: 'Illustrative compact view of the Orbit product board', ar: 'عرض مصغّر توضيحي للوحة منتج أوربت' } } ],
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'TypeScript'],
    overview: { en: 'Orbit is a fictional planning product for small teams. It explores how ideas, decisions, and next steps can live together in an understandable workspace. Collaboration behavior shown is conceptual.', ar: 'أوربت نموذج تخيّلي لمنتج تخطيط للفرق الصغيرة. يستكشف جمع الأفكار والقرارات والخطوات القادمة في مساحة مفهومة. سلوك التعاون المعروض تصوّري.' },
    challenge: { en: 'Planning systems often accumulate features faster than clarity. This concept focuses on the smallest useful set of states and on making the reason behind each task visible.', ar: 'غالبًا ما تتراكم مزايا أنظمة التخطيط على حساب الوضوح. يركّز النموذج على أقل عدد مفيد من الحالات، وعلى إظهار السبب وراء كل مهمة.' },
    solution: { en: 'A simple board, concise task summaries, and contextual notes keep the plan readable. Production work would first specify permissions, data ownership, synchronization, and audit requirements.', ar: 'تحافظ لوحة بسيطة وملخصات موجزة وملاحظات سياقية على وضوح الخطة. يتطلب التنفيذ الفعلي أولًا تحديد الصلاحيات وملكية البيانات والمزامنة وسجل التغييرات.' },
    features: { en: ['Focused planning board', 'Context attached to tasks', 'Clear progress states', 'Proposed shared decision history'], ar: ['لوحة تخطيط مركّزة', 'سياق مرتبط بالمهام', 'حالات تقدم واضحة', 'سجل مقترح للقرارات المشتركة'] },
    contributions: { en: ['Original product board illustration', 'Sample product scope and interaction model', 'Bilingual concept case study'], ar: ['رسم أصلي للوحة المنتج', 'نطاق منتج ونموذج تفاعل توضيحيان', 'دراسة حالة للنموذج باللغتين'] },
    seoTitle: { en: 'Orbit — Product planning concept', ar: 'أوربت — نموذج تخطيط منتجات' },
    seoDescription: { en: 'A fictional product planning concept with focused boards, readable task context, and considered collaboration.', ar: 'نموذج تخيّلي لتخطيط المنتجات بلوحات مركّزة وسياق واضح للمهام وتعاون مدروس.' },
  },
];

export const projects = z.array(projectSchema).superRefine((items, ctx) => {
  for (const key of ['id', 'slug'] as const) {
    if (new Set(items.map((item) => item[key])).size !== items.length) ctx.addIssue({ code: 'custom', message: `Duplicate project ${key}` });
  }
}).parse(input);
export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
export const projectText = (project: Project, locale: Locale) => ({ title: project.title[locale], description: project.description[locale] });
