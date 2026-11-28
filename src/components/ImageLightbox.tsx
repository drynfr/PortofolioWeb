import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectScreenshot } from '../data/projects';
import type { Lang } from '../i18n';

interface ImageLightboxProps {
  screenshots: ProjectScreenshot[];
  activeIndex: number | null;
  lang: Lang;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  screenshots,
  activeIndex,
  lang,
  onClose,
  onChangeIndex,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % screenshots.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + screenshots.length) % screenshots.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, screenshots.length, onChangeIndex]);

  if (activeIndex === null) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  const current = screenshots[activeIndex];

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[94vh] max-w-[94vw] w-full border border-white/25 bg-black p-0 text-white backdrop:bg-black/90"
    >
      <div className="flex flex-col">
        <div className="flex items-center justify-between border-b border-white/15 px-4 py-3 sm:px-6">
          <span className="font-mono text-xs text-white/65">
            {current.tabLabel[lang]} ({activeIndex + 1}/{screenshots.length})
          </span>
          <div className="flex items-center gap-2">
            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex - 1 + screenshots.length) % screenshots.length)}
                  aria-label="Previous image"
                  className="border border-white/20 p-1.5 text-white/80 hover:border-white hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % screenshots.length)}
                  aria-label="Next image"
                  className="border border-white/20 p-1.5 text-white/80 hover:border-white hover:text-white cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="border border-white/20 p-1.5 text-white/80 hover:border-white hover:bg-white hover:text-black cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex max-h-[76vh] items-center justify-center overflow-auto bg-[#060606] p-3 sm:p-5">
          <img
            src={current.src}
            alt={current.alt[lang]}
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />
        </div>

        <div className="border-t border-white/15 px-4 py-3 text-xs leading-relaxed text-white/65 sm:px-6 sm:text-sm">
          {current.caption[lang]}
        </div>
      </div>
    </dialog>
  );
};
