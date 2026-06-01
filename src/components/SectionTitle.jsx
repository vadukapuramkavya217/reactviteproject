export default function SectionTitle({ eyebrow, title, copy, align = 'left', className = '' }) {
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`section-title ${centered ? 'mx-auto max-w-3xl' : ''}`}>{title}</h2>
      {copy && <p className={`section-copy ${centered ? 'mx-auto' : ''}`}>{copy}</p>}
    </div>
  );
}
