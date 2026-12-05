// Languages I speak, shown on the About page in this order.
// `native` is the language's own name; `nativeLang` is its language tag
// (so screen readers and fonts treat it correctly). English needs none.
// `level` must be one of the keys in `levels`.

// The level scale: how many of the meter's 3 segments are filled
export const levels = {
  Fluent: 3,
  Conversational: 2,
  Understand: 1,
};

export const languages = [
  { name: "Mandarin", native: "华语", nativeLang: "zh-Hans", level: "Fluent" },
  { name: "English", native: "English", level: "Fluent" },
  { name: "Malay", native: "Bahasa Melayu", nativeLang: "ms", level: "Fluent" },
  {
    name: "Japanese",
    native: "日本語",
    nativeLang: "ja",
    level: "Conversational",
    note: "Comfortable with everyday conversation; taking JLPT N4 classes",
  },
  {
    name: "Chinese dialects",
    native: "客家话 · 广东话 · 福建话 · 潮州话",
    nativeLang: "zh-Hans",
    level: "Understand",
    dialects: ["Hakka", "Cantonese", "Hokkien", "Teochew"],
    note: "I understand most conversations but don’t speak them confidently",
  },
];
