import i18next from "i18next";
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";



i18next
    .use(initReactI18next)
    .use(I18nextBrowserLanguageDetector)
    .init({
        resources: {
            ru: {
                translation: {
                    notes: "Заметки",
                    allNotes: "Все заметки",
                    grid: 'Сетка',
                    list: "Список",
                    edit: 'РЕДАКТИРОВАТЬ',
                    del: "УДАЛИТЬ",
                    addNote: "Добавить заметку",
                    cancel: 'Отмена',
                    addBtn: "Добавить",
                    editNote: "Изменить заметку",
                    editBtn: "изменить",
                    search: 'Поиск...',
                    noNotes: "Нет заметок",
                    notFound: 'Не найдено...'
                }
            },
            uz: {
                translation: {
                    notes: "Eslatmalar",
                    allNotes: "Barcha eslatmalar",
                    grid: "to'r",
                    list: "Ro'yxat",
                    edit: "O'ZGARTIRISH",
                    del: "O'CHIRISH",
                    addNote: "Eslatma qo’shish",
                    cancel: 'Bekor qilish',
                    addBtn: "Qo’shish",
                    editNote: "Elsatmani tahrirlash",
                    editBtn: "o'zgartirish",
                    search: 'Qidirish...',
                    noNotes: "Eslatmalar mavjud emas",
                    notFound: "Topilmadi..."
                }
            }
        }
    })