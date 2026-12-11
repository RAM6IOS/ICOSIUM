import React, {useState} from 'react';
import {LocalImageSlot} from '../components/LocalImageSlot';
import {useLanguage} from '../context/LanguageContext';

export function ContactPage() {
  const {t} = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [hasError, setHasError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = Boolean(name.trim() && phone.trim() && message.trim());
    setHasError(!ok);
    setSubmitted(ok);
    if (ok) {
      setName('');
      setPhone('');
      setMessage('');
    }
  };

  return (
    <div className="flex-1 bg-surface-muted py-section-sm lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Contact Details */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface mb-gutter-sm">
              {t('اتصل بـ ICOSIUM', 'Contacter ICOSIUM')}
            </h1>
            <p className="font-body text-body-md text-on-surface-muted">
              {t(
                'معلومات التواصل القابلة للتحديث والمراجعة قبل النشر الرسمي.',
                'Coordonnées modifiables soumises à confirmation finale avant publication.',
              )}
            </p>
          </div>

          {/* Address & Telephone */}
          <div className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-start gap-gutter-md">
              <span
                className="material-symbols-outlined text-primary text-headline-md shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <div>
                <h2 className="font-title text-title-md text-on-surface">
                  {t('العنوان', 'Adresse')}
                </h2>
                <p className="font-body text-body-md text-on-surface-muted">
                  02 Boulevard Mokhtari Ali, Boufarik, Blida, Algeria
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md border-t border-outline-variant pt-gutter-md">
              <span
                className="material-symbols-outlined text-primary text-headline-md shrink-0"
                aria-hidden="true"
              >
                call
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-on-surface">
                  {t('الهاتف الثابت (قيد التأكيد النهائي)', 'Téléphone fixe (à confirmer)')}
                </h2>
                <a
                  href="tel:028377649"
                  className="font-label text-label-lg text-primary hover:text-primary-deep self-start"
                  dir="ltr"
                >
                  028 37 76 49
                </a>
                <a
                  href="tel:028377649"
                  className="inline-flex items-center gap-1 self-start mt-1 px-3 py-1.5 rounded bg-primary text-on-primary font-label text-label-sm hover:bg-primary-deep transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    phone_forwarded
                  </span>
                  <span>{t('اتصل الآن', 'Appeler maintenant')}</span>
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-md">
              <h2 className="font-title text-title-md text-on-surface">
                {t('روابط التواصل الاجتماعي', 'Réseaux sociaux')}
              </h2>
              <a
                href="https://www.facebook.com/icosiumschoool/?locale=ar_AR"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-md text-primary hover:underline self-start"
              >
                Facebook — ICOSIUM School
              </a>
              <div className="bg-surface-tinted border border-outline-variant rounded p-3 flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-tinted">
                  {t(
                    'حسابات إنستغرام مقترحة (تتطلب تأكيد الحساب الرسمي):',
                    'Comptes Instagram candidats (confirmation requise) :',
                  )}
                </span>
                <a
                  href="https://www.instagram.com/icosium_school/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-primary hover:underline self-start"
                  dir="ltr"
                >
                  instagram.com/icosium_school/
                </a>
                <a
                  href="https://www.instagram.com/icosium.school/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-primary hover:underline self-start"
                  dir="ltr"
                >
                  instagram.com/icosium.school/
                </a>
              </div>
            </div>
          </div>

          {/* Boufarik Map Slot */}
          <LocalImageSlot
            storageKey="contact_map_photo"
            defaultSrc="/src/assets/images/icosium_boufarik_location_1797014491283.jpg"
            icon="map"
            titleAr="مقر ICOSIUM — 02 شارع مختاري علي، بوفاريك، البليدة"
            titleFr="Siège ICOSIUM — 02 Boulevard Mokhtari Ali, Boufarik"
            aspectClass="aspect-[16/9]"
            bgClass="bg-surface"
          />
        </div>

        {/* Contact Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="bg-surface border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              {t('أرسل رسالة أو استفسار', 'Envoyer un message')}
            </h2>

            {submitted && (
              <div
                role="status"
                className="p-gutter-md rounded bg-success-container border border-success text-on-success-container font-body text-body-sm"
              >
                {t(
                  'تم التحقق من الرسالة (نموذج واجهة أولي). يرجى الاتصال بالمركز عند الحاجة.',
                  'Message validé (prototype frontend). Veuillez contacter le centre par téléphone si besoin.',
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  {t('الاسم الكامل *', 'Nom complet *')}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (hasError) setHasError(false);
                  }}
                  className="w-full px-gutter-md py-2.5 rounded border border-outline bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  {t('رقم الهاتف *', 'Téléphone *')}
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (hasError) setHasError(false);
                  }}
                  className="w-full px-gutter-md py-2.5 rounded border border-outline bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  {t('الرسالة *', 'Message *')}
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (hasError) setHasError(false);
                  }}
                  className="w-full px-gutter-md py-2.5 rounded border border-outline bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>

              {hasError && (
                <span role="alert" className="font-body text-body-sm text-error">
                  {t(
                    'يرجى ملء جميع الحقول المطلوبة.',
                    'Veuillez remplir tous les champs obligatoires.',
                  )}
                </span>
              )}

              <button
                type="submit"
                className="self-start px-gutter-xl py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-deep transition-colors duration-state-change cursor-pointer"
              >
                {t('إرسال', 'Envoyer')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
