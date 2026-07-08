import { Button } from './Button'
import { questions } from '../Mockup'

export const Summary = ({ state, setState, initialState }) => {
	return (
		<div>
			<h2>{state.score / questions.length >= 0.8 ? 'Gratulacje! Quiz zaliczony!' : 'Niestety, quiz niezaliczony'}</h2>
			<span>
				Twoj wynik to: {(state.score / questions.length) * 100}% {state.score} z {questions.length} poprawnych
				odpowiedzi
			</span>
			<div className='summary'>
				przez {questions.length} pytania, udzieliłeś odpowiedzi na {state.userAnswers.length} pytania. Oto szczegóły
				Twoich odpowiedzi:
				<ul>
					{state.userAnswers.map((answer) => {
						const question = questions.find(q => q.id === answer.questionId)
						return (
							<li key={answer.questionId}>
								<span style={{ color: '#4169e1' }}>
									Pytanie {question.id}: {question.question}
								</span>{' '}
								<br />
								Twoja odpowiedź: <span style={{ color: answer.correct ? 'green' : 'red' }}>{answer.answer}</span>
								<br />
							</li>
						)
					})}
				</ul>
			</div>
			<Button onClick={() => setState(initialState)}>Powrót do startu</Button>
		</div>
	)
}
