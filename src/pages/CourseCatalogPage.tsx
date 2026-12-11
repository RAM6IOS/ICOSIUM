import {useRef, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {useRouter} from '../context/RouterContext';

type CatalogCategory = 'all' | 'languages' | 'it' | 'support' | 'training';

interface CatalogItem {
  id: string;
  cat: Exclude<CatalogCategory, 'all'>;
  image: string;
  badgeAr: string;
  badgeFr: string;
  metaRightAr: string;
  metaRightFr: string;
  titleAr: string;
  titleFr: string;
  footerLeftAr: string;
  footerLeftFr: string;
}

const FILTER_TABS: {key: CatalogCategory; ar: string; fr: string}[] = [
  {key: 'all', ar: 'جميع الدورات', fr: 'Tous les cours'},
  {key: 'languages', ar: 'تعليم اللغات', fr: 'Langues'},
  {key: 'it', ar: 'الإعلام الآلي', fr: 'Informatique'},
  {key: 'support', ar: 'دروس الدعم', fr: 'Soutien scolaire'},
  {key: 'training', ar: 'الدورات التكوينية', fr: 'Formations'},
];

const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'cat-lang',
    cat: 'languages',
    image: '/src/assets/images/icosium_languages_class_1797014489165.jpg',
    badgeAr: 'تعليم اللغات',
    badgeFr: 'Langues',
    metaRightAr: '[المستوى]',
    metaRightFr: '[Niveau]',
    titleAr: '[عنوان برنامج اللغة]',
    titleFr: '[Programme de langue]',
    footerLeftAr: '[مدة البرنامج]',
    footerLeftFr: '[Durée]',
  },
  {
    id: 'cat-it',
    cat: 'it',
    image: '/src/assets/images/icosium_computer_lab_1797014489647.jpg',
    badgeAr: 'الإعلام الآلي',
    badgeFr: 'Informatique',
    metaRightAr: '[المستوى]',
    metaRightFr: '[Niveau]',
    titleAr: '[عنوان دورة الإعلام الآلي]',
    titleFr: "[Cours d'informatique]",
    footerLeftAr: '[مدة البرنامج]',
    footerLeftFr: '[Durée]',
  },
  {
    id: 'cat-support',
    cat: 'support',
    image: '/src/assets/images/icosium_academic_support_1797014490841.jpg',
    badgeAr: 'دروس الدعم',
    badgeFr: 'Soutien scolaire',
    metaRightAr: '[المستوى الدراسي]',
    metaRightFr: '[Niveau scolaire]',
    titleAr: '[عنوان حصة الدعم]',
    titleFr: '[Séance de soutien]',
    footerLeftAr: '[التوقيت]',
    footerLeftFr: '[Horaire]',
  },
  {
    id: 'cat-training',
    cat: 'training',
    image: '/src/assets/images/icosium_training_workshop_1797014490632.jpg',
    badgeAr: 'الدورات التكوينية',
    badgeFr: 'Formations',
    metaRightAr: '[المستوى]',
    metaRightFr: '[Niveau]',
    titleAr: '[عنوان الدورة التكوينية]',
    titleFr: '[Formation professionnelle]',
    footerLeftAr: '[المدة]',
    footerLeftFr: '[Durée]',
  },
];

export function CourseCatalogPage() {
  const {t} = useLanguage();
  const {navigate} = useRouter();
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>('all');
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const detailRef = useRef<HTMLElement>(null);

  const visibleItems = CATALOG_ITEMS.filter(
    (item) => activeCategory === 'all' || item.cat === activeCategory,
  );

  const handleSelectDetail = (item: CatalogItem) => {
    setSelectedItem(item);
    detailRef.current?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <>
      <section className="bg-surface border-b border-outline-variant py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
            {t('دليل الدورات الشامل', 'Catalogue des cours')}
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted max-w-prose">
            {t(
              'استعرض جميع المجالات التعليمية المتاحة في ICOSIUM. البيانات الحالية هي نماذج قابلة للتعديل إلى حين تأكيد الدليل الرسمي.',
              "Parcourez tous les domaines éducatifs d'ICOSIUM. Les fiches actuelles sont des modèles modifiables en attente de confirmation.",
            )}
          </p>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Course categories"
            className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.key)}
                  className={`px-gutter-md py-2 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-muted text-on-surface-muted hover:bg-surface-tinted hover:text-primary'
                  }`}
                >
                  {t(tab.ar, tab.fr)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="bg-surface-muted border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {visibleItems.map((item) => {
            const isSelected = selectedItem?.id === item.id;
            return (
              <article
                key={item.id}
                className={`group bg-surface border rounded-md overflow-hidden flex flex-col justify-between transition-colors duration-state-change ${
                  isSelected ? 'border-primary' : 'border-outline-variant hover:border-primary'
                }`}
              >
                <div className="flex flex-col">
                  <div className="aspect-[16/9] bg-surface-muted overflow-hidden border-b border-outline-variant">
                    <img
                      src={item.image}
                      alt={t(item.badgeAr, item.badgeFr)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-surface-tinted text-on-surface-tinted font-label text-label-sm">
                        {t(item.badgeAr, item.badgeFr)}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-muted">
                        {t(item.metaRightAr, item.metaRightFr)}
                      </span>
                    </div>
                    <h2 className="font-title text-title-lg text-on-surface">
                      {t(item.titleAr, item.titleFr)}
                    </h2>
                    <p className="font-body text-body-sm text-on-surface-muted">
                      {t('[وصف قصير للبرنامج القابل للتعديل]', '[Courte description modifiable]')}
                    </p>
                  </div>
                </div>
                <div className="mx-gutter-lg mb-gutter-lg pt-gutter-md border-t border-outline-variant flex items-center justify-between">
                  <span className="font-label text-label-sm text-on-surface-muted">
                    {t(item.footerLeftAr, item.footerLeftFr)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectDetail(item)}
                    className="font-label text-label-md text-primary hover:text-primary-deep cursor-pointer"
                  >
                    {t('تفاصيل الدورة', 'Voir détails')}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Course Detail Template Panel */}
      <section
        ref={detailRef}
        id="course-detail-panel"
        className="bg-surface border-b border-outline-variant py-section-sm"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="bg-surface-muted border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div>
                <span className="font-label text-label-sm text-primary">
                  {t('نموذج تفاصيل الدورة', 'Modèle de fiche de cours')}
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  {selectedItem
                    ? t(selectedItem.titleAr, selectedItem.titleFr)
                    : t('[عنوان البرنامج المختار]', '[Titre du programme sélectionné]')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate('registration', {
                    category: selectedItem?.cat,
                    program: selectedItem ? t(selectedItem.badgeAr, selectedItem.badgeFr) : undefined,
                  })
                }
                className="px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-deep transition-colors duration-state-change cursor-pointer whitespace-nowrap"
              >
                {t('اطلب التسجيل / المعلومات', "Demander l'inscription")}
              </button>
            </div>
            <p className="font-body text-body-md text-on-surface-muted">
              {t(
                'تُعرض هنا الأهداف التعليمية، المتطلبات، التوقيت، والرسوم عند تأكيدها من إدارة ICOSIUM.',
                "Les objectifs pédagogiques, prérequis, horaires et tarifs s'affichent ici après confirmation.",
              )}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
