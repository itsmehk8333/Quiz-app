let quizButton = document.querySelectorAll(".cardBtn");
let randomButton = document.querySelector(".randomButton")

randomButton.addEventListener("click", ()=>{
 quizFuntion("random");
})
quizButton.forEach(btn => {
    btn.addEventListener("click", () => {
        quizFuntion(btn.value)
        console.log(btn.value)
    })
});
const indianHistoryQuiz = [
    {
        question: "Who was the first Governor-General of independent India?",
        options: ["C. Rajagopalachari", "Lord Mountbatten", "Rajendra Prasad", "Jawaharlal Nehru"],
        answer: "Lord Mountbatten"
    },
    {
        question: "Who was the first President of India?",
        options: ["Dr. Rajendra Prasad", "Sarvepalli Radhakrishnan", "C. Rajagopalachari", "Jawaharlal Nehru"],
        answer: "Dr. Rajendra Prasad"
    },
    {
        question: "The Battle of Plassey was fought in which year?",
        options: ["1757", "1764", "1857", "1707"],
        answer: "1757"
    },
    {
        question: "Who was known as the 'Iron Man of India'?",
        options: ["Bal Gangadhar Tilak", "Mahatma Gandhi", "Sardar Vallabhbhai Patel", "Subhas Chandra Bose"],
        answer: "Sardar Vallabhbhai Patel"
    },
    {
        question: "Who gave the slogan 'Inquilab Zindabad'?",
        options: ["Bhagat Singh", "Subhas Chandra Bose", "Chandra Shekhar Azad", "Mangal Pandey"],
        answer: "Bhagat Singh"
    },
    {
        question: "Who was the first woman ruler of Delhi?",
        options: ["Rani Laxmibai", "Razia Sultan", "Ahilyabai Holkar", "Nur Jahan"],
        answer: "Razia Sultan"
    },
    {
        question: "The Dandi March led by Mahatma Gandhi was against which law?",
        options: ["Rowlatt Act", "Salt Law", "Pitt’s India Act", "Arms Act"],
        answer: "Salt Law"
    },
    {
        question: "Who founded the Maurya Empire in ancient India?",
        options: ["Ashoka", "Bindusara", "Chandragupta Maurya", "Chanakya"],
        answer: "Chandragupta Maurya"
    },
    {
        question: "Who was the Viceroy of India during the Quit India Movement (1942)?",
        options: ["Lord Mountbatten", "Lord Irwin", "Lord Wavell", "Lord Linlithgow"],
        answer: "Lord Linlithgow"
    },
    {
        question: "Who is known as the 'Father of the Indian Constitution'?",
        options: ["Mahatma Gandhi", "B. R. Ambedkar", "Jawaharlal Nehru", "Rajendra Prasad"],
        answer: "B. R. Ambedkar"
    }
];
const generalKnowledgeQuestions = [
    {
        question: "What is the capital of Japan?",
        options: ["Beijing", "Seoul", "Tokyo", "Bangkok"],
        answer: "Tokyo"
    },
    {
        question: "Who is known as the 'Missile Man of India'?",
        options: ["Vikram Sarabhai", "A. P. J. Abdul Kalam", "Homi J. Bhabha", "Satish Dhawan"],
        answer: "A. P. J. Abdul Kalam"
    },
    {
        question: "Which is the largest continent in the world?",
        options: ["Africa", "Asia", "Europe", "North America"],
        answer: "Asia"
    },
    {
        question: "Which country is called the 'Land of the Rising Sun'?",
        options: ["India", "China", "Japan", "Thailand"],
        answer: "Japan"
    },
    {
        question: "In which year did India gain independence?",
        options: ["1945", "1946", "1947", "1950"],
        answer: "1947"
    },
    {
        question: "What is the national flower of India?",
        options: ["Rose", "Sunflower", "Lotus", "Lily"],
        answer: "Lotus"
    },
    {
        question: "Who was the first Prime Minister of India?",
        options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel", "Indira Gandhi"],
        answer: "Jawaharlal Nehru"
    },
    {
        question: "Which is the largest ocean in the world?",
        options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
        answer: "Pacific Ocean"
    },
    {
        question: "What is the currency of the United States?",
        options: ["Dollar", "Euro", "Pound", "Peso"],
        answer: "Dollar"
    },
    {
        question: "Who wrote the Indian national anthem?",
        options: ["Bankim Chandra Chatterjee", "Rabindranath Tagore", "Sarojini Naidu", "Subhas Chandra Bose"],
        answer: "Rabindranath Tagore"
    }
];
const scienceQuestions = [
    {
        question: "Which planet is closest to the Sun?",
        options: ["Mercury", "Venus", "Earth", "Mars"],
        answer: "Mercury"
    },
    {
        question: "What is the chemical symbol for Gold?",
        options: ["Ag", "Au", "Gd", "Go"],
        answer: "Au"
    },
    {
        question: "Which organ purifies blood in the human body?",
        options: ["Liver", "Kidney", "Heart", "Lungs"],
        answer: "Kidney"
    },
    {
        question: "What gas do humans exhale when they breathe out?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
        answer: "Carbon Dioxide"
    },
    {
        question: "What part of the plant conducts photosynthesis?",
        options: ["Root", "Stem", "Leaf", "Flower"],
        answer: "Leaf"
    },
    {
        question: "What is the speed of light?",
        options: ["3 × 10^6 m/s", "3 × 10^7 m/s", "3 × 10^8 m/s", "3 × 10^9 m/s"],
        answer: "3 × 10^8 m/s"
    },
    {
        question: "Which vitamin is produced when the skin is exposed to sunlight?",
        options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
        answer: "Vitamin D"
    },
    {
        question: "Who proposed the theory of relativity?",
        options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Niels Bohr"],
        answer: "Albert Einstein"
    },
    {
        question: "What is the powerhouse of the cell?",
        options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"],
        answer: "Mitochondria"
    },
    {
        question: "Which gas is essential for breathing?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"],
        answer: "Oxygen"
    }
];
const mathematicsQuestions = [
    {
        question: "What is the square root of 144?",
        options: ["10", "11", "12", "13"],
        answer: "12"
    },
    {
        question: "What is 15 × 6?",
        options: ["80", "85", "90", "95"],
        answer: "90"
    },
    {
        question: "What is 7 squared?",
        options: ["14", "28", "49", "56"],
        answer: "49"
    },
    {
        question: "The sum of angles in a triangle is?",
        options: ["90°", "120°", "180°", "360°"],
        answer: "180°"
    },
    {
        question: "What is the value of π (pi) up to 2 decimal places?",
        options: ["3.12", "3.14", "3.16", "3.18"],
        answer: "3.14"
    },
    {
        question: "What is 100 divided by 4?",
        options: ["20", "25", "30", "40"],
        answer: "25"
    },
    {
        question: "If x = 5, what is the value of 2x + 3?",
        options: ["10", "11", "12", "13"],
        answer: "13"
    },
    {
        question: "What is 9 × 8?",
        options: ["64", "72", "81", "98"],
        answer: "72"
    },
    {
        question: "Which is the only even prime number?",
        options: ["0", "1", "2", "4"],
        answer: "2"
    },
    {
        question: "What is the perimeter of a square with side 6 cm?",
        options: ["12 cm", "18 cm", "24 cm", "36 cm"],
        answer: "24 cm"
    }
];
const randomQuestions = [
    {
        question: "Who is known as the 'Father of the Indian Constitution'?",
        options: ["Mahatma Gandhi", "B. R. Ambedkar", "Jawaharlal Nehru", "Rajendra Prasad"],
        answer: "B. R. Ambedkar"
    },
    {
        question: "Which planet is known as the 'Red Planet'?",
        options: ["Earth", "Venus", "Mars", "Jupiter"],
        answer: "Mars"
    },
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Paris", "Madrid", "Rome"],
        answer: "Paris"
    },
    {
        question: "What is H2O commonly known as?",
        options: ["Salt", "Water", "Hydrogen", "Oxygen"],
        answer: "Water"
    },
    {
        question: "Who invented the light bulb?",
        options: ["Nikola Tesla", "Thomas Edison", "Alexander Graham Bell", "Albert Einstein"],
        answer: "Thomas Edison"
    },
    {
        question: "The Pythagoras Theorem applies to which type of triangle?",
        options: ["Equilateral Triangle", "Isosceles Triangle", "Right-angled Triangle", "Scalene Triangle"],
        answer: "Right-angled Triangle"
    },
    {
        question: "Which is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        answer: "2"
    },
    {
        question: "Who was the first person to step on the Moon?",
        options: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "Michael Collins"],
        answer: "Neil Armstrong"
    },
    {
        question: "Which gas is most abundant in Earth’s atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        answer: "Nitrogen"
    },
    {
        question: "What is the value of π (pi) approximately?",
        options: ["2.14", "3.14", "3.41", "4.13"],
        answer: "3.14"
    }
];


