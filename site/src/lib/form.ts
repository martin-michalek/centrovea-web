// Shared look of form controls on the questionnaire pages.
export const field =
  "w-full min-h-12 rounded-2xl border border-[#8a93a0] bg-page px-4 py-3 text-[16px] text-ink outline-none transition focus:border-sky focus:ring-4 focus:ring-sky/20 aria-invalid:border-2 aria-invalid:border-error";
export const label = "mb-1.5 block text-[15px] font-semibold text-ink";
// type="email" alone accepts "a@b"; require a dot and a 2+ letter TLD after the @.
export const emailPattern =
  "[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}";
