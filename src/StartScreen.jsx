function StartScreen (props) {
   return (
    <div className="start-screen">
        <h1 className="title">Quizzical</h1>
        <p className="description">Test your knowledge with fun trivia questions!</p>
        <button className="start-button" onClick={props.onStartQuiz}>Start Quiz</button>
    </div>
   )
}
export default StartScreen