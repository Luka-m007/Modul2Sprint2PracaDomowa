export const questions = [
	{
		id: 1,
		question: 'Co robi metoda Array.prototype.map() w JavaScript?',
		answers: [
			{ text: 'Modyfikuje każdy element tablicy według funkcji przekazanej jako argument.', correct: false },
			{ text: 'Tworzy nową tablicę zawierającą wyniki wywołania funkcji dla każdego elementu tablicy.', correct: true },
			{ text: 'Filtruje tablicę według określonego kryterium.', correct: false },
			{ text: 'Nic, to jest błędna metoda w JavaScript.', correct: false },
		],
	},

	{
		id: 2,
		question: 'Jakie słowo kluczowe w JavaScript tworzy zmienną o zasięgu blokowym?',
		answers: [
			{ text: 'var', correct: false },
			{ text: 'let', correct: true },
			{ text: 'const', correct: false },
			{ text: 'block', correct: false },
		],
	},

	{
		id: 3,
		question: 'Jaka metoda jest używana do przekształcania obiektu JSON w łańcuch znaków?',
		answers: [
			{ text: 'JSON.parse()', correct: false },
			{ text: 'JSON.stringify()', correct: true },
			{ text: 'JSON.toObject()', correct: false },
			{ text: 'JSON.toString()', correct: false },
		],
	},

	{
		id: 4,
		question: 'Który z poniższych nie jest typem danych w JavaScript?',
		answers: [
			{ text: 'undefined', correct: false },
			{ text: 'number', correct: false },
			{ text: 'boolean', correct: false },
			{ text: 'character', correct: true },
		],
	},

	{
		id: 5,
		question: 'Jakie wyrażenie tworzy funkcję strzałkową w JavaScript?',
		answers: [
			{ text: 'const func = () => {}', correct: true },
			{ text: 'function func() {}', correct: false },
			{ text: 'var func = function() {}', correct: false },
			{ text: 'let func = => {}', correct: false },
		],
	},

	{
		id: 6,
		question: 'Jak zadeklarować klasę w JavaScript?',
		answers: [
			{ text: 'class MyClass {}', correct: true },
			{ text: 'function MyClass() {}', correct: false },
			{ text: 'create class MyClass {}', correct: false },
			{ text: 'new Class MyClass {}', correct: false },
		],
	},

	{
		id: 7,
		question: 'Która metoda nie służy do iteracji po elementach tablicy?',
		answers: [
			{ text: 'forEach()', correct: false },
			{ text: 'map()', correct: false },
			{ text: 'filter()', correct: false },
			{ text: 'concat()', correct: true },
		],
	},

	{
		id: 8,
		question: 'W jaki sposób można dodać element na koniec tablicy?',
		answers: [
			{ text: 'array.push(element)', correct: true },
			{ text: 'array.pop(element)', correct: false },
			{ text: 'array.unshift(element)', correct: false },
			{ text: 'array.shift(element)', correct: false },
		],
	},

	{
		id: 9,
		question: 'Jak sprawdzić, czy wartość jest typu Array?',
		answers: [
			{ text: 'Array.isArray(value)', correct: true },
			{ text: 'value.isArray()', correct: false },
			{ text: 'value instanceof Array', correct: false },
			{ text: 'typeof value === "array"', correct: false },
		],
	},

	{
		id: 10,
		question: "Jaki jest wynik porównania '5' == 5?",
		answers: [
			{ text: 'true, ponieważ wartości są równe.', correct: true },
			{ text: 'false, ponieważ typy są różne.', correct: false },
			{ text: 'TypeError', correct: false },
			{ text: 'undefined', correct: false },
		],
	},
]
