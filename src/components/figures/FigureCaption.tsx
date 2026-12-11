/** Texto que cambia con la figura. Altura mínima fija para que la página no salte. */
const FigureCaption = ({ title, children }: { title: string; children: string }) => (
  <p aria-live="polite" className="min-h-[4.5rem] text-[0.9375rem] leading-normal text-muted-foreground">
    <strong className="font-semibold text-foreground">{title}.</strong> {children}
  </p>
);

export default FigureCaption;
