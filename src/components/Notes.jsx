import { useState } from "react"
import NotesItem from "./NotesItem"

const Notes = ({ notes, deleteNote, editNote, searchValue, t }) => {
  const [view, setView] = useState(false)

  return (
    <div className="container notes">
      <div className="notes__top">
        {
         !searchValue ? (<h2 className="notes__top-title">{notes.length ? t("allNotes") : t('noNotes')}</h2>)
          :
        (<h2 className="notes__top-title">{notes.length ? t('search') : t('notFound')}</h2>)
        }
        <button onClick={() => setView(!view)} className="notes__top-view">
          <img src={!view ? "/list.svg" : "/grid.svg"} alt="" />
          <span>{!view ? t('list') : t('grid')}</span>
        </button>
      </div>
      <div className={`notes__list ${view && 'active'}`}>
        {notes.map((note, idx) => (
          <NotesItem
            t={t}
            key={idx}
            note={note}
            view={view}
            deleteNote={deleteNote}
            editNote={editNote}
          />
        ))}
      </div>
    </div>
  )
}

export default Notes