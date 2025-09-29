import { Routes, Route } from 'react-router-dom'

import Header from '@/components/Header/Header'
import HomePage from '@/pages/HomePage/HomePage'
import WatchlistPage from '@/pages/WatchlistPage/WatchlistPage'
import TopMoviesPage from '@/pages/TopMoviesPage/TopMoviesPage'

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
        <Route path="/top-250" element={<TopMoviesPage />} />
      </Routes>
    </>
  )
}

export default App