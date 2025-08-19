import retrieveRequiredInfo from "../retrieveRequiredInfo.js";

describe("Testing retrieveRequiredInfo function", () => { 
    const character = {
        name: "Лучник",
        type: "Bowman",
        health: 50,
        level: 3,
        attack: 40,
        defence: 10,
        special: [
            {
                id: 8,
                name: "Двойной выстрел",
                icon: "http://...",
                description: "Двойной выстрел наносит двойной урон",
            },
            {
                id: 9,
                name: "Нокаутирующий удар",
                icon: "http://...",
            },
        ],
    };
    

    test("Testing if the function returns correct result", () => { 
        const result = [
            {
                id: 8,
                name: "Двойной выстрел",
                description: "Двойной выстрел наносит двойной урон",
                icon: "http://...",
            },
            {
                id: 9,
                name: "Нокаутирующий удар",
                description: "Описание недоступно",
                icon: "http://...",
            },
        ];

        expect(retrieveRequiredInfo(character)).toEqual(result);
    });

    test("Testing of the original character.special array wasn't changed", () => {
        const specialArr = [
            {
                id: 8,
                name: "Двойной выстрел",
                icon: "http://...",
                description: "Двойной выстрел наносит двойной урон",
            },
            {
                id: 9,
                name: "Нокаутирующий удар",
                icon: "http://...",
            },
        ];
        expect(character.special).toEqual(specialArr);
    });
});

