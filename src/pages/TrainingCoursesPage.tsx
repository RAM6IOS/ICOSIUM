import {LocalImageSlot} from '../components/LocalImageSlot';
import {useLanguage} from '../context/LanguageContext';
import {useRouter} from '../context/RouterContext';

const TRAINING_CARDS = [1, 2, 3];

export function TrainingCoursesPage() {
  const {t} = useLanguage();
  const {navigate} = useRouter();

  return (
    <>
      <section className="bg-surface border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-tinted text-on-surface-tinted">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                auto_stories
              </span>
              <span className="font-label text-label-sm">
                {t('التكوين وتطوير المهارات', 'Formations')}
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface">
              {t('الدورات التكوينية', 'Formations')}
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
              {t(
                'اكتشف الدورات التعليمية والتكوينية المتاحة وطوّر مهارات جديدة. جميع تفاصيل الدورات أدناه قابلة للتعديل وتُحدَّث عند تأكيدها من المؤسسة.',
                'Découvrez les formations éducatives disponibles pour acquérir de nouvelles compétences. Les fiches ci-dessous sont modifiables selon le programme officiel.',
              )}
            </p>
          </div>
          <div className="lg:col-span-5">
            <LocalImageSlot
              storageKey="training_room_photo"
              defaultSrc="/src/assets/images/icosium_training_workshop_1797014490632.jpg"
              icon="auto_stories"
              titleAr="قاعة الدورات التكوينية — ICOSIUM"
              titleFr="Salle de formations — ICOSIUM"
              aspectClass="aspect-[16/10]"
              bgClass="bg-surface-muted"
            />
          </div>
        </div>
      </section>

      <section className="bg-surface-muted border-b border-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mb-gutter-xl">
            {t('دليل الدورات التكوينية (قابل للتعديل)', 'Catalogue des formations (modifiable)')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {TRAINING_CARDS.map((id) => (
              <article
                key={id}
                className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-surface-tinted text-on-surface-tinted font-label text-label-sm">
                      {t('[مجال التكوين]', '[Domaine]')}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-muted">
                      {t('[حالة التسجيل]', '[Statut]')}
                    </span>
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">
                    {t('[عنوان الدورة]', '[Titre de la formation]')}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    {t('[وصف موجز للدورة التكوينية]', '[Description courte de la formation]')}
                  </p>
                  <dl className="flex flex-col gap-1 border-t border-outline-variant pt-gutter-sm text-body-sm">
                    <div className="flex justify-between">
                      <dt className="text-on-surface-muted">{t('المدة:', 'Durée :')}</dt>
                      <dd className="font-label text-on-surface">{t('[المدة]', '[Durée]')}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-on-surface-muted">{t('التوقيت:', 'Horaire :')}</dt>
                      <dd className="font-label text-on-surface">{t('[التوقيت]', '[Horaire]')}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-on-surface-muted">
                        {t('الفئة المستهدفة:', 'Public cible :')}
                      </dt>
                      <dd className="font-label text-on-surface">
                        {t('[الفئة المستهدفة]', '[Public]')}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-on-surface-muted">{t('الرسوم:', 'Tarif :')}</dt>
                      <dd className="font-label text-on-surface">{t('[السعر]', '[Tarif]')}</dd>
                    </div>
                  </dl>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('registration', {category: 'training'})}
                  className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded bg-primary text-on-primary font-label text-label-md hover:bg-primary-deep transition-colors duration-state-change cursor-pointer"
                >
                  {t('استفسار عن الدورة', 'Demander des infos')}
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
              {t('هل تبحث عن دورة تكوينية محددة؟', 'Vous cherchez une formation spécifique ?')}
            </h2>
            <p className="font-body text-body-md text-on-primary/90">
              {t(
                'تواصل معنا للاستفسار عن البرامج التكوينية القادمة.',
                'Contactez-nous pour connaître nos prochaines sessions.',
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('registration', {category: 'training'})}
            className="px-gutter-lg py-3 rounded bg-surface text-primary font-label text-label-lg hover:bg-surface-tinted transition-colors duration-state-change cursor-pointer whitespace-nowrap"
          >
            {t('إرسال استفسار', 'Envoyer une demande')}
          </button>
        </div>
      </section>
    </>
  );
}