let currentIndex = 0;
let score = 0;

function quizFuntion(value) {
    if (value == "history") {
        questionsArray = indianHistoryQuiz
    }
    else if (value == "GENERAL") {
        questionsArray = generalKnowledgeQuestions
    }
    else if (value == "science") {
        questionsArray = scienceQuestions;
    }
    else if(value == "maths") {
        questionsArray = mathematicsQuestions
    }
    else{
        questionsArray = randomQuestions
    }
    document.querySelector("body").innerHTML = `<div class="quiz-main-container">
    <div class="quiz-container">
    <div class="logo">  
    <img src="https://surjeet-quizapp.netlify.app/img/science%20(5).jpg"   class="logoImage"/>
<p class="logo-text-options">    LOGO</p></div>

    <h2 id="question">Question will appear here</h2>

    <div class="options">
      <button class="option"></button>
      <button class="option"></button>
      <button class="option"></button>
      <button class="option"></button>
      <h3 class="alert"> </h3>

    <button id="nextBtn">Next</button>
    </div>
    
  </div>
    </div>`

    const questionEl = document.querySelector("#question");
    const optionEls = document.querySelectorAll(".option");
    const nextBtn = document.querySelector("#nextBtn");
    var questionsArray = questionsArray;
    let declarationH = document.querySelector(".alert");
    declarationH.style.display = "none"
    const optionBtn = document.querySelectorAll(".option");
    function loadQuestion(index) {
        let q = questionsArray[index];
        console.log(questionEl),
            questionEl.innerText = q.question;
        optionEls.forEach((btn, i) => {
            btn.innerText = q.options[i];
            btn.value = q.options[i];
        });
    }

    // initial load

    loadQuestion(currentIndex);
    nextBtn.addEventListener("click", () => {
        optionBtn.forEach(btn => {
            btn.removeAttribute("disabled")
        })
        declarationH.innerText = "";
        declarationH.style.display = "none";
        currentIndex++;
        if (currentIndex < questionsArray.length) {
            loadQuestion(currentIndex);
        } else {

            const container = document.querySelector(".quiz-container");
            container.innerHTML = ` <div class="end-quiz-screen">
      <div class="end-quiz-image-wrap">
        <img src="./images/quiz-end.jpg" alt="celebration" class="end-quiz-image" />
      </div>

      <h2 class="end-quiz-title">QUIZ Completed</h2>
      <p class="end-quiz-score">
        Your Final Score is : <span class="end-quiz-score-value">${score}/10</span>
      </p>

      <button class="end-quiz-home-btn">Go To Home</button>
    </div>
  `;

            questionEl.style.display = "none"
            optionEls.forEach(btn => (btn.style.display = "none"));
            nextBtn.style.display = "none";
            // add click handler for Go To Home
            const homeBtn = document.querySelector(".end-quiz-home-btn");
            homeBtn.addEventListener("click", () => {
                // change to your home logic — example: reload or navigate
                // location.href = '/'; // uncomment if you want to go to homepage
                // or simply restart quiz
                window.location.reload();
            });

        }
    });



    optionBtn.forEach(btn => {
        // console.log(btn)
        btn.addEventListener("click", (event) => {
            console.log(event.target.innerText == questionsArray[currentIndex].answer)
            if (event.target.innerText == questionsArray[currentIndex].answer) {
                declarationH.style.display = "block";
                declarationH.style.color = "#00FF00"
                declarationH.innerText = "Correct Answer!"
                score += 1;
            }
            else {
                declarationH.style.display = "block";
                declarationH.style.color = "#9e0000"
                declarationH.innerText = "Wrong Answer!!"
            }
            // console.log(score)
            optionBtn.forEach(btn => {
                btn.setAttribute("disabled", "disabled")
            })
        });

    });
}

// add click handler for Go To Home