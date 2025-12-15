export default function QuestionsScreen (props){
  const questions = props.questions
  const userAnswers = props.userAnswers
  const showResults = props.showResults
  const onAnswerSelect = props.onAnswerSelect
  const onCheckAnswers = props.onCheckAnswers
  const onPlayAgain = props.onPlayAgain
  const score = props.score

  // Check if all questions have been answered
  const allAnswered = questions.every((question, index) => {
    return userAnswers[index] !== null
  })

 const questionsElement = questions.map((question, questionIndex) => {
    const allAnswers = question.shuffled_answers.map((answer, answerIndex)=>{
       // Check if this answer is selected by the user
        const isSelected = userAnswers[questionIndex] === answer
       // Check if this answer is the correct answer
        const isCorrect = question.correct_answer === answer

       // Determine what CSS class to use for styling
       let buttonClass = 'answer-button'
       if(showResults){
        // If we're showing results, highlight correct/incorrect answers
        if (isCorrect){
             buttonClass = 'answer-button correct'
        }
        else if(isSelected && !isCorrect){
             buttonClass = 'answer-button incorrect'
        }
       }
       // If not showing results, highlight selected answer
        else {
            if(isSelected){
                 buttonClass = 'answer-button selected'
            }
        }
        
        function answerClick(){
           if(!showResults){
            onAnswerSelect(questionIndex, answer)
           }
        }
        return (
           <button
             key={`${answer}-${answerIndex}`}
             className={buttonClass}
             onClick={answerClick}
             disabled={showResults}
           >
             {answer}
           </button>
        )
        
        
    })
    return ( 
        <div key={questionIndex} className="question-container">
           <h3 className="question-text">{question.question}</h3>
           <div className="answers-grid">
              {allAnswers} 
           </div>   
        </div>
     )
 })
 return(
    <div className="questions-screen">
        {questionsElement}
        {/* Show either "Check Answers" button or results */}
        <div className="action-section">
          {showResults === false ?(
            // Show "Check Answers" button if not showing results
            <button 
            className="check-answers-button"
            onClick={onCheckAnswers}
            disabled={!allAnswered}
            >Check answers</button>
          ):(
            // Show score and "Play Again" button if showing results
            <div className="results-section">
              <p className="score-text">
                You scored {score}/{questions.length} correct answers
              </p> 
              <button
              className="play-again-button"
              onClick={onPlayAgain}
              >Play again</button>
            </div>
          )}
        </div>
    </div>
 )
}