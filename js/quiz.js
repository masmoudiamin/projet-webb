let currentQuestion = 1
const totalQuestions = 12
const answers = {}
const correctAnswers = {
  q1: "correct",
  q2: "correct",
  q3: "correct",
  q4: "correct",
  q5: "correct",
  q6: "correct",
  q7: "correct",
  q8: "correct",
  q9: "correct",
  q10: "correct",
  q11: "correct",
  q12: "correct",
}

function nextQuestion() {
  if (currentQuestion < totalQuestions) {
    const selectedRadio = document.querySelector(`input[name="q${currentQuestion}"]:checked`)    // Save answer
    if (selectedRadio) {
      answers[`q${currentQuestion}`] = selectedRadio.value
    } else {
      alert("Veuillez sélectionner une réponse")
      return
    }
    document.getElementById(`question-${currentQuestion}`).style.display = "none" // Hide current question

    currentQuestion++      // Increment and show next
    document.getElementById(`question-${currentQuestion}`).style.display = "block"

    updateProgress()
    updateButtons()
  }
}

function previousQuestion() {
  if (currentQuestion > 1) {
    const selectedRadio = document.querySelector(`input[name="q${currentQuestion}"]:checked`)     // Save answer
    if (selectedRadio) {
      answers[`q${currentQuestion}`] = selectedRadio.value
    }

    document.getElementById(`question-${currentQuestion}`).style.display = "none"    // Hide current question

    currentQuestion--     // Decrement and show previous
    document.getElementById(`question-${currentQuestion}`).style.display = "block"

    updateProgress()
    updateButtons()
  }
}

function updateProgress() {
  const progress = (currentQuestion / totalQuestions) * 100
  document.getElementById("progress-fill").style.width = progress + "%"
  document.getElementById("question-counter").textContent = `Question ${currentQuestion}/${totalQuestions}`
}

function updateButtons() {
  const prevBtn = document.getElementById("prev-btn")
  const nextBtn = document.getElementById("next-btn")
  const submitBtn = document.getElementById("submit-btn")

  if (currentQuestion === 1) {
    prevBtn.style.display = "none"
  } else {
    prevBtn.style.display = "block"
  }

  if (currentQuestion === totalQuestions) {
    nextBtn.style.display = "none"
    submitBtn.style.display = "block"
  } else {
    nextBtn.style.display = "block"
    submitBtn.style.display = "none"
  }
}

function submitQuiz() {
  const selectedRadio = document.querySelector(`input[name="q${currentQuestion}"]:checked`)   // Save last answer
  if (selectedRadio) {
    answers[`q${currentQuestion}`] = selectedRadio.value
  } else {
    alert("Veuillez sélectionner une réponse")
    return
  }

  let score = 0
  for (let i = 1; i <= totalQuestions; i++) {
    if (answers[`q${i}`] === correctAnswers[`q${i}`]) {
      score++
    }
  }
  showResults(score)
}

function showResults(score) {
  document.getElementById("quiz-form").style.display = "none"
  const resultsContainer = document.getElementById("results-container")
  resultsContainer.style.display = "block"

  document.getElementById("score").textContent = score

  let message = ""
  if (score === totalQuestions) {
    message = "~~ Parfait! Vous maîtrisez complètement la programmation web! ~~"
  } else if (score >= 10) {
    message = "~~ Excellent! Vous avez une très bonne compréhension de la programmation web! ~~"
  } else if (score >= 8) {
    message = "~~ Bien joué! Vous avez une bonne maîtrise des concepts fondamentaux ~~"
  } else if (score >= 6) {
    message = "~~ Pas mal! Il y a encore quelques concepts à approfondir ~~"
  } else {
    message = "~~ Continuez vos efforts! Révisez les concepts et retentez le quiz ~~"
  }

  document.getElementById("score-message").textContent = message

  let reviewHTML = '<h4 class="review-title">Vérification des réponses:</h4><div class="answers-review">'
  for (let i = 1; i <= totalQuestions; i++) {
    const isCorrect = answers[`q${i}`] === correctAnswers[`q${i}`]
    const status = isCorrect ? "  ✓ Correct" : "  ✗ Incorrect"
    const statusClass = isCorrect ? "correct" : "incorrect"
    reviewHTML += `<p class="${statusClass}">Question ${i}: ${status}</p>`
  }
  reviewHTML += "</div>"
  document.getElementById("answers-review").innerHTML = reviewHTML
}

function restartQuiz() {
  currentQuestion = 1
  Object.keys(answers).forEach((key) => delete answers[key])

  for (let i = 1; i <= totalQuestions; i++) {
    document.getElementById(`question-${i}`).style.display = "none"
  }

  document.getElementById("question-1").style.display = "block"   // Show first question

  document.getElementById("quiz-form").reset()
  document.getElementById("quiz-form").style.display = "block"
  document.getElementById("results-container").style.display = "none"

  updateProgress()
  updateButtons()
}

document.addEventListener("DOMContentLoaded", () => {
  updateProgress()
  updateButtons()
})
