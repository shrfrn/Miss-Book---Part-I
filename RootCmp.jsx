const { useState } = React

import { AppHeader } from './cmps/AppHeader.jsx'
import { AboutUs } from './pages/About.jsx'
import { HomePage } from './pages/Home.jsx'
import { BookIndex } from './pages/BookIndex.jsx'

export function App() {
	const [page, setPage] = useState('book')

	return (
		<section className="app">
			<header>
				<AppHeader onSetPage={setPage} />
			</header>
			<main>
				{page === 'home' && <HomePage />}
				{page === 'about' && <AboutUs />}
				{page === 'book' && <BookIndex />}
			</main>
		</section>
	)
}
