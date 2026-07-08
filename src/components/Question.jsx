import { Button } from './Button'
export const Question = ({ current, state, setState, questions }) => {
	return (
		<div className='question-container'>
			<h2 className='question'>
				Pytanie {current.id}: {current.question}
			</h2>

			{current.answers.map(answer => (
				<Button
					className='answer-btn'
					key={answer.text}
					onClick={() => {
						const isCorrect = answer.correct
						const isLast = state.questionIndex + 1 >= questions.length
						setState({
							...state,
							score: isCorrect ? state.score + 1 : state.score,
							questionIndex: isLast ? state.questionIndex : state.questionIndex + 1,
							showScore: isLast,
							userAnswers: [...state.userAnswers, { questionId: current.id, answer: answer.text, correct: isCorrect }],
						})
					}}>
					{answer.text}
				</Button>
			))}
		</div>
	)
}
