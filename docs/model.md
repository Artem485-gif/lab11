# Словник полів моделі «Фільми та серіали»

| Поле | Тип даних | Призначення та обмеження |
|---|---|---|
| code | String | Унікальний код; формат MOV-001 |
| title | String | Назва; обов'язкове поле, 2–100 символів |
| type | String | Тип матеріалу: film або series |
| imageUrl | String | Шлях до постера |
| imageAlt | String | Альтернативний текст зображення |
| category | String | Жанр |
| duration | Number або null | Тривалість фільму в хвилинах; для серіалу null |
| releaseYear | Number | Рік виходу; від 1900 до 2026 |
| addedAt | String | Дата додавання у форматі YYYY-MM-DD |
| description | String | Опис; до 1000 символів |
| inStock | Boolean | Наявність позиції: true або false |
| seasons | Array | Масив сезонів; для фільму порожній масив |

## Структура масиву seasons

| Поле | Тип | Призначення |
|---|---|---|
| season | Number | Номер сезону |
| year | Number | Рік виходу сезону |
| episodes | Number | Кількість серій у сезоні |

## Приклад об'єкта

    {
        code: "MOV-001",
        title: "Приклад фільму",
        type: "film",
        imageUrl: "images/1.jpg",
        imageAlt: "Постер фільму",
        category: "Фантастика",
        duration: 120,
        releaseYear: 2024,
        addedAt: "2026-11-01",
        description: "Опис фільму.",
        inStock: true,
        seasons: []
    }
