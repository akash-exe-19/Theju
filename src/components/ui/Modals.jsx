import { X, Sparkles } from "lucide-react";

export function MemoryModal({ memory, onClose }) {
  if (!memory) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-md transition-opacity"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-white/20 bg-[#120f24]/85 p-5 text-amber-50 shadow-2xl backdrop-blur-xl sm:p-6"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close memory"
          className="absolute right-4 top-4 rounded-full border border-white/15 bg-white/5 p-2 text-amber-100/70 transition hover:bg-white/15 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {memory.image ? (
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <img
              src={memory.image}
              alt={memory.title}
              className="h-72 w-full object-cover"
            />
          </div>
        ) : (
          <div
            className="flex h-56 w-full items-center justify-center rounded-2xl border border-white/10"
            style={{
              background: `linear-gradient(135deg, ${
                memory.gradient?.[0] || "#1e1b4b"
              }, ${memory.gradient?.[1] || "#be185d"})`,
            }}
          >
            <Sparkles className="h-8 w-8 text-amber-200/80" />
          </div>
        )}
      </div>
    </div>
  );
}

export function LanternModal({ note, onClose }) {
  if (!note) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-3xl border border-amber-200/25 bg-[#161129]/85 p-6 text-amber-50 shadow-2xl backdrop-blur-xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close letter"
          className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/5 p-2 text-amber-100/70 transition hover:bg-white/15 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs tracking-[0.25em] uppercase text-amber-300/85">
          {note.prompt}
        </p>
        <h3 className="font-serif-editorial mt-2 text-3xl italic font-light text-white">
          {note.title}
        </h3>

        <div className="my-5 h-px w-16 bg-amber-300/40" />

        <p className="text-base leading-relaxed text-amber-50/90">
          {note.message}
        </p>

        <p className="font-handwritten mt-6 text-2xl text-amber-200">
          — {note.signature}
        </p>
      </div>
    </div>
  );
}
