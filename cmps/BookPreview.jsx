export function BookPreview({ book }) {
    const { amount, currencyCode } = book.listPrice
    const formattedPrice = 
        amount.toLocaleString('en-US', { style: 'currency', currency: currencyCode })

    return <article>
        <div className="book-card-select-book" >
            <div className="book-card-title">{book.title}</div>
            <img src={book.thumbnail} className="book-card-thumbnail" />
        </div>

        <div className="book-card-details">
            <div className="book-card-detail">
                <span className="book-card-details-title">Author:</span>
                <span className="book-card-details-info">{book.authors}</span>
            </div>

            <div className="book-card-detail">
                <span className="book-card-details-title">Price:</span>
                <span className="book-card-details-info">{formattedPrice}</span>
            </div>
        </div>
    </article>

}