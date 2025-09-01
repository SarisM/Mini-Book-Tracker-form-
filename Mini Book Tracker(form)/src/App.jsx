import { useState } from "react"
import { useEffect } from "react"
import Form from "./components/Form"
import BookList from "./components/BookList"
function App() {

  const [books, setBooks] = useState([])

  const handleAddBook = (newBook) => {
    setBooks([...books, newBook])   // 👈 añadir el nuevo libro al array
    console.log("Lista de libros actualizada:", [...books, newBook])
  }

  const handleUpdateBook = (id, updatedBook) => {
    setBooks(books.map(book => 
      book.id === id ? { ...book, ...updatedBook } : book
    ))
  }

  const handleDeleteBook = (id) => {
    setBooks(books.filter(book => book.id !== id))
  }

  return (
    <div className="app">
      <h1>Mis libros</h1>
      <Form onAdd={handleAddBook}></Form>
      <BookList books={books} 
      onUpdate={handleUpdateBook}
      onDelete={handleDeleteBook}
      ></BookList>
    </div>
  )
}

export default App
