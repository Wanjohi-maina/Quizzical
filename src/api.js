import { decode } from "html-entities"
const API_URL = 'https://opentdb.com/api.php?amount=5&type=multiple'

// Function to shuffle the answers
function shuffleArray(array){
    const shuffled = [...array] // Create a copy of the array to avoid mutating the original
    for(let i= shuffled.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1)) // Generate a random index
        // Swap the elements at indices i and j
        const temp = shuffled[i]
        shuffled[i] = shuffled[j]
        shuffled[j] = temp
    }
    return shuffled // Return the shuffled array
}

// Function to fetch the questions from the API
export async function fetchQuestions(){
    try {

        const res = await fetch(API_URL) // Fetch the questions from the API
        const data = await res.json() // Parse the response as JSON
        
        if (data.response_code !== 0) { // Check if the response code is not 0
            throw new Error('Failed to fetch questions') // Throw an error if the response code is not 0
          }

        // Map through the questions and process them using map()
        const processedQuestions = data.results.map((question) =>{ 
            
            const decodedQuestion = decode(question.question) // Decode the question
            const decodedCorrectAnswer = decode(question.correct_answer) // Decode the correct answer
            
            // Map through the incorrect answers and decode them
            const decodedIncorrectAnswers = question.incorrect_answers.map(answer=> decode(answer))

            const allAnswers = [decodedCorrectAnswer, ...decodedIncorrectAnswers] // Create an array of all answers
            const shuffledAnswers = shuffleArray(allAnswers) // Shuffle the answers
           
             // Return a new question object with all the processed data
            return{
                question: decodedQuestion, 
                correct_answer: decodedCorrectAnswer,
                // incorrect_answers: decodedIncorrectAnswers, 
                shuffled_answers: shuffledAnswers 
               
            }
        })
        return processedQuestions 
    }
    catch(error){
        console.error('Error fetching questions:', error)
        throw error
    }
}


