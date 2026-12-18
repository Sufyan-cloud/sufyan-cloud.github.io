document.addEventListener("DOMContentLoaded", function () {
  // Attach event listeners for the quiz buttons
  const quizSubmitButton = document.querySelector(".quiz-submit");
  const quizResetButton = document.querySelector(".quiz-reset");

  quizSubmitButton.addEventListener("click", checkQuizAnswers);
  quizResetButton.addEventListener("click", resetQuiz);

  function checkQuizAnswers(e) {
    e.preventDefault();
    let score = 0;

    // Question 1 (multiple choice)
    const question1 = document.querySelector(
      "input[name='question-1']:checked"
    );
    if (question1 && question1.value === "Super-Nintendo") {
      score++;
    }

    // Question 2 (dropdown)
    const question2 = document.querySelector("select[name='question-2']").value;
    if (question2 === "1994") {
      score++;
    }

    // Question 3 (text input)
    const question3 = document
      .querySelector("input[name='question-3']")
      .value.trim()
      .toLowerCase();
    if (question3 === "grand theft auto") {
      score++;
    }

    // Question 4 (Many Answers)
    // Correct answers for Q4 are "Bloodborne" and "God of War"
    const q4Checkboxes = document.querySelectorAll("input[name='question-4']");
    let q4Selected = [];
    q4Checkboxes.forEach((chk) => {
      if (chk.checked) {
        q4Selected.push(chk.value);
      }
    });
    if (
      q4Selected.length === 2 &&
      q4Selected.includes("Bloodborne") &&
      q4Selected.includes("God of War")
    ) {
      score++;
    }

    // Question 5 (slider)
    const question5 = document.querySelector("input[name='question-5']").value;
    if (parseInt(question5) >= 90) {
      score++;
    }

    const prevResult = document.querySelector(".quiz-result.show");
    if (prevResult) {
      prevResult.classList.remove("show");
    }

    const resultBlock = document.querySelector(".quiz-result-" + score);
    if (resultBlock) {
      resultBlock.classList.add("show");
    }
  }

  function resetQuiz(e) {
    e.preventDefault();

    const prevResult = document.querySelector(".quiz-result.show");
    if (prevResult) {
      prevResult.classList.remove("show");
    }

    const question1Selected = document.querySelector(
      "input[name='question-1']:checked"
    );
    if (question1Selected) {
      question1Selected.checked = false;
    }

    const question2Select = document.querySelector("select[name='question-2']");
    question2Select.value = "";

    document.querySelector("input[name='question-3']").value = "";

    const q4Checkboxes = document.querySelectorAll("input[name='question-4']");
    q4Checkboxes.forEach((chk) => {
      chk.checked = false;
    });

    const q5 = document.querySelector("input[name='question-5']");
    q5.value = 80;
    q5.nextElementSibling.textContent = "80";
  }
});

const navbar = document.getElementById("navbar");

function openSidebar() {
  navbar.classList.add("show");
}
function closeSidebar() {
  navbar.classList.remove("show");
}

let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides((slideIndex += n));
}

function currentSlide(n) {
  showSlides((slideIndex = n));
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("fade");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
}
