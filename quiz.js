
function escapeQuizHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderGuideQuiz(guide) {
  var category = "syntax";

  if (guide.cats.indexOf("logic") !== -1) {
    category = "logic";
  } else if (guide.cats.indexOf("runtime") !== -1) {
    category = "runtime";
  }

  var categoryNames = ["Syntax", "Logic", "Runtime"];
  var categoryIndex = categoryNames
    .map(function (name) {
      return name.toLowerCase();
    })
    .indexOf(category);

  var questions = [
    {
      title: "Which category does this programming error belong to?",
      options: ["Syntax", "Logic", "Runtime"],
      answer: categoryIndex,
      explanation:
        "This guide belongs to the " + category +
        " category. " + guide.intro
    },
    {
      title: "Which code is the corrected version?",
      options: [
        guide.incorrect,
        guide.correct
      ],
      answer: 1,
      explanation:
        "The corrected version follows the solution explained in this guide."
    },
    {
      title: "What should you do first when fixing this error?",
      options: [
        guide.steps[0].title,
        guide.steps[1].title,
        guide.steps[2].title
      ],
      answer: 0,
      explanation:
        "The first step is important because it helps you identify the cause before changing your code."
    }
  ];

  var html = '';

  html += '<section class="mini-quiz" id="quiz-' +
    escapeQuizHTML(guide.id) + '">';

  html += '<div class="quiz-heading">';
  html += '<span class="quiz-label">✦ TEST YOUR KNOWLEDGE</span>';
  html += '<h2>Quick Knowledge Check</h2>';
  html += '<p>Answer these three questions to see what you learned.</p>';
  html += '</div>';

  for (var i = 0; i < questions.length; i++) {
    var question = questions[i];

    html += '<div class="quiz-question">';
    html += '<h3>' + (i + 1) + '. ' +
      escapeQuizHTML(question.title) + '</h3>';

    for (var j = 0; j < question.options.length; j++) {
      html += '<label class="quiz-option">';

      html += '<input type="radio" name="quiz-' +
        escapeQuizHTML(guide.id) + '-' + i +
        '" value="' + j + '">';

      html += '<span class="quiz-option-content">';

      if (i === 1) {
        html += '<code>' +
          escapeQuizHTML(question.options[j]) +
          '</code>';
      } else {
        html += escapeQuizHTML(question.options[j]);
      }

      html += '</span>';
      html += '</label>';
    }

    html += '</div>';
  }

  html += '<button type="button" class="quiz-submit" data-quiz-submit="' +
    escapeQuizHTML(guide.id) + '">Submit Answers →</button>';

  html += '<div class="quiz-result" hidden></div>';

  html += '</section>';

  return html;
}

document.addEventListener("click", function (event) {
  var submitButton = event.target.closest("[data-quiz-submit]");

  if (submitButton) {
    var guideId = submitButton.getAttribute("data-quiz-submit");
    var guide = findGuide(guideId);

    if (!guide) return;

    var quiz = document.getElementById("quiz-" + guideId);
    if (!quiz) return;

    var category = "syntax";

    if (guide.cats.indexOf("logic") !== -1) {
      category = "logic";
    } else if (guide.cats.indexOf("runtime") !== -1) {
      category = "runtime";
    }

    var questions = [
      {
        answer: ["syntax", "logic", "runtime"].indexOf(category),
        explanation: "This is a " + category + " error. " + guide.intro
      },
      {
        answer: 1,
        explanation: "The second code example is the corrected version."
      },
      {
        answer: 0,
        explanation: guide.steps[0].title + " is the first recommended step."
      }
    ];

    var score = 0;
    var unanswered = false;
    var feedback = "";

    for (var i = 0; i < questions.length; i++) {
      var selected = quiz.querySelector(
        'input[name="quiz-' + guideId + '-' + i + '"]:checked'
      );

      if (!selected) {
        unanswered = true;
        break;
      }

      var isCorrect = Number(selected.value) === questions[i].answer;

      if (isCorrect) {
        score++;
      }

      feedback += '<div class="quiz-feedback-item ' +
        (isCorrect ? "correct" : "incorrect") + '">';

      feedback += '<strong>Question ' + (i + 1) + ': ' +
        (isCorrect ? "Correct!" : "Not quite.") + '</strong>';

      feedback += '<p>' +
        escapeQuizHTML(questions[i].explanation) +
        '</p>';

      feedback += '</div>';
    }

    var result = quiz.querySelector(".quiz-result");

    if (unanswered) {
      result.hidden = false;
      result.innerHTML =
        '<p class="quiz-warning">Please answer all three questions first.</p>';
      return;
    }

    result.hidden = false;

    result.innerHTML =
      '<div class="quiz-score">' +
      '<span>Your Score</span>' +
      '<strong>' + score + ' / 3</strong>' +
      '<p>' +
      (score === 3
        ? "Excellent! You understood this guide!"
        : score >= 2
          ? "Good job! Review the explanations below."
          : "Keep practicing! Review the guide and try again.") +
      '</p>' +
      '</div>' +
      feedback +
      '<button type="button" class="quiz-retry">Try Again ↻</button>';

    submitButton.disabled = true;

    var answers = quiz.querySelectorAll('input[type="radio"]');

    for (var j = 0; j < answers.length; j++) {
      answers[j].disabled = true;
    }

    return;
  }

  var retryButton = event.target.closest(".quiz-retry");

  if (retryButton) {
    var quizSection = retryButton.closest(".mini-quiz");

    if (!quizSection) return;

    var inputs = quizSection.querySelectorAll('input[type="radio"]');

    for (var k = 0; k < inputs.length; k++) {
      inputs[k].checked = false;
      inputs[k].disabled = false;
    }

    var submit = quizSection.querySelector(".quiz-submit");
    submit.disabled = false;

    var resultBox = quizSection.querySelector(".quiz-result");
    resultBox.hidden = true;
    resultBox.innerHTML = "";
  }
});
