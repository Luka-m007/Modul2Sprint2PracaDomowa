
import {Button, questions} from './index'

const result = state => state.score / questions.length >= 0.8
const percentageResult = state => ((state.score / questions.length) * 100).toFixed(2)

export const Summary = ({ state, setState, initialState }) => {
	return (
		<div className='summary-container'>
			<h2 style={{ color: result(state) ? 'green' : 'red' }}>
				{result(state) ? 'Gratulacje! Quiz zaliczony!' : 'Niestety, quiz niezaliczony'}
			</h2>
			<span className='span-score'>
				Twoj wynik to: <span style={{ color: result(state) ? 'green' : 'red' }}>{percentageResult(state)}%</span> (
				{state.score} z {questions.length} poprawnych odpowiedzi)
			</span>
			<div className='summary'>
				<div className='summary-list'>
					{state.userAnswers.map(answer => {
						const question = questions.find(q => q.id === answer.questionId)
						return (
							<div key={answer.questionId}>
								<span className='summary-question-span' style={{ color: '#4169e1' }}>
									Pytanie {question.id}: {question.question}
								</span>
								<p className='summary-answer'>
									Twoja odpowiedź: <span style={{ color: answer.correct ? 'green' : 'red' }}>{answer.answer}</span>
								</p>
							</div>
						)
					})}
				</div>
			</div>
			<Button className='return-btn btn' onClick={() => setState(initialState)}>
				Powrót do startu
			</Button>
		</div>
	)
}
