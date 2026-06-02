const NotesItem = ({ note, view, deleteNote, editNote, t }) => {
    return (
        <div className='notes__list-item'>
            <div className={`notes__list-item-top ${view && 'active'}`}>
                <h2>{note.title}</h2>
                <p>{note.date}</p>
            </div>
            <p className="notes__list-item-text">{note.content}</p>
            <div className="notes__list-item-btns">
                <button className="purple" onClick={() => editNote(note)}>
                    <img src="/edit.svg" alt="" />
                    <span>{t('edit')}</span>
                </button>
                <button className="red" onClick={() => deleteNote(note.id)}>
                    <img src="/del.svg" alt="" />
                    <span>{t('del')}</span>
                </button>
            </div>
        </div>
    )
}
export default NotesItem