import { useState } from "react"

const Form = ({ onAdd }) => {
  const [title, setTitle] = useState("")
  const [year, setYear] = useState("")
  const [author, setAuthor] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    const newBook = {
      id: {title},        // algo único
      title,
      year,
      author,
      isRead: false
    }
    onAdd(newBook)   // 👈 aquí se lo mandas al padre (App)
    
    // limpiar los inputs
    setTitle("")
    setYear("")
    setAuthor("")
  }

  return (
    <div>
      <h2>Añadir nuevo libro</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input 
          type="number" 
          min="1" 
          placeholder="Año de publicación"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        <input 
          type="text" 
          placeholder="Autor"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <button type="submit">Añadir libro</button>
      </form>
    </div>
  )
}


export default Form