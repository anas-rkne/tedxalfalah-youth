"use client";

import { useCallback, useEffect, useRef, memo } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useLocale } from "next-intl";
import { InstagramIcon, LinkedinIcon, XIcon as XSocialIcon } from "@/components/ui/SocialIcons";
import { Speaker } from "@/lib/types";

interface SpeakerModalProps {
  speaker: Speaker | null;
  onClose: () => void;
  bioFallback?: string;
}

const SpeakerModal = memo(function SpeakerModal({ speaker, onClose, bioFallback }: SpeakerModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const locale = useLocale();
  const isArabic = locale === "ar";

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (speaker) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleKeyDown);
      requestAnimationFrame(() => {
        const focusable = modalRef.current?.querySelector<HTMLElement>(
          'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        focusable?.focus();
      });
    }
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [speaker, handleKeyDown]);

  return (
    <AnimatePresence>
      {speaker && (
        <motion.div
          className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
          onClick={onClose}
          initial={shouldReduceMotion ? {} : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? {} : { opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="speaker-modal-title"
        >
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            className="bg-card cursor-default rounded-lg max-w-4xl w-full max-h-[85vh] overflow-hidden relative outline-none flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
            initial={shouldReduceMotion ? {} : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={shouldReduceMotion ? {} : { scale: 0, opacity: 0 }}
            transition={shouldReduceMotion ? {} : { type: "spring", stiffness: 260, damping: 25 }}
            // ✅ تثبيت ترتيب الصورة على اليسار دائماً
            dir="ltr"
          >
            <motion.button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 end-4 z-10 bg-card rounded-full p-2 shadow-sm hover:shadow-md cursor-pointer"
              whileHover={shouldReduceMotion ? {} : { rotate: 360 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.8 }}
              transition={{ duration: 0.5 }}
            >
              <X size={20} className="text-muted-foreground" />
            </motion.button>

            {/* الصورة – ثابتة على اليسار بفضل dir="ltr" */}
            <div className="relative w-full md:w-2/5 h-64 md:h-auto shrink-0 bg-muted">
              {speaker.imageUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element -- srcset جاهز من Sanity */
                <img
                  src={speaker.imageUrl}
                  srcSet={speaker.imageSrcSet ?? undefined}
                  sizes="(max-width: 768px) 100vw, 40vw"
                  alt={speaker.name}
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-muted-foreground">
                  {speaker.name?.charAt(0) || ""}
                </div>
              )}
            </div>

            {/* المحتوى النصي – يتكيف مع الاتجاه اللغوي */}
            <div className="flex-1 p-6 md:p-8 overflow-y-auto" dir="auto">
              <h2
                id="speaker-modal-title"
                className={`text-2xl font-bold text-foreground ${isArabic ? "font-arabic" : "font-sans"}`}
              >
                {speaker.name}
              </h2>
              <p className={`text-tedx-red font-medium mb-1 ${isArabic ? "font-arabic" : "font-sans"}`}>
                {speaker.shortDescriptor}
              </p>
              <p className={`text-lg font-semibold text-foreground mb-1 ${isArabic ? "font-arabic" : "font-sans"}`}>
                {speaker.talkTitle}
              </p>
              <p className={`text-sm text-muted-foreground italic mb-4 ${isArabic ? "font-arabic" : "font-sans"}`}>
                {speaker.themeConnection}
              </p>
              <p className={`text-muted-foreground leading-relaxed mb-6 ${isArabic ? "font-arabic" : "font-sans"}`}>
                {speaker.bio?.includes("[PLACEHOLDER") ? bioFallback : speaker.bio}
              </p>

              <div className="flex gap-4 text-muted-foreground">
                {speaker.socialLinks.instagram && (
                  <a
                    href={speaker.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="hover:text-tedx-red transition-colors cursor-pointer"
                  >
                    <InstagramIcon size={20} />
                  </a>
                )}
                {speaker.socialLinks.linkedin && (
                  <a
                    href={speaker.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="hover:text-tedx-red transition-colors cursor-pointer"
                  >
                    <LinkedinIcon size={20} />
                  </a>
                )}
                {speaker.socialLinks.x && (
                  <a
                    href={speaker.socialLinks.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X"
                    className="hover:text-tedx-red transition-colors cursor-pointer"
                  >
                    <XSocialIcon size={20} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

export default SpeakerModal;