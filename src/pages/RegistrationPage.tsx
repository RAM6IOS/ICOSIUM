import React, {useEffect, useRef, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {useRouter} from '../context/RouterContext';

interface FormErrors {
  name?: boolean;
  phone?: boolean;
  email?: boolean;
  category?: boolean;
  message?: boolean;
}

export function RegistrationPage() {
  const {t} = useLanguage();
  const {params} = useRouter();
  const successRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(params.category ?? '');
  const [program, setProgram] = useState(params.program ?? '');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (params.category) setCategory(params.category);
    if (params.program) setProgram(params.program);
  }, [params.category, params.program]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length <= 1) {
      nextErrors.name = true;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 12) {
      nextErrors.phone = true;
    }

    if (email.trim() !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = true;
    }

    if (category === '') {
      nextErrors.category = true;
    }

    if (message.trim().length <= 2) {
      nextErrors.message = true;
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setCategory('');
      setProgram('');
      setMessage('');
      setTimeout(() => {
        successRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
      }, 50);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div className="flex-1 bg-surface-muted py-section-sm lg:py-section-lg">
      <div className="max-w-3xl mx-auto px-gutter-md lg:px-gutter-xl">
        <div className="mb-gutter-xl">
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface mb-gutter-sm text-balance">
            {t('ابدأ رحلتك التعليمية مع ICOSIUM', 'Commencez votre parcours avec ICOSIUM')}
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted">
            {t(
              'أرسل استفسارك وسنتيح لك إمكانية التواصل مع المركز للحصول على معلومات حول البرامج والدورات المتاحة.',
              'Envoyez votre demande pour obtenir des informations sur les programmes et formations disponibles.',
            )}
          </p>
        </div>

        {/* Success Banner */}
        {submitted && (
          <div
            ref={successRef}
            role="status"
            className="mb-gutter-lg p-gutter-lg rounded-md bg-success-container border border-success text-on-success-container flex items-start gap-gutter-md"
          >
            <span className="material-symbols-outlined text-headline-md shrink-0" aria-hidden="true">
              check_circle
            </span>
            <div>
              <h2 className="font-title text-title-md mb-1">
                {t(
                  'تم التحقق من النموذج بنجاح (نموذج واجهة أولي)',
                  'Formulaire validé (prototype frontend)',
                )}
              </h2>
              <p className="font-body text-body-sm">
                {t(
                  'هذا نموذج تصميم أولي للواجهة الأمامية ولا يرتبط بخادم إرسال فعلي حالياً. للتواصل المباشر يرجى الاتصال على 028 37 76 49.',
                  'Ceci est un prototype frontend sans envoi serveur actif. Pour un contact direct, appelez le 028 37 76 49.',
                )}
              </p>
            </div>
          </div>
        )}

        {/* Inquiry Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-surface border border-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            {/* Full Name */}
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
                  if (errors.name) setErrors((prev) => ({...prev, name: false}));
                }}
                placeholder={t('أدخل اسمك الكامل', 'Entrez votre nom complet')}
                className={`w-full px-gutter-md py-2.5 rounded border bg-surface text-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.name ? 'border-error focus:border-error' : 'border-outline focus:border-primary'
                }`}
              />
              {errors.name && (
                <span role="alert" className="font-body text-body-sm text-error">
                  {t('يرجى إدخال الاسم الكامل.', 'Veuillez saisir votre nom complet.')}
                </span>
              )}
            </label>

            {/* Phone */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">
                {t('رقم الهاتف *', 'Numéro de téléphone *')}
              </span>
              <input
                type="tel"
                inputMode="numeric"
                required
                dir="ltr"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({...prev, phone: false}));
                }}
                placeholder="05XX XX XX XX"
                className={`w-full px-gutter-md py-2.5 rounded border bg-surface text-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.phone ? 'border-error focus:border-error' : 'border-outline focus:border-primary'
                }`}
              />
              {errors.phone && (
                <span role="alert" className="font-body text-body-sm text-error">
                  {t(
                    'يرجى إدخال رقم هاتف صحيح (9 إلى 10 أرقام).',
                    'Veuillez saisir un numéro valide (9 à 10 chiffres).',
                  )}
                </span>
              )}
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            {/* Email (Optional) */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">
                {t('البريد الإلكتروني (اختياري)', 'E-mail (optionnel)')}
              </span>
              <input
                type="email"
                inputMode="email"
                dir="ltr"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({...prev, email: false}));
                }}
                placeholder={t('name@domain.com', 'nom@domaine.com')}
                className={`w-full px-gutter-md py-2.5 rounded border bg-surface text-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.email ? 'border-error focus:border-error' : 'border-outline focus:border-primary'
                }`}
              />
              {errors.email && (
                <span role="alert" className="font-body text-body-sm text-error">
                  {t(
                    'يرجى إدخال بريد إلكتروني صحيح.',
                    'Veuillez saisir une adresse e-mail valide.',
                  )}
                </span>
              )}
            </label>

            {/* Category Selector */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">
                {t('مجال التعلم *', "Domaine d'apprentissage *")}
              </span>
              <select
                required
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  if (errors.category) setErrors((prev) => ({...prev, category: false}));
                }}
                className={`w-full px-gutter-md py-2.5 rounded border bg-surface text-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.category
                    ? 'border-error focus:border-error'
                    : 'border-outline focus:border-primary'
                }`}
              >
                <option value="" disabled>
                  {t('اختر مجال التعلم', 'Choisir un domaine')}
                </option>
                <option value="languages">{t('تعليم اللغات', 'Apprentissage des langues')}</option>
                <option value="it">{t('الإعلام الآلي', 'Informatique')}</option>
                <option value="support">{t('دروس الدعم', 'Cours de soutien')}</option>
                <option value="training">{t('الدورات التكوينية', 'Formations')}</option>
                <option value="general">{t('استفسار عام', 'Demande générale')}</option>
              </select>
              {errors.category && (
                <span role="alert" className="font-body text-body-sm text-error">
                  {t('يرجى اختيار مجال التعلم.', 'Veuillez sélectionner un domaine.')}
                </span>
              )}
            </label>
          </div>

          {/* Requested Program */}
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface">
              {t('البرنامج المطلوب', 'Programme souhaité')}
            </span>
            <input
              type="text"
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              placeholder={t(
                'مثال: لغة معينة، إعلام آلي، أو دعم دراسي',
                'Ex : langue, informatique ou soutien scolaire',
              )}
              className="w-full px-gutter-md py-2.5 rounded border border-outline bg-surface text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </label>

          {/* Message */}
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
                if (errors.message) setErrors((prev) => ({...prev, message: false}));
              }}
              placeholder={t('اكتب استفسارك هنا...', 'Écrivez votre demande ici...')}
              className={`w-full px-gutter-md py-2.5 rounded border bg-surface text-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                errors.message
                  ? 'border-error focus:border-error'
                  : 'border-outline focus:border-primary'
              }`}
            />
            {errors.message && (
              <span role="alert" className="font-body text-body-sm text-error">
                {t('يرجى كتابة رسالتك.', 'Veuillez saisir votre message.')}
              </span>
            )}
          </label>

          <div className="pt-gutter-sm">
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-deep transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                send
              </span>
              <span>{t('إرسال الاستفسار', 'Envoyer la demande')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
