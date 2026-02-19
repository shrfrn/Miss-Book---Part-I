const { useState, useEffect } = React

export function BookFilter({ onSetFilter, filterBy }) {
	const [filterByToEdit, setFilterByToEdit] = useState(filterBy)

	useEffect(() => {
		onSetFilter(filterByToEdit)
	}, [filterByToEdit])

	function handleChange(ev) {
		const field = ev.target.name
		const value = ev.target.type === 'number' ? +ev.target.value : ev.target.value

		setFilterByToEdit(prevFilter => ({ ...prevFilter, [field]: value }))
	}

	const { title, price } = filterByToEdit

	return (
		<section className="filter-container">
			<div className="filter-inside-container">
				<h2 className="filter-header">Filter books:</h2>
				<form className="books-filter">
					<div className="filter-section">
						<label htmlFor="byTitle">Title:</label>
						<input 
                            type="text" id="byTitle" 
                            name="title" value={title} 
                            className="input" placeholder="Search by title..." 
                            onChange={handleChange}/>
					</div>

					<div className="filter-section">
						<label htmlFor="byAuthor">Price:</label>
						<input 
                            type="number" id="price" 
                            name="price" value={price || ''} 
                            className="input" placeholder="Search by price" 
                            onChange={handleChange}/>
					</div>
				</form>
			</div>
		</section>
	)
}
