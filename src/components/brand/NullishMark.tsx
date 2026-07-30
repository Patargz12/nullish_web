/**
 * The `{N}` brand mark. Served from public/ so the same file backs both this
 * component and the favicon link in __root.tsx.
 *
 * The source PNG is square with a soft glow baked into the transparent margin,
 * hence object-contain on a square box — cropping or forcing a non-square ratio
 * clips the glow and makes the mark sit off-centre.
 */
export function NullishMark({
  className = 'h-12 w-12',
}: {
  className?: string
}) {
  return (
    <img
      src="/images/nullish_logo_only.png"
      alt=""
      width={1024}
      height={1024}
      className={`${className} object-contain`}
    />
  )
}
