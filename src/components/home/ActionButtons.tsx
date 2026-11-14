"use client";

import { memo } from "react";
import AnimatedSlidingButton from "@/components/ui/AnimatedSlidingButton";
import { APPLICATIONS_OPEN, TICKETS_OPEN } from "@/lib/constants";

interface ActionButtonsProps {
  applyLabel: string;
  ticketsLabel: string;
}

const ActionButtons = memo(function ActionButtons({
  applyLabel,
  ticketsLabel,
}: ActionButtonsProps) {
  // ⚠️ لا نُبقي زراً يشير إلى مسار مغلق. البوابة واحدة في `constants`، وهذا
  // أثرها هنا. ولو أُغلق الاثنان لا نُرسم حاوية فارغة تُربك التوسيط.
  if (!APPLICATIONS_OPEN && !TICKETS_OPEN) return null;

  return (
    <div className="flex flex-row flex-nowrap items-center justify-center gap-2 sm:gap-4 w-full max-w-xs sm:max-w-sm mx-auto">
      {APPLICATIONS_OPEN && (
        <AnimatedSlidingButton href="/apply" variant="primary" className="flex-1">
          {applyLabel}
        </AnimatedSlidingButton>
      )}

      {TICKETS_OPEN && (
        <AnimatedSlidingButton
          href="/tickets"
          variant="primary"
          className="bg-[var(--color-tedx-black)] text-white border-[var(--color-tedx-black)] hover:bg-[var(--color-tedx-black)]/90 flex-1"
        >
          {ticketsLabel}
        </AnimatedSlidingButton>
      )}
    </div>
  );
});

export default ActionButtons;
