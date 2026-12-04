// Kana, kanji and full-width punctuation
const JAPANESE = /([　-ヿ㐀-䶿一-鿿＀-￯]+)/u;

/**
 * Renders a string from a data file, wrapping each run of Japanese in
 * <span lang="ja"> so screen readers switch to Japanese pronunciation for it.
 *   <MixedText>{profile.tagline}</MixedText>  →  <span lang="ja">改善</span> (Kaizen) is…
 *
 * @param {{ children: string }} props
 */
export default function MixedText({ children }) {
  if (typeof children !== "string") return children;
  return children.split(JAPANESE).map((part, i) =>
    // split() with a capture group puts the Japanese runs at the odd indexes
    i % 2 === 1 ? (
      <span key={i} lang="ja">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
