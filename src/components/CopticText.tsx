import type { CSSProperties } from 'react';

interface CopticTextProps {
  text: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
}

export function CopticText({ text, size = 36, className = '', style }: CopticTextProps) {
  return (
    <span
      className={`coptic-text ${className}`.trim()}
      style={{
        fontSize: size,
        fontWeight: 400,
        textTransform: 'none',
        fontVariantCaps: 'normal',
        ...style,
      }}
    >
      {text}
    </span>
  );
}