import {LocalImageSlot} from '../components/LocalImageSlot';
import {useLanguage} from '../context/LanguageContext';
import {useRouter} from '../context/RouterContext';

const SUPPORT_CARDS = [1, 2, 3];

export function AcademicSupportPage() {
  const {t} = useLanguage();
  const {navigate} = useRouter();

  return (
    <>
      <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-tinted text-on-surface-tinted">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                menu_book
              </span>
              <span className="font-label text-label-sm">
                {t('الدعم المدرسي', 'Soutien scolaire')}
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
              {t('دروس الدعم', 'Cours de soutien scolaire')}
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {t(
                'استفد من حصص الدعم الدراسي لتعزيز الفهم ومراجعة الدروس. المستويات والمواد والتوقيت قابلة للتعديل وتأكيدها من إدارة المركز.',
                'Bénéficiez de séances de soutien scolaire pour renforcer la compréhension et réviser les leçons. Les niveaux, matières et horaires sont modifiables après confirmation.',
              )}
            </p>
          </div>
          <div className="lg:col-span-5">
            <LocalImageSlot
              storageKey="support_room_photo"
              defaultSrc="/src/assets/images/icosium_academic_support_1797014490841.jpg"
              icon="menu_book"
              titleAr="قاعة دروس الدعم الدراسي — ICOSIUM"
              titleFr="Salle de soutien scolaire — ICOSIUM"
              aspectClass="aspect-[16/10]"
              bgClass="bg-surface-muted"
            />
          </div>
        </div>
      </section>

      <section className="bg-surface-muted border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-xl">
            {t('جدول الحصص والأفواج (قيد التأكيد)', 'Niveaux, matières et groupes (à confirmer)')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {SUPPORT_CARDS.map((id) => (
              <article
                key={id}
                className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span className="px-3 py-1 rounded-full bg-surface-tinted text-on-surface-tinted font-label text-label-sm self-start">
                    {t('[المستوى الدراسي]', '[Niveau scolaire]')}
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface">
                    {t('[المادة]', '[Matière]')}
                  </h3>
                  <dl className="flex flex-col gap-1.5 border-t border-outline-variant pt-gutter-sm text-body-sm">
                    <div className="flex justify-between">
                      <dt className="text-on-surface-muted">{t('الأستاذ:', 'Enseignant :')}</dt>
                      <dd className="font-label text-on-surface">
                        {t('[الأستاذ]', '[Enseignant]')}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-on-surface-muted">{t('البرنامج:', 'Programme :')}</dt>
                      <dd className="font-label text-on-surface">
                        {t('[البرنامج]', '[Programme]')}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-on-surface-muted">{t('التوقيت:', 'Horaire :')}</dt>
                      <dd className="font-label text-on-surface">{t('[التوقيت]', '[Horaire]')}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-on-surface-muted">{t('الرسوم:', 'Tarif :')}</dt>
                      <dd className="font-label text-on-surface">{t('[الرسوم]', '[Tarif]')}</dd>
                    </div>
                  </dl>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('registration', {category: 'support'})}
                  className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-deep transition-colors duration-state-change cursor-pointer"
                >
                  {t('طلب التسجيل', "Demander l'inscription")}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-on-primary py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg">
          <div>
            <h2 className="font-headline text-headline-md text-on-primary">
              {t('استفسر عن حصص الدعم الدراسي', 'Renseignez-vous sur le soutien scolaire')}
            </h2>
            <p className="font-body text-body-md text-on-primary/90">
              {t(
                'تواصل معنا للتعرف على المستويات والمواد المتاحة.',
                'Contactez-nous pour connaître les niveaux et matières disponibles.',
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('registration', {category: 'support'})}
            className="px-gutter-lg py-3 rounded bg-surface text-primary font-label text-label-lg hover:bg-surface-tinted transition-colors duration-state-change cursor-pointer whitespace-nowrap"
          >
            {t('إرسال استفسار', 'Envoyer une demande')}
          </button>
        </div>
      </section>
    </>
  );
}
