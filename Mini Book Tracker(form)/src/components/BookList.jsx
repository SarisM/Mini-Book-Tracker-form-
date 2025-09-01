import Book from "./Book"

const BookList = ({ books, onDelete, onUpdate }) => {
  return (
    <div>
      <h2>Lista de libros</h2>
      {books.length === 0 ? (
        <p>No hay libros todavía</p>
      ) : (
        books.map((book) => (
          <Book 
            key={book.id}     // 👈 React necesita esta key
            book={book}       // 👈 le pasamos el objeto como prop
            onDelete={onDelete} // opcional, si quieres botón eliminar
            onUpdate={onUpdate}

          />
        ))
      )}
    </div>
  )
}

export default BookList
