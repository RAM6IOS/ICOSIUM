import {useState} from 'react';
import {BrandLogo} from '../components/BrandLogo';
import {LocalImageSlot} from '../components/LocalImageSlot';
import {useLanguage} from '../context/LanguageContext';
import {PageRoute, useRouter} from '../context/RouterContext';

interface ServiceCard {
  route: PageRoute;
  icon: string;
  image: string;
  titleAr: string;
  titleFr: string;
  descAr: string;
  descFr: string;
}

const SERVICE_CARDS: ServiceCard[] = [
  {
    route: 'languages',
    icon: 'translate',
    image: '/src/assets/images/icosium_languages_class_1797014489165.jpg',
    titleAr: 'تعليم اللغات',
    titleFr: 'Apprentissage des langues',
    descAr: 'اكتشف برامج تعلم اللغات وطوّر مهاراتك في التواصل والتعبير.',
    descFr:
      'Découvrez nos programmes linguistiques et développez vos compétences en communication.',
  },
  {
    route: 'it-courses',
    icon: 'computer',
    image: '/src/assets/images/icosium_computer_lab_1797014489647.jpg',
    titleAr: 'الإعلام الآلي',
    titleFr: 'Informatique',
    descAr: 'طوّر مهاراتك الرقمية من خلال برامج ودروس في مجال الإعلام الآلي.',
    descFr:
      "Développez vos compétences numériques à travers des programmes et cours d'informatique.",
  },
  {
    route: 'academic-support',
    icon: 'menu_book',
    image: '/src/assets/images/icosium_academic_support_1797014490841.jpg',
    titleAr: 'دروس الدعم',
    titleFr: 'Cours de soutien',
    descAr: 'استفد من حصص الدعم الدراسي لتعزيز الفهم ومراجعة الدروس.',
    descFr:
      'Bénéficiez de séances de soutien scolaire pour renforcer la compréhension et réviser.',
  },
  {
    route: 'training',
    icon: 'auto_stories',
    image: '/src/assets/images/icosium_training_workshop_1797014490632.jpg',
    titleAr: 'الدورات التكوينية',
    titleFr: 'Formations',
    descAr: 'اكتشف الدورات التعليمية والتكوينية المتاحة وطوّر مهارات جديدة.',
    descFr:
      'Découvrez les formations éducatives et professionnelles disponibles pour acquérir de nouvelles compétences.',
  },
];

interface DiscoveryCard {
  id: string;
  domain: 'languages' | 'it' | 'support' | 'training';
  badgeAr: string;
  badgeFr: string;
  metaRightAr: string;
  metaRightFr: string;
  titleAr: string;
  titleFr: string;
  footerLeftAr: string;
  footerLeftFr: string;
  showInAll: boolean;
}

const DISCOVERY_CARDS: DiscoveryCard[] = [
  {
    id: 'disc-lang',
    domain: 'languages',
    badgeAr: 'تعليم اللغات',
    badgeFr: 'Langues',
    metaRightAr: '[المستوى]',
    metaRightFr: '[Niveau]',
    titleAr: '[عنوان برنامج اللغة]',
    titleFr: '[Titre du programme de langue]',
    footerLeftAr: '[مدة البرنامج]',
    footerLeftFr: '[Durée]',
    showInAll: true,
  },
  {
    id: 'disc-it',
    domain: 'it',
    badgeAr: 'الإعلام الآلي',
    badgeFr: 'Informatique',
    metaRightAr: '[المستوى]',
    metaRightFr: '[Niveau]',
    titleAr: '[عنوان دورة الإعلام الآلي]',
    titleFr: '[Titre du cours informatique]',
    footerLeftAr: '[مدة البرنامج]',
    footerLeftFr: '[Durée]',
    showInAll: true,
  },
  {
    id: 'disc-support',
    domain: 'support',
    badgeAr: 'دروس الدعم',
    badgeFr: 'Soutien scolaire',
    metaRightAr: '[المستوى الدراسي]',
    metaRightFr: '[Niveau scolaire]',
    titleAr: '[المادة الدراسية]',
    titleFr: '[Matière scolaire]',
    footerLeftAr: '[التوقيت]',
    footerLeftFr: '[Horaire]',
    showInAll: true,
  },
  {
    id: 'disc-training',
    domain: 'training',
    badgeAr: 'الدورات التكوينية',
    badgeFr: 'Formations',
    metaRightAr: '[المستوى]',
    metaRightFr: '[Niveau]',
    titleAr: '[عنوان الدورة التكوينية]',
    titleFr: '[Titre de la formation]',
    footerLeftAr: '[مدة البرنامج]',
    footerLeftFr: '[Durée]',
    showInAll: false,
  },
];

