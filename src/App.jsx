import { useState } from 'react'
import { Button } from './components/Button'
import { Question } from './components/Question'
import { Summary } from './components/Summary'
import { questions } from './Mockup'
import './App.css'

// const questions = [
// 	{
// 		id: 1,
// 		question: 'Która metoda służy do dodawania elementu na koniec tablicy?',
// 		answers: [
// 			{ text: 'push()', correct: true },
// 			{ text: 'pop()', correct: false },
// 			{ text: 'shift()', correct: false },
// 			{ text: 'unshift()', correct: false },
// 		],
// 	},

// 	{
// 		id: 2,
// 		question: 'Jaki będzie wynik wyrażenia: typeof null?',
// 		answers: [
// 			{ text: 'null', correct: false },
// 			{ text: 'undefined', correct: false },
// 			{ text: 'object', correct: true },
// 			{ text: 'boolean', correct: false },
// 		],
// 	},

// 	{
// 		id: 3,
// 		question: 'Który operator porównuje zarówno wartość, jak i typ danych?',
// 		answers: [
// 			{ text: '==', correct: false },
// 			{ text: '=', correct: false },
// 			{ text: '===', correct: true },
// 			{ text: '!=', correct: false },
// 		],
// 	},

// 	{
// 		id: 4,
// 		question: 'Która z poniższych metod tworzy nową tablicę bez modyfikowania oryginalnej?',
// 		answers: [
// 			{ text: 'splice()', correct: false },
// 			{ text: 'push()', correct: false },
// 			{ text: 'sort()', correct: false },
// 			{ text: 'map()', correct: true },
// 		],
// 	},

// 	{
// 		id: 5,
// 		question: "Jaką wartość zwraca funkcja parseInt('42px')?",
// 		answers: [
// 			{ text: 'NaN', correct: false },
// 			{ text: '42', correct: true },
// 			{ text: '42px', correct: false },
// 			{ text: 'undefined', correct: false },
// 		],
// 	},

// 	{
// 		id: 6,
// 		question: 'Które słowo kluczowe służy do deklarowania stałej?',
// 		answers: [
// 			{ text: 'let', correct: false },
// 			{ text: 'const', correct: true },
// 			{ text: 'var', correct: false },
// 			{ text: 'static', correct: false },
// 		],
// 	},

// 	{
// 		id: 7,
// 		question: 'Która metoda zamienia obiekt JavaScript na tekst w formacie JSON?',
// 		answers: [
// 			{ text: 'JSON.parse()', correct: false },
// 			{ text: 'JSON.stringify()', correct: true },
// 			{ text: 'JSON.object()', correct: false },
// 			{ text: 'JSON.convert()', correct: false },
// 		],
// 	},

// 	{
// 		id: 8,
// 		question: "Jaki będzie wynik wyrażenia: Boolean('')?",
// 		answers: [
// 			{ text: 'true', correct: false },
// 			{ text: 'false', correct: true },
// 			{ text: 'undefined', correct: false },
// 			{ text: 'null', correct: false },
// 		],
// 	},

// 	{
// 		id: 9,
// 		question: 'Która pętla wykona się przynajmniej raz, nawet jeśli warunek początkowy jest fałszywy?',
// 		answers: [
// 			{ text: 'for', correct: false },
// 			{ text: 'while', correct: false },
// 			{ text: 'for...of', correct: false },
// 			{ text: 'do...while', correct: true },
// 		],
// 	},

// 	{
// 		id: 10,
// 		question: 'Która metoda służy do znalezienia pierwszego elementu tablicy spełniającego określony warunek?',
// 		answers: [
// 			{ text: 'filter()', correct: false },
// 			{ text: 'find()', correct: true },
// 			{ text: 'includes()', correct: false },
// 			{ text: 'every()', correct: false },
// 		],
// 	},
// ]

const initialState = {
	questionIndex: 0,
	score: 0,
	showScore: false,
	started: false,
	userAnswers: [],
}

export function App() {
	const [state, setState] = useState(initialState)
	const current = questions[state.questionIndex]

	console.log('Initial State:', state)
	console.log('UserAnswers:', state.userAnswers)

	return (
		<>
			<section className='container'>
				{!state.started && (
					<div>
						<h1>Javascript Quiz</h1>
						<Button className='start-btn' onClick={() => setState({ ...initialState, started: true })}>
							Rozpocznij quiz
						</Button>
					</div>
				)}

				{state.started && !state.showScore && (
					<Question current={current} state={state} setState={setState} questions={questions} />
				)}

				{state.showScore && <Summary state={state} setState={setState} initialState={initialState} />}
			</section>
		</>
	)
}

// ## Stwórz Aplikację Quizową w React

// Twoim zadaniem jest stworzenie interaktywnej aplikacji quizowej, która testuje wiedzę użytkownika z wybranego zakresu tematycznego. Aplikacja powinna składać się z ekranu startowego, serii pytań z wielokrotnym wyborem oraz podsumowania wyników na końcu quizu. Dodatkowo, użytkownik powinien mieć możliwość rozpoczęcia quizu od nowa.

// Aplikacja powinna zawierać komponenty zaprojektowane w sposób umożliwiający ich wielokrotne użycie w różnych kontekstach. Przykładem może być komponent **Button**, który znajduje zastosowanie w różnych częściach aplikacji, takich jak ekran startowy, pytania quizowe czy podsumowanie wyników. Aby osiągnąć reużywalność, komponent **Button** powinien akceptować propsy, które pozwalają na jego dostosowanie.

// ### **Wymagania Funkcjonalne:**

// - **Ekran Startowy**: Wyświetl tytuł quizu oraz przycisk rozpoczynający quiz
// - **Seria Pytań**: Po rozpoczęciu quizu, użytkownikowi prezentowane są kolejne pytania z czterema możliwymi odpowiedziami do wyboru. Każde pytanie powinno mieć wyświetlany unikalny indeks np. “Pytanie 1” itd.
// - **Zbieranie Odpowiedzi**: Aplikacja powinna zbierać i przechowywać odpowiedzi użytkownika
// - **Podsumowanie Wyników**:
//     - **Ocena Zaliczenia:** Ekran podsumowania jasno informuje, czy użytkownik zaliczył quiz. Aby zaliczyć quiz, użytkownik musi osiągnąć wynik co najmniej 80% poprawnych odpowiedzi. Tekst informujący o zaliczeniu quizu jest wyświetlany w kolorze zielonym, podczas gdy informacja o niezaliczeniu – w kolorze czerwonym.
//     - **Procent Poprawnych Odpowiedzi:** Podsumowanie zawiera również informację o procentowym wyniku poprawnych odpowiedzi użytkownika. Wynik ten obliczany jest na podstawie liczby poprawnych odpowiedzi w stosunku do całkowitej liczby pytań quizu.
//     - **Szczegóły Pytań i Odpowiedzi:** Na ekranie podsumowania użytkownikowi prezentowana jest lista wszystkich pytań wraz z wybranymi przez siebie odpowiedziami. Poprawność każdej z odpowiedzi użytkownika zaznaczona jest za pomocą koloru tekstu: zielony kolor tekstu wskazuje na poprawną odpowiedź, natomiast czerwony kolor oznacza odpowiedź niepoprawną.
//     - **Restart Quizu**: Na ekranie podsumowania dodaj przycisk, który umożliwi użytkownikowi powrót do ekranu startowego

// ###
