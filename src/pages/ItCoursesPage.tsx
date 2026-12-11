import {LocalImageSlot} from '../components/LocalImageSlot';
import {useLanguage} from '../context/LanguageContext';
import {useRouter} from '../context/RouterContext';

const IT_PROGRAM_CARDS = [1, 2, 3];

export function ItCoursesPage() {
  const {t} = useLanguage();
  const {navigate} = useRouter();

  return (
    <>
      {/* Hero Heading */}
      <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-tinted text-on-surface-tinted">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                computer
              </span>
              <span className="font-label text-label-sm">
                {t('قسم الإعلام الآلي', 'Département Informatique')}
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {t('الإعلام الآلي والتقنيات الرقمية', 'Informatique et compétences numériques')}
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {t(
                'طوّر مهاراتك الرقمية من خلال برامج ودروس في مجال الإعلام الآلي. جميع الفئات والبرامج قابلة للتعديل حسب الدليل الرسمي للمركز.',
                "Développez vos compétences numériques à travers des programmes et cours d'informatique. Les catégories ci-dessous sont modifiables selon le catalogue officiel.",
              )}
            </p>
          </div>
          <div className="lg:col-span-5">
            <LocalImageSlot
              storageKey="it_room_photo"
              defaultSrc="/src/assets/images/icosium_computer_lab_1797014489647.jpg"
              icon="desktop_windows"
              titleAr="قاعة الإعلام الآلي — ICOSIUM"
              titleFr="Salle informatique — ICOSIUM"
              aspectClass="aspect-[16/10]"
              bgClass="bg-surface-muted"
            />
          </div>
        </div>
      </section>

      {/* Editable IT Course Categories & Program Detail Cards */}
      <section className="bg-surface-muted border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-xl">
            {t('فئات وبرامج الإعلام الآلي (قابلة للتعديل)', 'Catégories et programmes (modifiables)')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {IT_PROGRAM_CARDS.map((id) => (
              <article
                key={id}
                className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span className="px-3 py-1 rounded-full bg-surface-tinted text-on-surface-tinted font-label text-label-sm self-start">
                    {t('[فئة الدورة]', '[Catégorie]')}
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface">
                    {t('[اسم برنامج الإعلام الآلي]', '[Titre du programme informatique]')}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    {t(
                      '[أهداف التعلم والمهارات المستهدفة]',
                      "[Objectifs d'apprentissage et compétences]",
                    )}
                  </p>
                  <dl className="flex flex-col gap-1 border-t border-outline-variant pt-gutter-sm text-body-sm">
                    <div className="flex justify-between">
                      <dt className="text-on-surface-muted">{t('المستوى:', 'Niveau :')}</dt>
                      <dd className="font-label text-on-surface">{t('[المستوى]', '[Niveau]')}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-on-surface-muted">{t('المدة:', 'Durée :')}</dt>
                      <dd className="font-label text-on-surface">
                        {t('[مدة البرنامج]', '[Durée]')}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-on-surface-muted">{t('الرسوم:', 'Tarif :')}</dt>
                      <dd className="font-label text-on-surface">{t('[الرسوم]', '[Tarif]')}</dd>
                    </div>
                  </dl>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('registration', {category: 'it'})}
                  className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-deep transition-colors duration-state-change cursor-pointer"
                >
                  {t('اطلب المعلومات', 'Demander des infos')}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry CTA */}
      <section className="bg-primary text-on-primary py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg">
          <div>
            <h2 className="font-headline text-headline-md text-on-primary">
              {t('استفسر عن دورات الإعلام الآلي', "Renseignez-vous sur nos cours d'informatique")}
            </h2>
            <p className="font-body text-body-md text-on-primary/90">
              {t(
                'تواصل معنا لمعرفة البرامج والمواعيد المتاحة.',
                'Contactez-nous pour connaître les programmes et horaires disponibles.',
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('registration', {category: 'it'})}
            className="px-gutter-lg py-3 rounded bg-surface text-primary font-label text-label-lg hover:bg-surface-tinted transition-colors duration-state-change cursor-pointer whitespace-nowrap"
          >
            {t('إرسال استفسار', 'Envoyer une demande')}
          </button>
        </div>
      </section>
    </>
  );
}
