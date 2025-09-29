import styles from '@/components/SearchBar/SearchBar.module.scss'
import SearchIcon from '@/icons/SearchIcon/SearchIcon'

const SearchBar = () => {
  return (
    <div className={styles.searchBarWrapper}>
      <label className="visually-hidden" htmlFor="search"></label>
      <input
        className={styles.searchBar}
        type="text"
        id="search"
        placeholder="Search for movies…"
      />
      <button className={styles.searchButton} type="button">
        <SearchIcon />
      </button>
    </div>
  )
}

export default SearchBar