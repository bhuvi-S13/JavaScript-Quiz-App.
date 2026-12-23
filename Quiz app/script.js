const ques =[
    {
        question:"Which Keyword is used to create a generator ?",
        answer:[
        {text: "return", correct: false},
        {text: "yield", correct: true},
        {text: "str", correct: false},
        {text: "bool", correct: false},
        ]
        

    },
    {
        question:"Which module is used for shallow and deep copying ?",
        answer:[
            {text: "os", correct:false},
            {text: "sys",correct:false},
            {text: "copy", correct:true},
            {text: "math",correct:false},
        ]
    },
    {
        question:"What is *args collect ?",
        answer:[
            {text:"Dictionary", correct:false},
            {text: "Tuple", correct:true},
            {text:"List", correct:false},
            {text: "Set", correct:false},
        ]

    },
    {
         question:"What is *kwargs collect ?",
        answer:[
            {text:"Tuple", correct:false},
            {text: "Set", correct:false},
            {text:"List", correct:false},
            {text: "Dictionary", correct:true},
        ]

    },
    {
         question:"Which is immutable ?",
        answer:[
            {text: "Set", correct:false},
            {text:"Tuple", correct:true},
            {text:"List", correct:false},
            {text: "Dictionary", correct:false},
        ]
        
    },
    {
         question:"What is the output of 'len({1,2,2,3})' ?",
        answer:[
            {text: "4", correct:false},
            {text:"3", correct:true},
            {text:"2", correct:false},
            {text: "false", correct:false},
        ]
        
    },
    {
        question:"What is the output of 'type(10)' ?",
        answer:[
            {text: "float", correct:false},
            {text:"str", correct:false},
            {text:"int", correct:true},
            {text: "bool", correct:false},
        ]

    },
];
const question = document.getElementById("question");
const answer_button = document.getElementById("answer-button");
const next_btn = document.getElementById("next-btn");
let currentQuestionIndex =0;
let score = 0;
function startQuiz(){
    currentQuestionIndex =0;
    score=0;
    next_btn.innerHTML="Next";
    showQuestion();

}
function showQuestion(){
    resetState();
    let currentQuestion = ques[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    question.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answer.forEach(ans => {
         const button = document.createElement("button");
         button.innerHTML = ans.text;
         button.classList.add("btn");
         answer_button.appendChild(button);
         if(ans.correct){
            button.dataset.correct = ans.correct;
         }
         button.addEventListener("click",selectAnswer);

    });
}
function resetState(){
    next_btn.style.display = "none";
    while(answer_button.firstChild){
        answer_button.removeChild(answer_button.firstChild);
    }
}
    function selectAnswer(e){
        const selectbtn = e.target;
        const iscorrect = selectbtn.dataset.correct === "true";
        if(iscorrect){
            selectbtn.classList.add("correct");
            score ++;
        }else{
            selectbtn.classList.add("incorrect");
        }
        Array.from(answer_button.children).forEach(button =>{
            if(button.dataset.correct === "true"){
                button.classList.add("correct")
            }
            button.disabled = true;

        });
        next_btn.style.display = "block";
}
function showscore(){
    resetState();
    question.innerHTML= `you scored ${score} out of ${ques.length}`;
    next_btn.innerHTML = "Play Again";
    next_btn.style.display = "block";
}
function handlenextbutton(){
    currentQuestionIndex++;

    if(currentQuestionIndex < ques.length){
        showQuestion();
    }
    else{
        showscore();
    }
}

next_btn.addEventListener("click", ()=>{
    if(currentQuestionIndex < ques.length){
       handlenextbutton();
    }
    else{
        startQuiz();
    }
});
startQuiz();
 


    
