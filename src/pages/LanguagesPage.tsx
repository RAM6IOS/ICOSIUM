import {useRef, useState} from 'react';
import {LocalImageSlot} from '../components/LocalImageSlot';
import {useLanguage} from '../context/LanguageContext';
import {useRouter} from '../context/RouterContext';

const LANGUAGE_TEMPLATES = [
  {id: 1, icon: 'language'},
  {id: 2, icon: 'record_voice_over'},
  {id: 3, icon: 'forum'},
];

const FAQ_ITEMS = [
  {
    id: 'faq-1',
    qAr: 'كيف يمكنني معرفة اللغات المتاحة حالياً؟',
    qFr: 'Comment connaître les langues disponibles ?',
    aAr: 'يمكنكم إرسال استفسار عبر صفحة التسجيل أو التواصل معنا عبر الهاتف.',
    aFr: "Vous pouvez envoyer une demande via le formulaire d'inscription ou nous appeler.",
  },
  {
    id: 'faq-2',
    qAr: 'كيف يتم تحديد المستوى؟',
    qFr: 'Comment est évalué le niveau ?',
    aAr: '[تفاصيل تحديد المستوى تُضاف من طرف المؤسسة]',
    aFr: "[Modalités d'évaluation à confirmer par le centre]",
  },
];

