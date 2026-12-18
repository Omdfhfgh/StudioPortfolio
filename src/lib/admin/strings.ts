import type { AdminLocale } from '@/lib/admin/locale';

export type AdminStrings = {
  adminTag: string;
  language: string;
  signIn: string;
  loginIntro: string;
  password: string;
  signInButton: string;
  notConfigured: string;
  wrongPassword: string;
  signOut: string;
  work: string;
  entries: string;
  storageLocal: string;
  storageGithub: string;
  addProject: string;
  saved: string;
  deleted: string;
  rejected: string;
  rejectedField: string;
  coverRequired: string;
  storageFailed: string;
  localNote: string;
  tableTitle: string;
  tableSlug: string;
  tableCategory: string;
  tableFlags: string;
  edit: string;
  del: string;
  deleteConfirm: string;
  deleteTitle: string;
  cancelDelete: string;
  featured: string;
  sample: string;
  empty: string;
  foot: string;
  newProject: string;
  editProject: string;
  basics: string;
  images: string;
  caseStudy: string;
  seo: string;
  slug: string;
  slugHint: string;
  category: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  technologies: string;
  commaSeparated: string;
  color: string;
  hex: string;
  cover: string;
  chooseImage: string;
  clearImage: string;
  addImage: string;
  gallery: string;
  noFile: string;
  gallery1: string;
  gallery2: string;
  overviewAr: string;
  overviewEn: string;
  challengeAr: string;
  challengeEn: string;
  approachAr: string;
  approachEn: string;
  featuresAr: string;
  featuresEn: string;
  contributionsAr: string;
  contributionsEn: string;
  onePerLine: string;
  seoTitleAr: string;
  seoTitleEn: string;
  seoDescriptionAr: string;
  seoDescriptionEn: string;
  featuredCheck: string;
  sampleCheck: string;
  save: string;
  saveDraft: string;
  draftBadge: string;
  unsavedTitle: string;
  leaveWithoutSaving: string;
  stay: string;
  cancel: string;
  back: string;
  discardConfirm: string;
};

