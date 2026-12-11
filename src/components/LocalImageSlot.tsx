import React, {useEffect, useRef, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';

interface LocalImageSlotProps {
  storageKey: string;
  defaultSrc?: string;
  icon: string;
  titleAr: string;
  titleFr: string;
  subtitleAr?: string;
  subtitleFr?: string;
  aspectClass?: string;
  bgClass?: string;
}

const MAX_DIMENSION = 1280;

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read_error'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('decode_error'));
      img.onload = () => {
        const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function LocalImageSlot({
  storageKey,
  defaultSrc,
  icon,
  titleAr,
  titleFr,
  subtitleAr,
  subtitleFr,
  aspectClass = 'aspect-[16/10]',
  bgClass = 'bg-surface-tinted',
}: LocalImageSlotProps) {
  const {t} = useLanguage();
  const inputRef = useRef<HTMLInputElement>(null);
  const [customSrc, setCustomSrc] = useState<string | null>(null);
  const [defaultFailed, setDefaultFailed] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fullKey = `icosium_local_img_${storageKey}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(fullKey);
      if (saved) setCustomSrc(saved);
    } catch {
      // Ignore storage access errors
    }
  }, [fullKey]);

  const activeSrc = customSrc ?? (!defaultFailed ? defaultSrc : null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg(t('يرجى اختيار ملف صورة صالح.', 'Veuillez sélectionner un fichier image valide.'));
      return;
    }

    try {
      setErrorMsg(null);
      const dataUrl = await compressImageToDataUrl(file);
      localStorage.setItem(fullKey, dataUrl);
      setCustomSrc(dataUrl);
    } catch {
      setErrorMsg(
        t(
          'تعذر حفظ الصورة محلياً (حجم الملف كبير).',
          "Impossible d'enregistrer l'image localement (fichier trop volumineux).",
        ),
      );
    }
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(fullKey);
    } catch {
      // Ignore storage errors
    }
    setCustomSrc(null);
    setErrorMsg(null);
  };

  return (
    <div className="flex flex-col gap-2">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label={t(titleAr, titleFr)}
      />

      {activeSrc ? (
        <div
          className={`relative group ${aspectClass} bg-surface border border-outline-variant rounded-md overflow-hidden`}
        >
          <img
            src={activeSrc}
            alt={t(titleAr, titleFr)}
            referrerPolicy="no-referrer"
            onError={() => {
              if (!customSrc) setDefaultFailed(true);
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 inset-x-3 flex items-center justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-state-change">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface/95 text-on-surface border border-outline-variant font-label text-label-sm hover:border-primary hover:text-primary transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                upload
              </span>
              <span>{t('تغيير الصورة', 'Changer')}</span>
            </button>
            {customSrc && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-surface/95 text-error border border-outline-variant font-label text-label-sm hover:bg-error-container transition-colors duration-state-change cursor-pointer"
                aria-label={t('استعادة الصورة الافتراضية', "Réinitialiser l'image")}
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  restart_alt
                </span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div
          className={`${aspectClass} ${bgClass} border border-dashed border-outline rounded-md flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center`}
        >
          <span className="material-symbols-outlined text-headline-lg text-primary" aria-hidden="true">
            {icon}
          </span>
          <span className="font-label text-label-md text-on-surface-tinted">
            {t(titleAr, titleFr)}
          </span>
          {subtitleAr && subtitleFr && (
            <span className="font-body text-body-sm text-on-surface-muted">
              {t(subtitleAr, subtitleFr)}
            </span>
          )}
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface text-primary border border-outline hover:border-primary hover:bg-surface-tinted font-label text-label-sm transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              add_photo_alternate
            </span>
            <span>{t('إضافة صورة (حفظ محلي)', 'Ajouter une photo (local)')}</span>
          </button>
        </div>
      )}

      {errorMsg && (
        <p role="alert" className="font-body text-body-sm text-error">
          {errorMsg}
        </p>
      )}
    </div>
  );
}
