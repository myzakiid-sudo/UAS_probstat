import katex from "katex";

interface MathFormulaProps {
  tex: string;
  block?: boolean;
  className?: string;
}

export function MathFormula({ tex, block = false, className = "" }: MathFormulaProps) {
  const html = katex.renderToString(tex, {
    displayMode: block,
    throwOnError: false,
    strict: false,
    output: "htmlAndMathml",
  });

  if (block) {
    return (
      <div
        className={`max-w-full min-w-0 overflow-x-auto py-1 text-[var(--text)] ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
