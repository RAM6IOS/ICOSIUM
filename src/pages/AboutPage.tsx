import {BrandLogo} from '../components/BrandLogo';
import {useLanguage} from '../context/LanguageContext';
import {PageRoute, useRouter} from '../context/RouterContext';

interface AreaItem {
  route: PageRoute;
  icon: string;
  titleAr: string;
  titleFr: string;
  descAr: string;
  descFr: string;
}

const EDUCATIONAL_AREAS: AreaItem[] = [
  {
    route: 'languages',
    icon: 'translate',
    titleAr: 'تعليم اللغات',
    titleFr: 'Apprentissage des langues',
    descAr: 'برامج لتطوير مهارات التواصل والتعبير بمختلف اللغات المعتمدة.',
    descFr: "Programmes dédiés au développement des compétences de communication et d'expression.",
  },
  {
    route: 'it-courses',
    icon: 'computer',
    titleAr: 'الإعلام الآلي',
    titleFr: 'Informatique',
    descAr: 'دروس وتطبيقات عملية لتنمية المهارات الرقمية.',
    descFr: 'Cours et ateliers pratiques pour renforcer la maîtrise des outils numériques.',
  },
  {
    route: 'academic-support',
    icon: 'menu_book',
    titleAr: 'دروس الدعم',
    titleFr: 'Cours de soutien',
    descAr: 'مرافقة دراسية منظمة لتعزيز الفهم ومراجعة المواد.',
    descFr: 'Accompagnement scolaire structuré pour consolider les acquis.',
  },
  {
    route: 'training',
    icon: 'auto_stories',
    titleAr: 'الدورات التكوينية',
    titleFr: 'Formations',
    descAr: 'دورات تعليمية وتكوينية موجهة لاكتساب مهارات جديدة.',
    descFr: 'Formations ciblées pour acquérir de nouvelles compétences pratiques.',
  },
];

export function AboutPage() {
  const {t} = useLanguage();
  const {navigate} = useRouter();

  return (
    <>
      {/* Page Heading & Editorial Intro */}
      <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-primary">
              {t('عن المؤسسة', "À propos de l'établissement")}
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {t('من نحن — ICOSIUM School', "À propos d'ICOSIUM School")}
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {t(
                'ICOSIUM مركز تعليمي وتكويني يهدف إلى توفير فرص متنوعة للتعلم، من خلال برامج تشمل اللغات والإعلام الآلي والدعم الدراسي والدورات التكوينية.',
                "ICOSIUM est un centre d'éducation et de formation visant à offrir diverses opportunités d'apprentissage à travers des programmes de langues, d'informatique, de soutien scolaire et de formations.",
              )}
            </p>
          </div>
          <div className="lg:col-span-4 bg-surface-muted border border-outline-variant rounded-md overflow-hidden flex flex-col">
            <div className="aspect-[16/10] bg-surface border-b border-outline-variant overflow-hidden">
              <img
                src="/src/assets/images/icosium_campus_center_1797014488493.jpg"
                alt={t('مقر مركز ICOSIUM ببوفاريك', 'Centre ICOSIUM à Boufarik')}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="self-start bg-surface p-1.5 rounded border border-outline-variant">
                <BrandLogo className="h-12 w-auto object-contain" alt="ICOSIUM Logo" />
              </div>
              <p className="font-label text-label-md text-on-surface">
                {t('بوفاريك، البليدة — الجزائر', 'Boufarik, Blida — Algérie')}
              </p>
              <p className="font-body text-body-sm text-on-surface-muted">
                {t('02 شارع مختاري علي، بوفاريك', '02 Boulevard Mokhtari Ali, Boufarik')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Areas */}
      <section className="bg-surface-muted border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-xl">
            {t('المجالات التعليمية', 'Domaines éducatifs')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {EDUCATIONAL_AREAS.map((area) => (
              <button
                key={area.route}
                type="button"
                onClick={() => navigate(area.route)}
                className="bg-surface border border-outline-variant hover:border-primary rounded-md p-gutter-lg flex items-start gap-gutter-md text-start transition-colors duration-state-change cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-primary text-headline-md shrink-0"
                  aria-hidden="true"
                >
                  {area.icon}
                </span>
                <div>
                  <h3 className="font-title text-title-lg text-on-surface mb-1">
                    {t(area.titleAr, area.titleFr)}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    {t(area.descAr, area.descFr)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Identity & Learning Approach */}
      <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          <div className="border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-on-surface">
              {t('الهوية المؤسساتية', 'Identité institutionnelle')}
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              {t(
                'تعتمد ICOSIUM على الوضوح والتنظيم والاحترافية في تقديم خدماتها التعليمية ببوفاريك، مع الحرص على توفير بيئة مناسبة للتعلم.',
                "ICOSIUM repose sur la clarté, l'organisation et le professionnalisme dans l'offre de ses services éducatifs à Boufarik, afin d'offrir un cadre propice à l'apprentissage.",
              )}
            </p>
          </div>
          <div className="border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md bg-surface-muted">
            <h2 className="font-headline text-headline-md text-on-surface">
              {t('منهجية التعلم', 'Approche pédagogique')}
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              {t(
                'نركز على التدرج الواضح في المحتوى وتيسير الوصول إلى المعلومات، لمساعدة كل متعلم على اختيار المسار الأنسب لأهدافه.',
                "Nous privilégions une progression claire des contenus et un accès facilité à l'information pour aider chaque apprenant à choisir le parcours adapté à ses objectifs.",
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-primary text-on-primary py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg">
          <div>
            <h2 className="font-headline text-headline-md text-on-primary">
              {t('هل لديكم استفسار حول المركز؟', 'Des questions sur notre centre ?')}
            </h2>
            <p className="font-body text-body-md text-on-primary/90">
              {t(
                'يسعدنا التواصل معكم وتقديم المعلومات المتاحة.',
                'Nous sommes à votre écoute pour toute information.',
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="px-gutter-lg py-3 rounded bg-surface text-primary font-label text-label-lg hover:bg-surface-tinted transition-colors duration-state-change cursor-pointer whitespace-nowrap"
          >
            {t('اتصل بنا', 'Nous contacter')}
          </button>
        </div>
      </section>
    </>
  );
}
