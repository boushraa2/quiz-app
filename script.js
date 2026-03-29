const questions=[
    {
        question :"Which Italian dessert is made with coffee, biscuits, and mascarpone cream?",
        answers:[
            { Text:"Cheesecake",correct:false },
            { Text:"Tiramisu",correct: true},
            { Text:"Brownies",correct: false},
            { Text:"Donuts",correct: false},
        ]
    },
    {
        question :"Which colorful French dessert is made of two small round cookies with a filling in the middle?",
        answers:[
            { Text:"Cookies",correct:false },
            { Text:" Waffles",correct: false},
            { Text:"Macarons",correct: true},
            { Text:" Crepes",correct: false},
        ]
    },
    {
        question :"Which dessert is usually made with cream cheese and placed on a biscuit base?",
        answers:[
            { Text:"Brownies",correct:false },
            { Text:"Cheesecake",correct: true},
            { Text:"Muffins",correct: false},
            { Text:"Pancakes",correct: false},
        ]
    },
    {
        question :"Which famous American dessert is made with chocolate and usually cut into square pieces?",
        answers:[
            { Text:"Brownies",correct:true },
            { Text:"Donuts",correct: false},
            { Text:"Macarons",correct: false},
            { Text:" Milkshake",correct: false},
        ]
    }
];
const questionElement=document.getElementById("question");
const answerButtons=document.getElementById("answer-buttons");
const nextButton=document.getElementById("next-btn");

let correntQuestionIndex=0;
let score=0;

function startQuiz(){
    correntQuestionIndex=0;
    score=0;
    nextButton.innerHTML="next";
    showQuestion();
}
function showQuestion(){
    resetState();
    let correntQuestion=questions[correntQuestionIndex];
    let questionNo=correntQuestionIndex+1;
    questionElement.innerHTML=questionNo+". "+correntQuestion.question;

    correntQuestion.answers.forEach(answer=>{
        const button = document.createElement("button");
        button.innerHTML=answer.Text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct=answer.correct;
        }
        button.addEventListener("click",selectAnswer);
    });

}

function resetState(){
    nextButton.style.display= "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn=e.target;
    const isCorrect=selectedBtn.dataset.correct==="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button=>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }
        button.disabled=true;
    });
    nextButton.style.display="block";
}

function showScore(){
    resetState();
    questionElement.innerHTML=`you scored ${score} aut of ${questions.length}!`;
    nextButton.innerHTML="play again";
    nextButton.style.display="block";
}

function handleNextButten(){
    correntQuestionIndex++;
    if(correntQuestionIndex<questions.length){
        showQuestion();
    }
    else{
        showScore();
    }
}

nextButton.addEventListener("click",()=>{
    if(correntQuestionIndex<questions.length){
        handleNextButten();
    }
    else{
        startQuiz();
    }
});
startQuiz();
