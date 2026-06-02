import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import i18next from "i18next"

const Header = ({  setSearching, t  }) => {
    const [show, setShow] = useState(false)
    const [text, setText] = useState('')
    useEffect(() => {
      setSearching(text)
    }, [text])
    
    const [lang, setLang] = useState(false)
    const changeLang = () => {
        setLang(!lang)
        if(!lang) i18next.changeLanguage('uz')
        else i18next.changeLanguage('ru') 
    }

    return (
        <header className="header">
            <AnimatePresence initial={false}>
                {!show ? (
                    <motion.nav
                        key="default"
                        className="header__nav"
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                        <button onClick={changeLang} className="header__nav-lang">{!lang ? "RU" : "UZ"}</button>
                        <h1 className="header__nav-title">{t('notes')}</h1>
                        <button onClick={() => setShow(true)} className="header__nav-search">
                            <img src="/search.svg" alt="" />
                        </button>
                    </motion.nav>
                ) : (
                    <motion.nav
                        key="search"
                        className="header__nav"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 16 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                        <button onClick={() => {setShow(false); setText('')}} className="header__nav-lang">
                            <img src="/back.svg" alt="" />
                        </button>
                        <input
                            type="text"
                            className="header__nav-input"
                            placeholder={t('search')}
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                        />
                        <button className="header__nav-search" onClick={() => setText('')}>
                            <img src="/clear.svg" alt="" />
                        </button>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    )
}

export default Header