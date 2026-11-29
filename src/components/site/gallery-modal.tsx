import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { gallery } from "./data";

export default function GalleryModal({
  active,
  onClose,
}: {
  active: number | null;
  onClose: () => void;
}) {
  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {active !== null ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-background/88 p-6 backdrop-blur-lg"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={gallery[active]?.title}
        >
          <button
            type="button"
            onPointerDown={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onClose();
            }}
            onClick={(event) => {
              event.stopPropagation();
              onClose();
            }}
            aria-label="Close preview"
            className="absolute top-6 right-6 z-10 grid h-11 w-11 place-items-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur"
          >
            <X className="h-4 w-4" />
          </button>

          <motion.figure
            initial={{ scale: 0.94, opacity: 0, filter: "blur(8px)" }}
            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{
              duration: 0.7,
              ease: [0.19, 1, 0.22, 1],
            }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[82vh] w-[min(94vw,1100px)] overflow-hidden rounded-sm border border-border"
          >
            <img
              src={gallery[active]!.src}
              alt={gallery[active]!.title}
              width={gallery[active]!.width}
              height={gallery[active]!.height}
              loading="eager"
              decoding="async"
              className="max-h-[70vh] w-full object-cover"
            />

            <figcaption className="glass px-5 py-4">
              <span className="font-display text-sm">{gallery[active]!.title}</span>
            </figcaption>
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
