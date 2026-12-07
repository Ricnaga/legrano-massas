import clsx from 'clsx';
import { NavLink } from 'react-router-dom';

const links = [
  {
    name: 'Home',
    source: '/',
  },
  {
    name: 'Menu',
    source: '/menu',
  },
];

export function TopbarNav() {
  return (
    <nav aria-label="Navegação principal" className="flex items-center gap-1 sm:gap-2">
      {links.map(({ name, source }) => (
        <NavLink
          key={source}
          to={source}
          end={source === '/'}
          className={({ isActive }) =>
            clsx(
              'rounded-full px-3 py-1.5 font-display text-xl text-secondary transition-colors hover:bg-secondary/10 hover:text-secondary-dark sm:text-2xl',
              isActive && 'bg-secondary/15',
            )
          }
        >
          {name}
        </NavLink>
      ))}
    </nav>
  );
}
