import type { MediaItem } from "./types.js";

export const movies: MediaItem[] = [
    {
        code: "MOV-001",
        title: "Аватар 2: Шлях води",
        type: "film",
        imageUrl: "images/1.jpg",
        imageAlt: "Постер фільму Аватар 2: Шлях води",
        category: "Фантастика",
        duration: 192,
        releaseYear: 2022,
        addedAt: "2026-11-01",
        description: "Продовження видовищної науково-фантастичної епопеї Джеймса Кемерона. Землянин Джейк Саллі шукає своє місце серед інопланетного народу На'ві, який постраждав від людей. Йому належить захищати свій новий дім та сім'ю від ворожого вторгнення, адже до прекрасної планети Пандора знову наближається загроза Землі...",
        inStock: true,
        watched: true,
        seasons: []
    },
    {
        code: "MOV-002",
        title: "Мис страху",
        type: "series",
        imageUrl: "images/2.jpg",
        imageAlt: "Постер серіалу Мис страху",
        category: "Трилер",
        duration: null,
        releaseYear: 2026,
        addedAt: "2026-11-02",
        description: "Щасливе подружжя стикається зі зростаючою загрозою, коли Макс Кейді, сумнозвісний злочинець з їхнього минулого, виходить із в'язниці. Рухомий жагою помсти, він починає методично руйнувати їхнє життя. Серіал досліджує теми помсти, виживання та крихкості людських стосунків.",
        inStock: true,
        watched: false,
        seasons: [
            { season: 1, year: 2026, episodes: 10 }
        ]
    },
    {
        code: "MOV-003",
        title: "Таємниця бункера",
        type: "series",
        imageUrl: "images/3.jpg",
        imageAlt: "Постер серіалу Таємниця бункера",
        category: "Драма",
        duration: null,
        releaseYear: 2022,
        addedAt: "2026-11-03",
        description: "Історія людей, які намагаються розкрити таємниці ізольованого підземного комплексу.",
        inStock: true,
        watched: true,
        seasons: [
            { season: 1, year: 2022, episodes: 8 }
        ]
    },
    {
        code: "MOV-004",
        title: "Матриця",
        type: "film",
        imageUrl: "images/4.jpg",
        imageAlt: "Постер фільму Матриця",
        category: "Фантастика",
        duration: 136,
        releaseYear: 1999,
        addedAt: "2026-11-04",
        description: "Фантастичний фільм «Матриця» є першою частиною трилогії. Томас Андерсон живе у звичному для нього світі, де вдень він співробітник великої фірми, а вночі відомий хакер Нео. Головний герой дізнається, що весь звичний світ є матрицею, і саме йому судилося зіграти вирішальну роль у прихованій боротьбі між машинами і людьми.",
        inStock: true,
        watched: true,
        seasons: []
    },
    {
        code: "MOV-005",
        title: "Гладіатор",
        type: "film",
        imageUrl: "images/5.jpg",
        imageAlt: "Постер фільму Гладіатор",
        category: "Бойовик",
        duration: 155,
        releaseYear: 2000,
        addedAt: "2026-11-05",
        description: "Історія римського полководця Максимуса, який після зради опиняється на арені гладіаторів і бореться за справедливість та власну свободу.",
        inStock: true,
        watched: false,
        seasons: []
    },
    {
        code: "MOV-006",
        title: "Білі не вміють стрибати",
        type: "film",
        imageUrl: "images/6.jpg",
        imageAlt: "Постер фільму Білі не вміють стрибати",
        category: "Комедія",
        duration: 116,
        releaseYear: 1992,
        addedAt: "2026-11-06",
        description: "Підприємливий Біллі живе у Лос-Анджелесі та любить баскетбол. Він приймає ставки на своє ім'я і майже завжди виграє. Згодом у окрузі з'являється класний спортсмен на ім'я Сідней, який готовий дати фору грі Біллі. Між хлопцями зав'язується протистояння на баскетбольному майданчику.",
        inStock: true,
        watched: true,
        seasons: []
    },
    {
        code: "MOV-007",
        title: "Володар перснів: Братство персня — розширене видання",
        type: "film",
        imageUrl: "images/8.jpg",
        imageAlt: "Постер фільму Володар перснів: Братство персня",
        category: "Фентезі",
        duration: 228,
        releaseYear: 2001,
        addedAt: "2026-11-07",
        description: "Гобіт Фродо отримує небезпечний перстень, який необхідно знищити. Разом із супутниками він вирушає у складну подорож, від якої залежить доля Середзем'я.",
        inStock: true,
        watched: false,
        seasons: []
    },
    {
        code: "MOV-008",
        title: "Дюна: Частина друга",
        type: "film",
        imageUrl: "images/7.jpg",
        imageAlt: "Постер фільму Дюна: Частина друга",
        category: "Фантастика",
        duration: 166,
        releaseYear: 2024,
        addedAt: "2026-11-08",
        description: "Пол Атрід об'єднується з фременами та продовжує боротьбу за майбутнє пустельної планети Арракіс.",
        inStock: false,
        watched: false,
        seasons: []
    }
    ,
    {
        code: "MOV-009",
        title: "Єретик",
        type: "film",
        imageUrl: "images/11.jpg",
        imageAlt: "Постер фільму Єретик",
        category: "Трилер",
        duration: 115,
        releaseYear: 2024,
        addedAt: "2026-11-09",
        description: "Дві молоді місіонерки опиняються в будинку загадкового чоловіка, де звичайна розмова перетворюється на небезпечне випробування віри та переконань.",
        inStock: true,
        watched: false,
        seasons: []
    },
    {
        code: "MOV-010",
        title: "Ілюзія обману",
        type: "film",
        imageUrl: "images/9.jpg",
        imageAlt: "Постер фільму Ілюзія обману",
        category: "Трилер",
        duration: 115,
        releaseYear: 2013,
        addedAt: "2026-11-10",
        description: "Команда талановитих ілюзіоністів проводить видовищні пограбування під час своїх шоу, залишаючи поліцію перед складними загадками.",
        inStock: true,
        watched: true,
        seasons: []
    },
    {
        code: "MOV-011",
        title: "Їжак Сонік",
        type: "film",
        imageUrl: "images/12.jpg",
        imageAlt: "Постер фільму Їжак Сонік",
        category: "Комедія",
        duration: 99,
        releaseYear: 2020,
        addedAt: "2026-11-11",
        description: "Швидкий синій їжак Сонік знаходить друга на Землі та разом із ним намагається зупинити небезпечного винахідника.",
        inStock: true,
        watched: false,
        seasons: []
    },
    {
        code: "MOV-012",
        title: "Ґран Туризмо",
        type: "film",
        imageUrl: "images/10.jpg",
        imageAlt: "Постер фільму Ґран Туризмо",
        category: "Бойовик",
        duration: 135,
        releaseYear: 2023,
        addedAt: "2026-11-12",
        description: "Молодий гравець у гоночний симулятор отримує шанс стати професійним автогонщиком і довести свої здібності на справжніх трасах.",
        inStock: true,
        watched: false,
        seasons: []
    }
];

export function lookupItem(code: string): MediaItem | null {
    return movies.find((item) => item.code === code) ?? null;
}
