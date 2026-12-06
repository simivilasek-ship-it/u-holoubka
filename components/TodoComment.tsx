/** Vlozi viditelny HTML komentar <!-- TODO: ... --> do vysledneho HTML. */
export function TodoComment({ text }: { text: string }) {
  const safe = text.replace(/--/g, "-");
  return (
    <span
      hidden
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: `<!-- TODO: ${safe} -->` }}
    />
  );
}
