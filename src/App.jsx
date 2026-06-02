import { useEffect, useState } from "react"
import Header from "./components/Header"
import Notes from "./components/Notes"
import Modal from "./components/Modal"
import { useTranslation } from "react-i18next"

const App = () => {
  const { t } = useTranslation()
  
  const getLs = () => localStorage.notes ? JSON.parse(localStorage.notes) : []
  const setLs = () => localStorage.notes = JSON.stringify(notes)
  
  const [notes, setNotes] = useState(getLs)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [editNote, setEditNote] = useState(null)
  
  const openModalHandler = () => {
    setIsModalOpen(true)
  }
  
  const closeModalHandler = () => {
    setIsModalOpen(false)
    setIsEdit(false)
    setEditNote(null)
  }
  
  
  const addOrChangeNoteHandler = (note) => {
    if (editNote?.id) {
      const updatedNotes = notes.map(item => {
        if(item.id === note.id) return note
        return item
      })
      setNotes(updatedNotes)
    } else {
      setNotes([...notes, note])
    }
  }
  
  const editNoteHandler = (note) => {
    setEditNote(note)
    setIsModalOpen(true)
    setIsEdit(true)
  }
  
  
  useEffect(() => {
    setLs()
  }, [notes])
  
  
  const deleteNoteHandler = (id) => {
    setNotes(notes.filter(note => note.id !== id))
  }
  
  const [searchValue, setSearchValue] = useState('')
  
  const setSearchingHandler = (val) => {
    setSearchValue(val)
  }
  
  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchValue.toLowerCase())
  )
  
  
  return (
    <>
      <Header t={t} setSearching={setSearchingHandler}/>
      <Notes
        searchValue={searchValue} 
        notes={filteredNotes} 
        deleteNote={deleteNoteHandler} 
        editNote={editNoteHandler}
         t={t} 
      />
      { isModalOpen && <Modal  t={t}  editNote={editNote} isEdit={isEdit} closeModal={closeModalHandler} addOrChange={addOrChangeNoteHandler} />}
      { !isModalOpen && <button className="add" onClick={() => openModalHandler()}>
        <img src="/edit.svg" alt="" />
      </button>}
    </>
  )
}

export default App