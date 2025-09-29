import { NavLink  } from 'react-router-dom'

import SearchBar from '@/components/SearchBar/SearchBar.jsx'

import { cn } from '@/utils/utils.js'

import styles from '@/components/Header/Header.module.scss'

const links = [
  { to: '/', label: 'Home' },
  { to: '/top-250', label: 'Top-250' },
  { to: '/watchlist', label: 'Watchlist' },
]

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={cn(styles.headerInner, 'container')}>
        <h1 className={styles.title}>
          <NavLink className={styles.titleLink} to="/">The Movie Tracker</NavLink>
        </h1>

        <SearchBar />

        <nav className={styles.nav}>
          <ul className={styles.navList}>
            {links.map(({ to, label }) => (
              <li key={to} className={styles.navItem}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    cn(styles.navLink, isActive && styles.active)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header