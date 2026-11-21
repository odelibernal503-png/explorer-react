import type { JSX, ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface HeaderProps {
  children: ReactNode;
}

export function Header({ children }: HeaderProps): JSX.Element {
  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="border-b border-neutral-200 bg-white px-6 py-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link to="/" className="hover:opacity-85 transition">
          {children}
        </Link>
        <nav className="flex flex-wrap gap-4 sm:gap-6 text-sm font-medium text-neutral-600 dark:text-neutral-300">
          <Link to="/" className="hover:text-orange-500 transition">
            Inicio
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection('paises-recomendados')}
            className="hover:text-orange-500 transition cursor-pointer"
          >
            Explorar países
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('acerca-de')}
            className="hover:text-orange-500 transition cursor-pointer"
          >
            Acerca de
          </button>
        </nav>
      </div>
    </header>
  );
}