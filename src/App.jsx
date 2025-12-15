import { useState } from 'react'
import StartScreen  from './StartScreen'
import QuestionsScreen from './QuestionsScreen.jsx'
import './App.css'
import { fetchQuestions } from './api.js'


function App() {
  // State to track which screen to show
  const [currentScreen, setCurrentScreen] = useState('start')

  // State to store the quiz questions
  const [questions, setQuestions] = useState([])

  // State to store user's selected answers
  const [userAnswers, setUserAnswers] = useState([])

  // State to store the score
  const [score, setScore] = useState(0)

  // State to track if questions are loading
  const [loading, setLoading] = useState(false)

  // State to store any error messages
  const [error, setError] = useState(null)

  // Function to start the quiz
  async function startQuiz(){
    // Show loading screen
    setLoading(true)
    setError(null)
    setCurrentScreen('loading')
    try {
      // Fetch questions from the API
      const fetchedQuestions = await fetchQuestions() 
      // Save the questions
      setQuestions(fetchedQuestions)
      // Use .map() to create an array of nulls, one for each question
      setUserAnswers(fetchedQuestions.map(() => null))


      setScore(0)
      setCurrentScreen('questions')
    }
    catch(error){
      setError('Failed to load questions. Please try again.')
      setCurrentScreen('start')
    }
    finally {
      setLoading(false)
    } 
   
  }

  // Function to handle when user selects an answer
   function handleAnswerSelect(questionIndex, answer){
    setUserAnswers(prevAnswers => {
      const updatedAnswers = [...prevAnswers]
      updatedAnswers[questionIndex] = answer
      return updatedAnswers
    })
  } 

 // Function to check all answers and calculate score
  function checkAnswers(){
    let correctScore = 0
    questions.forEach((question, index)=>{
      // Check if user's answer matches the correct answer
      if(userAnswers[index] === question.correct_answer){
        correctScore++
      }
    })
    setScore(correctScore)
    setCurrentScreen('results')
  }

// Function to reset the quiz and go back to the start screen
  function playAgain(){
    setCurrentScreen('start')
    setQuestions([])
    setUserAnswers([])
    setScore(0)
    setError(null)
  }
  
  if (loading) {
    return (
      <div className="app">
        <div className="loading-screen">
          <div className="spinner"></div>
          <p>Loading questions...</p>
        </div>
      </div>
    )
  }

   // Show error screen if something went wrong
   if (error) {
    return (
      <div className="app">
        <div className="error-screen">
          <h2>Oops!</h2>
          <p>{error}</p>
          <button className="retry-button" onClick={startQuiz}>
            Try Again
          </button>
        </div>
      </div>
    )
  }
 
  // Show the appropriate screen based on currentScreen state
  return (
    <div className='app'>
      {currentScreen === 'start' && (
       <StartScreen onStartQuiz={startQuiz} /> 
      )}
      {currentScreen === 'questions' &&(
        <QuestionsScreen 
        questions= {questions}
        userAnswers={userAnswers}
        showResults={false}
        onAnswerSelect={handleAnswerSelect}
        onCheckAnswers={checkAnswers}
        onPlayAgain={playAgain}
        score={score}
        />
      )}
      {currentScreen === 'results' &&(
        <QuestionsScreen 
        questions= {questions}
        userAnswers={userAnswers}
        showResults={true}
        onAnswerSelect={handleAnswerSelect}
        onCheckAnswers={checkAnswers}
        onPlayAgain={playAgain}
        score={score}
        />
      )}

    </div>
  )
}

export default App
