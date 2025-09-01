import { useState } from "react"

const Book = ({ book, onDelete, onUpdate }) => {
//creamos un estado para guardar el book que estemos editando
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(book.title)
  const [year, setYear] = useState(book.year)
  const [author, setAuthor] = useState(book.author)

  const handleSave = () => {
    if (title.trim() === '' || author.trim() === '' || year === '') {
        alert("Complete todos los campos")
        return
      }

    onUpdate(book.id, { title, author, year })
    setIsEditing(false)
  }

  const handleCancel = () => {
    // restaurar valores originales
    setTitle(book.title)
    setAuthor(book.author)
    setYear(book.year)
    setIsEditing(false)
  }



  return (
    <div>
     {/* si isEditing es true, mostramos los inputs de edición, si no, mostramos los datos del libro*/}
      {isEditing ? (
        <div>
            <input 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <input 
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
            />
            <input 
                type="number"
                min="1"
                value={year}
                onChange={(e) => setYear(e.target.value)}
            />
            <button onClick={handleSave}>Save</button>
            <button onClick={handleCancel}>Cancel</button>
        </div>
        
      )
      //si no, mostramos los datos del libro
       : (
        <>
          <h3>{book.title}</h3>
          <p>{book.year}</p>
          <p>{book.author}</p>
        </>
      )}
    {/*Si isRead es true lo marc como leido */}
    <button onClick={() => onUpdate(book.id, { ...book, isRead: !book.isRead })}>
      {book.isRead ? "Leído ✅" : "No leído ❌"}
    </button>

      <button onClick={() => setIsEditing(!isEditing)}>
        {isEditing ? "Cancelar" : "Editar"}
      </button>
      <button onClick={() => onDelete(book.id)}>Eliminar</button>
    </div>
  )
}

export default Book
//el padre (App) va a tener una función removeBook(id), y el hijo la recibe como prop
//onDelete se pasa desde arriba, y el hijo solo dispara el evento.