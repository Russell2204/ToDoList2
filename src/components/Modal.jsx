import { useState } from "react"
import { v4 } from "uuid"

const Modal = ({ closeModal, addOrChange, isEdit, editNote, t }) => {
    const [title, setTitle] = useState(editNote?.title ?? "")
    const [content, setContent] = useState(editNote?.content ?? "")
    const addOrChangeNote = () => {
        const note = {
            id: editNote?.id ?? v4(),
            title: title,
            content: content,
            date: new Date().toLocaleDateString()
        }
        addOrChange(note)
        closeModal()
    }
    
    

    return (
        <div className="modal" onClick={() => closeModal()}>
            <div className="modal__block" onClick={(e) => e.stopPropagation()}>
                <h2 className="modal__block-title">{isEdit ? t('editNote') : t('addNote')}</h2>
                <div className="modal__block-inputs">
                    <label>
                        <input onChange={(e) => setTitle(e.target.value)} value={title} type="text" placeholder="Title" required />
                        <span>Title</span>
                    </label>
                    <label>
                        <input onChange={(e) => setContent(e.target.value)} value={content}  type="text" placeholder="Content" required />
                        <span>Content</span>
                    </label>
                </div>
                <div className="modal__block-btns">
                    <button className="red" onClick={closeModal}>{t('cancel')}</button>
                    <button disabled={!title || !content} className="purple" onClick={addOrChangeNote}>{isEdit ? t('editBtn') : t('addBtn')}</button>
                </div>
            </div>
        </div>
    )
}

export default Modal