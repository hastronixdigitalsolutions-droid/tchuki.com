import React from 'react';

interface PageBackdropProps {
  imageUrl: string;
  alt?: string;
  lighting?: 'emerald' | 'blue' | 'warm' | 'cyan' | 'hybrid';
  opacityClass?: string;
  scrimStrength?: 'standard' | 'soft';
}

export const PageBackdrop: React.FC<PageBackdropProps> = ({
  lighting = 'hybrid',
}) => {
  return (
    <div
      aria-hidden="true"
      data-lighting={lighting}
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[28rem] bg-[linear-gradient(180deg,#F5F7F5_0%,#FFFFFF_100%)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_10%,rgba(29,104,69,0.07),transparent_52%)]" />
    </div>
  );
};

