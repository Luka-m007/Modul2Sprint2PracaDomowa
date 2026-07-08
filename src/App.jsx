import { useState } from 'react'
import { Button, Question, Summary, questions } from './components/index'
import './App.css'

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

	return (
		<>
			<section className='container'>
				{!state.started && (
					<div>
						<h1>Javascript Quiz</h1>
						<Button className='start-btn btn' onClick={() => setState({ ...initialState, started: true })}>
							Rozpocznij quiz
						</Button>
					</div>
				)}

				{state.started && !state.showScore && (
					<div className='question-container'>
						<h2 className='question'>
							Pytanie {current.id}: {current.question}
						</h2>

						<Question current={current} state={state} setState={setState} questions={questions} />
					</div>
				)}

				{state.showScore && <Summary state={state} setState={setState} initialState={initialState} />}
			</section>
		</>
	)
}