export const adminStrings: Record<AdminLocale, AdminStrings> = {
  ar: {
    adminTag: 'لوحة التحكم',
    language: 'English',
    signIn: 'تسجيل الدخول',
    loginIntro: 'من هنا تضيف الأعمال وتعدّلها دون لمس الكود.',
    password: 'كلمة المرور',
    signInButton: 'دخول',
    notConfigured: 'اضبط ADMIN_PASSWORD (ثمانية أحرف على الأقل) في متغيّرات البيئة قبل تسجيل الدخول.',
    wrongPassword: 'كلمة المرور غير مطابقة.',
    signOut: 'خروج',
    work: 'الأعمال',
    entries: 'عدد الأعمال',
    storageLocal: 'التخزين: ملف محلي data/projects.json',
    storageGithub: 'التخزين: مستودع GitHub',
    addProject: 'أضف عملًا',
    saved: 'تم الحفظ، والموقع يتحدّث فورًا.',
    deleted: 'تم الحذف.',
    rejected: 'لم يُحفظ العمل.',
    rejectedField: 'راجع هذا الحقل',
    coverRequired: 'لازم صورة غلاف',
    storageFailed: 'تعذّر الحفظ في التخزين. لم يُفقد ما كتبته، حاول مرة أخرى.',
    localNote: 'التخزين المحلي: الصور في public/uploads والأعمال في data/projects.json على هذا الجهاز فقط. النشر على استضافة بلا قرص ثابت يحتاج وضع GitHub.',
    tableTitle: 'العنوان',
    tableSlug: 'الرابط',
    tableCategory: 'التصنيف',
    tableFlags: 'الحالة',
    edit: 'تعديل',
    del: 'حذف',
    deleteConfirm: 'لا يمكن الرجوع بعد الحذف.',
    deleteTitle: 'حذف هذا العمل',
    cancelDelete: 'إلغاء',
    featured: 'مميّز',
    sample: 'نموذج',
    empty: 'لا توجد أعمال بعد. ابدأ بإضافة أول عمل.',
    foot: 'الأعمال النموذجية تأتي من src/content/projects.ts. تعديل أحدها يحفظ نسخة خاصة، وحذفها يعيد النسخة الأصلية.',
    newProject: 'عمل جديد',
    editProject: 'تعديل',
    basics: 'الأساسيات',
    images: 'الصور',
    caseStudy: 'نص دراسة الحالة',
    seo: 'محرّكات البحث والظهور',
    slug: 'الرابط',
    slugHint: 'اختياري، يُولَّد من العنوان الإنجليزي',
    category: 'التصنيف',
    titleAr: 'العنوان (عربي)',
    titleEn: 'العنوان (إنجليزي)',
    descriptionAr: 'وصف في سطر (عربي)',
    descriptionEn: 'وصف في سطر (إنجليزي)',
    technologies: 'التقنيات',
    commaSeparated: 'مفصولة بفواصل',
    color: 'لون التمييز',
    hex: '#RRGGBB',
    cover: 'صورة الغلاف',
    chooseImage: 'اختر صورة',
    clearImage: 'إزالة',
    addImage: 'أضف صورة',
    gallery: 'صور المعرض',
    noFile: 'لم يُختر ملف',
    gallery1: 'صورة المعرض الأولى',
    gallery2: 'صورة المعرض الثانية',
    overviewAr: 'نظرة عامة (عربي)',
    overviewEn: 'نظرة عامة (إنجليزي)',
    challengeAr: 'الفكرة (عربي)',
    challengeEn: 'الفكرة (إنجليزي)',
    approachAr: 'المنهج (عربي)',
    approachEn: 'المنهج (إنجليزي)',
    featuresAr: 'المزايا (عربي)',
    featuresEn: 'المزايا (إنجليزي)',
    contributionsAr: 'ما أنجزته (عربي)',
    contributionsEn: 'ما أنجزته (إنجليزي)',
    onePerLine: 'بند في كل سطر',
    seoTitleAr: 'عنوان محرّك البحث (عربي)',
    seoTitleEn: 'عنوان محرّك البحث (إنجليزي)',
    seoDescriptionAr: 'وصف محرّك البحث (عربي)',
    seoDescriptionEn: 'وصف محرّك البحث (إنجليزي)',
    featuredCheck: 'أظهره في الصفحة الرئيسية',
    sampleCheck: 'اعتبره عملًا نموذجيًا',
    save: 'حفظ',
    saveDraft: 'حفظ كمسودة',
    draftBadge: 'مسودة',
    unsavedTitle: 'لديك تغييرات لم تُحفظ',
    leaveWithoutSaving: 'خروج بدون حفظ',
    stay: 'البقاء في الصفحة',
    cancel: 'إلغاء',
    back: 'رجوع',
    discardConfirm: 'لديك تغييرات لم تُحفظ. هل تريد الخروج دون حفظ؟',
  },
  en: {
    adminTag: 'admin',
    language: 'العربية',
    signIn: 'Sign in',
    loginIntro: 'The admin area lets you add and edit work without touching code.',
    password: 'Password',
    signInButton: 'Sign in',
    notConfigured: 'Set ADMIN_PASSWORD (8+ characters) in the environment before signing in.',
    wrongPassword: 'That password did not match.',
    signOut: 'Sign out',
    work: 'Work',
    entries: 'entries',
    storageLocal: 'storage: local data/projects.json',
    storageGithub: 'storage: GitHub repository',
    addProject: 'Add a project',
    saved: 'Saved. The site updates immediately.',
    deleted: 'Deleted.',
    rejected: 'The project was not saved.',
    rejectedField: 'Check this field',
    coverRequired: 'A cover image is required',
    storageFailed: 'The store refused the save. Nothing you typed is lost; try again.',
    localNote: 'Local storage: uploads land in public/uploads and entries in data/projects.json on this machine only. A deployed serverless host needs the GitHub storage mode.',
    tableTitle: 'Title',
    tableSlug: 'Slug',
    tableCategory: 'Category',
    tableFlags: 'Flags',
    edit: 'Edit',
    del: 'Delete',
    deleteConfirm: 'This cannot be undone.',
    deleteTitle: 'Delete this project',
    cancelDelete: 'Cancel',
    featured: 'featured',
    sample: 'sample',
    empty: 'No projects yet. Start with the first one.',
    foot: 'Seed projects come from src/content/projects.ts. Editing one saves an override; deleting the override restores the seed copy.',
    newProject: 'New project',
    editProject: 'Edit',
    basics: 'Basics',
    images: 'Images',
    caseStudy: 'Case study copy',
    seo: 'SEO and visibility',
    slug: 'Slug',
    slugHint: 'optional, generated from the English title',
    category: 'Category',
    titleAr: 'Title (AR)',
    titleEn: 'Title (EN)',
    descriptionAr: 'One-line description (AR)',
    descriptionEn: 'One-line description (EN)',
    technologies: 'Technologies',
    commaSeparated: 'comma separated',
    color: 'Accent colour',
    hex: '#RRGGBB',
    cover: 'Cover image',
    chooseImage: 'Choose image',
    clearImage: 'Clear',
    addImage: 'Add image',
    gallery: 'Gallery images',
    noFile: 'No file chosen',
    gallery1: 'Gallery image 1',
    gallery2: 'Gallery image 2',
    overviewAr: 'Overview (AR)',
    overviewEn: 'Overview (EN)',
    challengeAr: 'The idea (AR)',
    challengeEn: 'The idea (EN)',
    approachAr: 'Approach (AR)',
    approachEn: 'Approach (EN)',
    featuresAr: 'Features (AR)',
    featuresEn: 'Features (EN)',
    contributionsAr: 'What I did (AR)',
    contributionsEn: 'What I did (EN)',
    onePerLine: 'one per line',
    seoTitleAr: 'SEO title (AR)',
    seoTitleEn: 'SEO title (EN)',
    seoDescriptionAr: 'SEO description (AR)',
    seoDescriptionEn: 'SEO description (EN)',
    featuredCheck: 'Show on the home page',
    sampleCheck: 'Mark as a sample project',
    save: 'Save',
    saveDraft: 'Save as draft',
    draftBadge: 'Draft',
    unsavedTitle: 'You have unsaved changes',
    leaveWithoutSaving: 'Leave without saving',
    stay: 'Stay on this page',
    cancel: 'Cancel',
    back: 'Back',
    discardConfirm: 'You have unsaved changes. Leave without saving?',
  },
};

/** A rejected field arrives from the action as a dotted path, such as `title.ar`. */
export function fieldLabel(path: string, t: AdminStrings): string {
  const map: Record<string, string> = {
    'title.ar': t.titleAr, 'title.en': t.titleEn,
    'description.ar': t.descriptionAr, 'description.en': t.descriptionEn,
    slug: t.slug, category: t.category, technologies: t.technologies, color: t.color,
    cover: t.cover,
    'overview.ar': t.overviewAr, 'overview.en': t.overviewEn,
    'challenge.ar': t.challengeAr, 'challenge.en': t.challengeEn,
    'solution.ar': t.approachAr, 'solution.en': t.approachEn,
    'features.ar': t.featuresAr, 'features.en': t.featuresEn,
    'contributions.ar': t.contributionsAr, 'contributions.en': t.contributionsEn,
    'seoTitle.ar': t.seoTitleAr, 'seoTitle.en': t.seoTitleEn,
    'seoDescription.ar': t.seoDescriptionAr, 'seoDescription.en': t.seoDescriptionEn,
  };
  return map[path] ?? path;
}