export function HomePage() {
  const {t} = useLanguage();
  const {navigate} = useRouter();
  const [domainFilter, setDomainFilter] = useState<string>('all');

  const visibleCards = DISCOVERY_CARDS.filter((card) => {
    if (domainFilter === 'all') return card.showInAll;
    return card.domain === domainFilter;
  });

  return (
    <>
      {/* Hero Section */}
      <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg overflow-hidden">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded-full bg-surface-tinted text-on-surface-tinted border border-outline-variant">
              <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
              <span className="font-label text-label-sm">
                {t('بوفاريك، البليدة — الجزائر', 'Boufarik, Blida — Algérie')}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {t(
                'اكتشف إمكانياتك… وابدأ رحلة التعلّم مع ICOSIUM',
                'Développez vos compétences avec ICOSIUM.',
              )}
            </h1>

            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {t(
                'فضاء للتعلم وتطوير المهارات، يجمع بين تعليم اللغات والإعلام الآلي والدعم الدراسي والدورات التكوينية.',
                "Un espace d'apprentissage qui réunit les langues, l'informatique, le soutien scolaire et les formations.",
              )}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => navigate('catalog')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-primary-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                <span>{t('اكتشف برامجنا', 'Découvrir nos programmes')}</span>
                <span
                  className="material-symbols-outlined text-title-md rtl:rotate-180"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('registration')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-surface text-primary border border-primary font-label text-label-lg transition-colors duration-state-change hover:bg-surface-tinted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                <span>{t('تواصل معنا', 'Nous contacter')}</span>
              </button>
            </div>
          </div>

          {/* Architectural Identity Composition + Original Brand Wordmark */}
          <div className="lg:col-span-5">
            <div className="relative bg-surface-muted border border-outline-variant rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-xl">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-on-surface-muted">
                  {t('الهوية الأكاديمية', 'Identité académique')}
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-3 h-3 rounded-sm bg-primary" />
                  <span className="w-3 h-3 rounded-sm bg-primary-deep" />
                  <span className="w-3 h-3 rounded-sm bg-on-surface" />
                </div>
              </div>

              <div className="bg-surface border border-outline-variant rounded-md p-gutter-xl flex flex-col items-center justify-center gap-gutter-md">
                <BrandLogo
                  className="h-20 w-auto object-contain"
                  alt="ICOSIUM Official Wordmark"
                />
                <div className="w-16 h-0.5 bg-primary rounded-full" />
                <p className="font-body text-body-sm text-on-surface-muted text-center">
                  {t(
                    'مركز تعليمي وتكويني متعدد التخصصات',
                    "Centre d'éducation et de formation multidisciplinaire",
                  )}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => navigate('languages')}
                  className="bg-surface border border-outline-variant hover:border-primary rounded p-3 flex items-center gap-2 transition-colors duration-state-change text-start cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-primary text-title-md"
                    aria-hidden="true"
                  >
                    translate
                  </span>
                  <span className="font-label text-label-sm text-on-surface">
                    {t('اللغات', 'Langues')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('it-courses')}
                  className="bg-surface border border-outline-variant hover:border-primary rounded p-3 flex items-center gap-2 transition-colors duration-state-change text-start cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-primary text-title-md"
                    aria-hidden="true"
                  >
                    computer
                  </span>
                  <span className="font-label text-label-sm text-on-surface">
                    {t('الإعلام الآلي', 'Informatique')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('academic-support')}
                  className="bg-surface border border-outline-variant hover:border-primary rounded p-3 flex items-center gap-2 transition-colors duration-state-change text-start cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-primary text-title-md"
                    aria-hidden="true"
                  >
                    school
                  </span>
                  <span className="font-label text-label-sm text-on-surface">
                    {t('دروس الدعم', 'Soutien')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('training')}
                  className="bg-surface border border-outline-variant hover:border-primary rounded p-3 flex items-center gap-2 transition-colors duration-state-change text-start cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-primary text-title-md"
                    aria-hidden="true"
                  >
                    workspace_premium
                  </span>
                  <span className="font-label text-label-sm text-on-surface">
                    {t('التكوين', 'Formations')}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-surface-muted border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {t('مرحبًا بكم في ICOSIUM', 'Bienvenue à ICOSIUM')}
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {t(
                'ICOSIUM مركز تعليمي وتكويني ببوفاريك، يقدم خدمات متنوعة في تعليم اللغات والإعلام الآلي والدعم الدراسي والدورات التعليمية.',
                "ICOSIUM est un centre d'éducation et de formation à Boufarik, proposant des services variés dans l'apprentissage des langues, l'informatique, le soutien scolaire et les formations.",
              )}
            </p>
            <div className="pt-gutter-xs">
              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-surface text-primary border border-primary font-label text-label-lg hover:bg-surface-tinted transition-colors duration-state-change cursor-pointer"
              >
                <span>{t('اكتشف المركز', 'Découvrir le centre')}</span>
                <span
                  className="material-symbols-outlined text-title-md rtl:rotate-180"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LocalImageSlot
              storageKey="institution_photo"
              defaultSrc="/src/assets/images/icosium_campus_center_1797014488493.jpg"
              icon="photo_camera"
              titleAr="مركز ICOSIUM التعليمي — بوفاريك"
              titleFr="Centre éducatif ICOSIUM — Boufarik"
              subtitleAr="مساحة مخصصة لصورة المؤسسة عند توفرها"
              subtitleFr="Emplacement réservé à une photo réelle du centre"
              aspectClass="aspect-[16/10]"
              bgClass="bg-surface-tinted"
            />
          </div>
        </div>
      </section>

      {/* Educational Services Section */}
      <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {t('اكتشف مجالات التعلّم لدينا', "Découvrez nos domaines d'apprentissage")}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {SERVICE_CARDS.map((card) => (
              <article
                key={card.route}
                className="group h-full bg-surface border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between hover:border-primary transition-colors duration-state-change"
              >
                <div className="flex flex-col">
                  <div className="aspect-[16/10] bg-surface-muted overflow-hidden border-b border-outline-variant">
                    <img
                      src={card.image}
                      alt={t(card.titleAr, card.titleFr)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-tinted text-primary shrink-0">
                        <span
                          className="material-symbols-outlined text-title-lg"
                          aria-hidden="true"
                        >
                          {card.icon}
                        </span>
                      </span>
                      <h3 className="font-title text-title-lg text-on-surface">
                        {t(card.titleAr, card.titleFr)}
                      </h3>
                    </div>
                    <p className="font-body text-body-md text-on-surface-muted">
                      {t(card.descAr, card.descFr)}
                    </p>
                  </div>
                </div>
                <footer className="mx-gutter-lg mb-gutter-lg pt-gutter-md border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => navigate(card.route)}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary hover:text-primary-deep cursor-pointer"
                  >
                    <span>{t('اكتشف المزيد', 'En savoir plus')}</span>
                    <span
                      className="material-symbols-outlined text-body-md rtl:rotate-180"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why ICOSIUM Section */}
      <section className="bg-surface-muted border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {t(
                'مساحة للتعلّم وتطوير المهارات',
                "Un espace dédié à l'apprentissage et au développement",
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <div className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded bg-surface-tinted text-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  grid_view
                </span>
              </span>
              <h3 className="font-title text-title-lg text-on-surface">
                {t('مجالات تعليمية متنوعة', 'Domaines éducatifs variés')}
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                {t(
                  'تجمع المؤسسة بين اللغات والإعلام الآلي والدعم الدراسي والدورات التكوينية في مكان واحد.',
                  'Le centre réunit langues, informatique, soutien scolaire et formations sous un même toit.',
                )}
              </p>
            </div>

            <div className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded bg-surface-tinted text-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  event_note
                </span>
              </span>
              <h3 className="font-title text-title-lg text-on-surface">
                {t('تجربة تعلم منظمة', 'Apprentissage structuré')}
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                {t(
                  'هيكلة واضحة للبرامج تسهل على المتعلمين اختيار المسار المناسب لاحتياجاتهم.',
                  'Une organisation claire des parcours pour aider chaque apprenant à trouver le programme adapté.',
                )}
              </p>
            </div>

            <div className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded bg-surface-tinted text-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  trending_up
                </span>
              </span>
              <h3 className="font-title text-title-lg text-on-surface">
                {t('فرص لتطوير المهارات', 'Développement des compétences')}
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                {t(
                  'مسارات تعليمية تدعم التطور الأكاديمي واكتساب المهارات العملية.',
                  "Des parcours conçus pour soutenir la progression académique et l'acquisition de compétences pratiques.",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Discovery Section */}
      <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-xs">
                {t('ابحث عن البرنامج المناسب لك', 'Trouvez le programme qui vous convient')}
              </h2>
              <p className="font-body text-body-md text-on-surface-muted">
                {t(
                  'فلاتر مقترحة وقابلة للتعديل لاستعراض الدورات عند نشر الدليل الرسمي.',
                  'Filtres proposés et modifiables pour explorer le catalogue dès sa confirmation.',
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('catalog')}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:text-primary-deep cursor-pointer self-start md:self-auto"
            >
              <span>{t('عرض الدليل الكامل', 'Voir tout le catalogue')}</span>
              <span
                className="material-symbols-outlined text-title-md rtl:rotate-180"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </button>
          </div>

          {/* Editable Filters Bar */}
          <div className="bg-surface-muted border border-outline-variant rounded-md p-gutter-lg mb-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface">
                {t('مجال التعلم', 'Domaine')}
              </span>
              <select
                value={domainFilter}
                onChange={(e) => setDomainFilter(e.target.value)}
                className="rounded border border-outline bg-surface text-on-surface font-body text-body-sm py-2 px-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                <option value="all">{t('الكل', 'Tous')}</option>
                <option value="languages">{t('تعليم اللغات', 'Langues')}</option>
                <option value="it">{t('الإعلام الآلي', 'Informatique')}</option>
                <option value="support">{t('دروس الدعم', 'Soutien scolaire')}</option>
                <option value="training">{t('الدورات التكوينية', 'Formations')}</option>
              </select>
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface">
                {t('نوع الدورة', 'Type')}
              </span>
              <select className="rounded border border-outline bg-surface text-on-surface font-body text-body-sm py-2 px-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20">
                <option>{t('[نوع الدورة]', '[Type de cours]')}</option>
              </select>
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface">
                {t('المستوى', 'Niveau')}
              </span>
              <select className="rounded border border-outline bg-surface text-on-surface font-body text-body-sm py-2 px-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20">
                <option>{t('[المستوى]', '[Niveau]')}</option>
              </select>
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface">
                {t('مدة الدورة', 'Durée')}
              </span>
              <select className="rounded border border-outline bg-surface text-on-surface font-body text-body-sm py-2 px-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20">
                <option>{t('[مدة البرنامج]', '[Durée]')}</option>
              </select>
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface">
                {t('حالة التسجيل', 'Statut')}
              </span>
              <select className="rounded border border-outline bg-surface text-on-surface font-body text-body-sm py-2 px-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20">
                <option>{t('[حالة التسجيل]', "[Statut d'inscription]")}</option>
              </select>
            </label>
          </div>

          {/* Editable Sample Placeholder Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {visibleCards.map((card) => (
              <article
                key={card.id}
                className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-surface-tinted text-on-surface-tinted font-label text-label-sm">
                      {t(card.badgeAr, card.badgeFr)}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-muted">
                      {t(card.metaRightAr, card.metaRightFr)}
                    </span>
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">
                    {t(card.titleAr, card.titleFr)}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    {t(
                      'بطاقة نموذجية قابلة للتعديل — يتم تحديث البيانات عند تأكيد المؤسسة.',
                      'Carte modifiable — les détails seront ajoutés après confirmation.',
                    )}
                  </p>
                </div>
                <div className="pt-gutter-md border-t border-outline-variant flex items-center justify-between">
                  <span className="font-label text-label-sm text-on-surface-muted">
                    {t(card.footerLeftAr, card.footerLeftFr)}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('registration', {category: card.domain})}
                    className="font-label text-label-md text-primary hover:text-primary-deep cursor-pointer"
                  >
                    {t('اطلب المعلومات', 'Demander des infos')}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-primary text-on-primary py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary">
              {t('هل تبحث عن برنامج تعليمي يناسبك؟', 'Vous recherchez un programme adapté ?')}
            </h2>
            <p className="font-body text-body-lg text-on-primary/90">
              {t(
                'تواصل مع ICOSIUM للتعرف على الدورات والخدمات التعليمية المتاحة.',
                'Contactez ICOSIUM pour découvrir les formations et services éducatifs disponibles.',
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => navigate('registration')}
              className="inline-flex items-center justify-center px-gutter-lg py-3.5 rounded bg-surface text-primary font-label text-label-lg hover:bg-surface-tinted transition-colors duration-state-change cursor-pointer"
            >
              <span>{t('اطلب المعلومات', 'Demander des informations')}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="inline-flex items-center justify-center px-gutter-lg py-3.5 rounded border border-on-primary text-on-primary font-label text-label-lg hover:bg-primary-deep transition-colors duration-state-change cursor-pointer"
            >
              <span>{t('اتصل بنا', 'Nous contacter')}</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
