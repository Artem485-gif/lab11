# Словник полів моделі фільму та серіалу

| Поле (name) | Тип даних | HTML-елемент | Вбудовані обмеження HTML | Власні правила JavaScript |
|---|---|---|---|---|
| code | String | input text | required, pattern="MOV-[0-9]{3}" | Код повинен відповідати формату MOV-001 та бути унікальним |
| title | String | input text | required, minlength="2", maxlength="100" | Після trim() довжина від 2 до 100 символів; назва повинна бути унікальною |
| type | String | select | required | Допустимі значення: film або series |
| imageUrl | String | input url | required, type="url" | Перевірка коректності URL |
| imageAlt | String | input text | maxlength="150" | Нормалізація пробілів; альтернативний опис зображення |
| category | String | select | required | Обов'язково вибрати жанр із доступного списку |
| duration | Number | input number | min="1", max="600", step="1" | Для фільму — ціле число від 1 до 600; для серіалу поле не використовується |
| releaseYear | Number | input number | min="1888", step="1" | Ціле число від 1888 до наступного календарного року |
| addedAt | Date | input date | required, min, max | Перевірка коректності дати та допустимого діапазону |
| description | String | textarea | required, minlength="10", maxlength="1000" | Після trim() — від 10 до 1000 символів |
| inStock | Boolean | input checkbox | без обов'язкового вибору | Значення true або false |
| watched | Boolean | input checkbox | без обов'язкового вибору | Значення true або false |
| seasons | Array | input number / керований список | для серіалу — щонайменше 1 сезон | Для серіалу масив сезонів не порожній; для фільму — порожній масив |

## Залежні правила моделі

1. Якщо type = "film", duration є обов'язковою і повинна бути цілим числом від 1 до 600, а seasons повинно бути порожнім масивом.
2. Якщо type = "series", необхідно додати щонайменше один сезон, а duration не використовується.
3. Значення code і title повинні бути унікальними серед наявних позицій.
4. Рік releaseYear повинен бути в межах від 1888 до поточного року плюс один.
5. Текстові значення перед перевіркою та збереженням нормалізуються за допомогою trim().
6. Числові значення перетворюються на Number, дати залишаються у форматі YYYY-MM-DD, логічні значення — Boolean.