export function LanguagesPage() {
  const {t} = useLanguage();
  const {navigate} = useRouter();
  const detailRef = useRef<HTMLElement>(null);
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const handleOpenTemplate = (cardId: number) => {
    setSelectedCard(cardId);
    detailRef.current?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <>
      {/* Hero Heading */}
      <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-tinted text-on-surface-tinted">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                translate
              </span>
              <span className="font-label text-label-sm">
                {t('قسم اللغات', 'Département des langues')}
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
              {t('تعليم اللغات', 'Apprentissage des langues')}
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {t(
                'اكتشف برامج تعلم اللغات وطوّر مهاراتك في التواصل والتعبير. البطاقات أدناه مخصصة وقابلة للتعديل لعرض اللغات المعتمدة فور تأكيدها.',
                'Découvrez nos programmes linguistiques et développez vos compétences en communication. Les cartes ci-dessous sont modifiables selon le catalogue officiel.',
              )}
            </p>
          </div>
          <div className="lg:col-span-5">
            <LocalImageSlot
              storageKey="languages_room_photo"
              defaultSrc="/src/assets/images/icosium_languages_class_1797014489165.jpg"
              icon="translate"
              titleAr="قاعة تعليم اللغات — ICOSIUM"
              titleFr="Salle de langues — ICOSIUM"
              aspectClass="aspect-[16/10]"
              bgClass="bg-surface-muted"
            />
          </div>
        </div>
      </section>

      {/* Editable Language Cards */}
      <section className="bg-surface-muted border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              {t('برامج اللغات المتاحة (قابلة للتعديل)', 'Programmes de langues (modifiables)')}
            </h2>
            <span className="font-label text-label-sm text-on-surface-muted">
              {t('حقول قابلة للتحديث من إدارة المركز', "Champs éditables par l'établissement")}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {LANGUAGE_TEMPLATES.map((item) => (
              <article
                key={item.id}
                className={`bg-surface border rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ${
                  selectedCard === item.id ? 'border-primary' : 'border-outline-variant'
                }`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-tinted text-primary">
                      <span
                        className="material-symbols-outlined text-title-lg"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                    </span>
                    <span className="px-2.5 py-1 rounded bg-surface-muted text-on-surface-muted font-label text-label-sm">
                      {t('[المستوى]', '[Niveau]')}
                    </span>
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">
                    {t('[اسم اللغة]', '[Nom de la langue]')}
                  </h3>
                  <dl className="flex flex-col gap-gutter-xs border-t border-outline-variant pt-gutter-sm">
                    <div className="flex justify-between text-body-sm">
                      <dt className="text-on-surface-muted">{t('مدة البرنامج:', 'Durée :')}</dt>
                      <dd className="font-label text-on-surface">{t('[مدة البرنامج]', '[Durée]')}</dd>
                    </div>
                    <div className="flex justify-between text-body-sm">
                      <dt className="text-on-surface-muted">
                        {t('مواعيد الدراسة:', 'Horaires :')}
                      </dt>
                      <dd className="font-label text-on-surface">
                        {t('[مواعيد الدراسة]', '[Horaires]')}
                      </dd>
                    </div>
                    <div className="flex justify-between text-body-sm">
                      <dt className="text-on-surface-muted">{t('رسوم البرنامج:', 'Tarif :')}</dt>
                      <dd className="font-label text-on-surface">
                        {t('[رسوم البرنامج]', '[Tarif]')}
                      </dd>
                    </div>
                  </dl>
                </div>
                <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenTemplate(item.id)}
                    className="font-label text-label-md text-primary hover:text-primary-deep cursor-pointer"
                  >
                    {t('نموذج التفاصيل', 'Modèle de fiche')}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('registration', {category: 'languages'})}
                    className="px-3 py-1.5 rounded bg-primary text-on-primary font-label text-label-sm hover:bg-primary-deep transition-colors duration-state-change cursor-pointer"
                  >
                    {t('استفسار', 'Demander')}
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Reusable Detail Template Preview + FAQ Accordion */}
      <section
        ref={detailRef}
        id="detail-template-section"
        className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg"
      >
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-on-surface">
              {t('نموذج صفحة تفاصيل برنامج اللغة', 'Modèle de fiche programme linguistique')}
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              {t(
                'هيكل موحد لعرض معلومات أي برنامج لغة عند إضافته من طرف الإدارة.',
                "Structure réutilisable pour présenter les informations d'un programme de langue.",
              )}
            </p>
            <div className="bg-surface-muted border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-lg text-on-surface">
                {t('[اسم اللغة] — [المستوى]', '[Nom de la langue] — [Niveau]')}
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                {t(
                  '[وصف أهداف البرنامج ومحاوره التعليمية]',
                  '[Description des objectifs et axes pédagogiques]',
                )}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-sm">
                <div className="bg-surface border border-outline-variant rounded p-3">
                  <span className="block text-label-sm text-on-surface-muted">
                    {t('المدة', 'Durée')}
                  </span>
                  <span className="font-label text-label-md text-on-surface">
                    {t('[مدة البرنامج]', '[Durée]')}
                  </span>
                </div>
                <div className="bg-surface border border-outline-variant rounded p-3">
                  <span className="block text-label-sm text-on-surface-muted">
                    {t('التوقيت', 'Horaires')}
                  </span>
                  <span className="font-label text-label-md text-on-surface">
                    {t('[مواعيد الدراسة]', '[Horaires]')}
                  </span>
                </div>
                <div className="bg-surface border border-outline-variant rounded p-3">
                  <span className="block text-label-sm text-on-surface-muted">
                    {t('الرسوم', 'Tarif')}
                  </span>
                  <span className="font-label text-label-md text-on-surface">
                    {t('[رسوم البرنامج]', '[Tarif]')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-on-surface">
              {t('الأسئلة الشائعة', 'Questions fréquentes')}
            </h2>
            <div className="flex flex-col gap-gutter-sm">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = Boolean(openFaqIds[faq.id]);
                return (
                  <div key={faq.id} className="border border-outline-variant rounded-md">
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-gutter-md py-3 flex items-center justify-between gap-2 text-start font-label text-label-lg text-on-surface cursor-pointer"
                    >
                      <span>{t(faq.qAr, faq.qFr)}</span>
                      <span
                        className={`material-symbols-outlined text-title-md text-primary transition-transform duration-state-change shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-gutter-md pb-3 font-body text-body-sm text-on-surface-muted">
                        {t(faq.aAr, faq.aFr)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Registration Inquiry CTA */}
      <section className="bg-primary text-on-primary py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg">
          <div>
            <h2 className="font-headline text-headline-md text-on-primary">
              {t('استفسر عن برامج اللغات', 'Renseignez-vous sur nos cours de langues')}
            </h2>
            <p className="font-body text-body-md text-on-primary/90">
              {t(
                'أرسل طلب معلومات وسيتواصل معكم فريق المركز.',
                "Envoyez une demande d'information à notre équipe.",
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('registration', {category: 'languages'})}
            className="px-gutter-lg py-3 rounded bg-surface text-primary font-label text-label-lg hover:bg-surface-tinted transition-colors duration-state-change cursor-pointer whitespace-nowrap"
          >
            {t('إرسال استفسار', 'Envoyer une demande')}
          </button>
        </div>
      </section>
    </>
  );
}
