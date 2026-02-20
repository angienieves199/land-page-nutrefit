import { ReactNode } from 'react';

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  bg?: 'cream' | 'white' | 'orange';
}

/**
 * Contenedor de sección con padding y fondo opcional
 */
export function Section({ id, children, className = '', bg = 'cream' }: SectionProps) {
  const bgClasses = {
    cream: 'bg-nutrefit-cream',
    white: 'bg-white',
    orange: 'bg-gradient-to-br from-nutrefit-orange to-nutrefit-orange-dark',
  };

  return (
    <section
      id={id}
      className={`py-16 md:py-24 px-4 md:px-6 ${bgClasses[bg]} ${className}`}
    >
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}
