interface RevealRibbonProps {
  mode: 'unfurl' | 'sweep';
}

export function RevealRibbon({ mode }: RevealRibbonProps) {
  return (
    <div className={`party-ribbon party-ribbon-${mode}`} aria-hidden="true">
      <div className="ribbon-color-blocks"><span /><span /><span /><span /><span /></div>
      <span className="party-ribbon-copy">sebentar lagi</span>
    </div>
  );
}
