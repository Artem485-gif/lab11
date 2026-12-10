# Словник полів моделі «Фільми та серіали»

## Основна модель

| Поле | Тип даних | Тип TypeScript | Призначення та обмеження |
|---|---|---|---|
| code | String | string | Унікальний код матеріалу у форматі MOV-001 |
| title | String | string | Назва; обов'язкове поле, від 2 до 100 символів |
| type | String | "film" або "series" | Тип матеріалу; визначає структуру об'єкта |
| imageUrl | String | string | Шлях до постера |
| imageAlt | String | string | Альтернативний опис зображення; до 150 символів |
| category | String | Category | Категорія матеріалу з визначеного переліку |
| duration | Number або null | number або null | Тривалість фільму від 1 до 600 хвилин; для серіалу null |
| releaseYear | Number | number | Рік виходу; від 1888 до поточного року + 1 |
| addedAt | String | string | Дата додавання у форматі YYYY-MM-DD |
| description | String | string | Обов'язковий опис; від 10 до 1000 символів |
| inStock | Boolean | boolean | Наявність позиції: true або false |
| watched | Boolean | boolean | Ознака перегляду: true або false |
| seasons | Array | Season[] або [] | Масив сезонів серіалу; для фільму порожній масив [] |

## Перелік категорій

У TypeScript категорії представлені об'єднанням рядкових літералів Category:

- "Фантастика"
- "Трилер"
- "Драма"
- "Бойовик"
- "Комедія"
- "Фентезі"

## Інтерфейс BaseMediaItem

Базовий інтерфейс BaseMediaItem містить спільні властивості фільмів і серіалів: code, title, imageUrl, imageAlt, category, releaseYear, addedAt, description, inStock та watched.

## Розрізнюване об'єднання MediaItem

Тип MediaItem об'єднує два інтерфейси:

- Film — type має значення "film", duration має тип number, seasons має тип [].
- Series — type має значення "series", duration має тип null, seasons має тип Season[].

Поле type використовується як дискримінатор для визначення конкретного типу матеріалу.

## Структура масиву seasons

| Поле | Тип даних | Тип TypeScript | Призначення |
|---|---|---|---|
| season | Number | number | Номер сезону |
| year | Number | number | Рік виходу сезону |
| episodes | Number | number | Кількість серій у сезоні |

Для опису одного елемента масиву використовується інтерфейс Season.

## Похідний тип NewMediaItem

NewMediaItem створений за допомогою утилітарного типу Omit. Він об'єднує Film і Series без поля code, оскільки код нового матеріалу генерується окремо.

## Контекст валідації

Інтерфейс ValidationContext визначає додаткові параметри для перевірки значень:

| Поле | Тип TypeScript | Призначення |
|---|---|---|
| currentYear | number (необов'язкове) | Поточний рік для перевірки року виходу |
| existingValues | readonly unknown[] (необов'язкове) | Наявні значення для перевірки унікальності |
| currentValue | unknown (необов'язкове) | Поточне значення під час редагування |
| minDate | string (необов'язкове) | Мінімально допустима дата |
| maxDate | string (необов'язкове) | Максимально допустима дата |

## Приклад об'єкта Film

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
        description: "Приклад опису фільму для демонстрації моделі.",
        inStock: true,
        watched: false,
        seasons: []
    }
