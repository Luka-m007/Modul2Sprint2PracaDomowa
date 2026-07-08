export const questions = [
	{
		id: 1,
		question: 'Która metoda służy do dodawania elementu na koniec tablicy?',
		answers: [
			{ text: 'push()', correct: true },
			{ text: 'pop()', correct: false },
			{ text: 'shift()', correct: false },
			{ text: 'unshift()', correct: false },
		],
	},

	{
		id: 2,
		question: 'Jaki będzie wynik wyrażenia: typeof null?',
		answers: [
			{ text: 'null', correct: false },
			{ text: 'undefined', correct: false },
			{ text: 'object', correct: true },
			{ text: 'boolean', correct: false },
		],
	},

	{
		id: 3,
		question: 'Który operator porównuje zarówno wartość, jak i typ danych?',
		answers: [
			{ text: '==', correct: false },
			{ text: '=', correct: false },
			{ text: '===', correct: true },
			{ text: '!=', correct: false },
		],
	},

	{
		id: 4,
		question: 'Która z poniższych metod tworzy nową tablicę bez modyfikowania oryginalnej?',
		answers: [
			{ text: 'splice()', correct: false },
			{ text: 'push()', correct: false },
			{ text: 'sort()', correct: false },
			{ text: 'map()', correct: true },
		],
	},

	{
		id: 5,
		question: "Jaką wartość zwraca funkcja parseInt('42px')?",
		answers: [
			{ text: 'NaN', correct: false },
			{ text: '42', correct: true },
			{ text: '42px', correct: false },
			{ text: 'undefined', correct: false },
		],
	},

	{
		id: 6,
		question: 'Które słowo kluczowe służy do deklarowania stałej?',
		answers: [
			{ text: 'let', correct: false },
			{ text: 'const', correct: true },
			{ text: 'var', correct: false },
			{ text: 'static', correct: false },
		],
	},

	{
		id: 7,
		question: 'Która metoda zamienia obiekt JavaScript na tekst w formacie JSON?',
		answers: [
			{ text: 'JSON.parse()', correct: false },
			{ text: 'JSON.stringify()', correct: true },
			{ text: 'JSON.object()', correct: false },
			{ text: 'JSON.convert()', correct: false },
		],
	},

	{
		id: 8,
		question: "Jaki będzie wynik wyrażenia: Boolean('')?",
		answers: [
			{ text: 'true', correct: false },
			{ text: 'false', correct: true },
			{ text: 'undefined', correct: false },
			{ text: 'null', correct: false },
		],
	},

	{
		id: 9,
		question: 'Która pętla wykona się przynajmniej raz, nawet jeśli warunek początkowy jest fałszywy?',
		answers: [
			{ text: 'for', correct: false },
			{ text: 'while', correct: false },
			{ text: 'for...of', correct: false },
			{ text: 'do...while', correct: true },
		],
	},

	{
		id: 10,
		question: 'Która metoda służy do znalezienia pierwszego elementu tablicy spełniającego określony warunek?',
		answers: [
			{ text: 'filter()', correct: false },
			{ text: 'find()', correct: true },
			{ text: 'includes()', correct: false },
			{ text: 'every()', correct: false },
		],
	},
]
