/* =========================
   GLOBAL VARIABLES
========================= */

let interactions = {
pause:0,
replay:0,
skip:0,
quizWrong:0
};

let videosWatched = 0;

/* =========================
   QUESTION BANK
========================= */

let questionBank = [

{
question:"What is Machine Learning?",
options:[
"A cooking technique",
"Systems learn from data",
"A database",
"Hardware"
],
answer:1
},

{
question:"Training data is used to?",
options:[
"Train models",
"Power computers",
"Store files",
"Run operating systems"
],
answer:0
},

{
question:"Which is an AI application?",
options:[
"Image recognition",
"Typing",
"Printing",
"Mouse click"
],
answer:0
}

];

/* =========================
   LOGIN / SIGNUP
========================= */

function showSignup(){

document.getElementById("loginPage").style.display="none";
document.getElementById("signupPage").style.display="flex";

}

function showLogin(){

document.getElementById("signupPage").style.display="none";
document.getElementById("loginPage").style.display="flex";

}

function signup(){

let email=document.getElementById("signupEmail").value;
let password=document.getElementById("signupPassword").value;

localStorage.setItem("email",email);
localStorage.setItem("password",password);

alert("Signup successful!");

showLogin();

}

function login(){

let email=document.getElementById("loginEmail").value;
let password=document.getElementById("loginPassword").value;

if(email===localStorage.getItem("email") &&
password===localStorage.getItem("password")){

document.getElementById("loginPage").style.display="none";
document.getElementById("appPage").style.display="block";

let name=email.split("@")[0];

document.getElementById("userName").innerText="👤 "+name;
document.getElementById("welcomeText").innerText="Welcome back, "+name+"!";

showPage("learn");

}
else{

alert("Invalid login");

}

}

function logout(){

location.reload();

}

/* =========================
   PAGE NAVIGATION
========================= */

function showPage(page){

document.querySelectorAll(".page").forEach(p=>{
p.style.display="none";
});

document.getElementById(page).style.display="block";

if(page==="quiz"){
generateQuiz();
}

}

/* =========================
   VIDEO FUNCTIONS
========================= */

let video = document.getElementById("video");

if(video){

video.addEventListener("ended",function(){

videosWatched++;

document.getElementById("videoCount").innerText=videosWatched;

});

/* PROGRESS BAR DYNAMIC UPDATE */

video.addEventListener("timeupdate",function(){

let progress = (video.currentTime / video.duration) * 100;

document.querySelector(".progress-fill").style.width = progress + "%";

});
}

/* =========================
   VIDEO INTERACTIONS
========================= */

function pauseVideo(){

video.pause();

interactions.pause++;

recordDifficulty(video.currentTime);

}

function replayVideo(){

video.currentTime=0;
video.play();

interactions.replay++;

recordDifficulty(video.currentTime);

}

function skipVideo(){

video.currentTime+=10;

interactions.skip++;

}

/* =========================
   HEATMAP
========================= */

function recordDifficulty(time){

let duration=video.duration;

if(!duration) return;

let position=(time/duration)*100;

let marker=document.createElement("div");

marker.className="heatmap-marker";

marker.style.left=position+"%";

document.getElementById("heatmapBar").appendChild(marker);

}
/* =========================
   AWS AI ANALYSIS FUNCTION
========================= */
async function analyzeLearning(text){

const apiURL = "https://t3chg1kdua.execute-api.ap-south-1.amazonaws.com/prod/analyze";

let response = await fetch(apiURL,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
text:text
})
});

let data = await response.json();

console.log("AI Sentiment:",data.sentiment);
alert("AI Sentiment: " + data.sentiment);

}
/* =========================
   QUIZ GENERATION
========================= */

function generateQuiz(){

let container=document.getElementById("quizContainer");

container.innerHTML="";

questionBank.forEach((q,i)=>{

let html=`<p>${q.question}</p>`;

q.options.forEach((opt,j)=>{

html+=`
<label>
<input type="radio" name="q${i}" value="${j}">
${opt}
</label><br>
`;

});

container.innerHTML+=html+"<br>";

});

}

/* =========================
   QUIZ SUBMISSION
========================= */

function submitQuiz(){

let correct=0;

questionBank.forEach((q,i)=>{

let selected=document.querySelector(`input[name="q${i}"]:checked`);

if(selected && parseInt(selected.value)===q.answer){
correct++;
}

});

let accuracy=Math.round((correct/questionBank.length)*100);

document.getElementById("accuracyValue").innerText=accuracy+"%";

interactions.quizWrong=questionBank.length-correct;
if(accuracy < 60){

analyzeLearning("Student is confused about machine learning concepts");

}else{

analyzeLearning("Student understands machine learning concepts");

}

/* =========================
   UPDATE REPORT DATA
========================= */

document.getElementById("pauseCount").innerText=interactions.pause;
document.getElementById("replayCount").innerText=interactions.replay;
document.getElementById("skipCount").innerText=interactions.skip;
document.getElementById("quizCount").innerText=interactions.quizWrong;

/* =========================
   DIFFICULTY ANALYSIS
========================= */

let difficult=Math.floor(interactions.replay/2);

document.getElementById("difficultySections").innerText=difficult;

let difficultyScore=interactions.replay*10 + interactions.quizWrong*20;

if(difficultyScore>40){

document.getElementById("difficultyFill").style.width="80%";

document.getElementById("aiInsight").innerText =
"AI Insight: Student struggling with Machine Learning fundamentals. Recommending simplified explanation, visual examples, and additional practice quiz.";
}
else{

document.getElementById("difficultyFill").style.width="30%";

document.getElementById("aiInsight").innerText =
"AI Insight: Student shows moderate understanding of the topic. Recommending quick revision and a short practice quiz to reinforce key Machine Learning concepts.";

}

/* =========================
   MICRO LESSONS
========================= */

generateMicroLessons(difficultyScore);

showPage("report");

/* =========================
   CHART
========================= */

let ctx=document.getElementById("chart");

if(ctx){

new Chart(ctx,{

type:"bar",

data:{
labels:["Pause","Replay","Skip","Quiz Errors"],
datasets:[{
label:"Learner Behaviour",
data:[
interactions.pause,
interactions.replay,
interactions.skip,
interactions.quizWrong
],
backgroundColor:"#3b82f6"
}]
}

});

}

}

/* =========================
   MICRO LEARNING
========================= */

function generateMicroLessons(diff){

let container=document.getElementById("microLessons");

container.innerHTML="";

if(diff>40){

container.innerHTML+=`
<div class="micro-card">
<h4>Simplified Explanation</h4>
<p>Concept breakdown</p>
</div>`;

container.innerHTML+=`
<div class="micro-card">
<h4>Visual Example</h4>
<p>Step-by-step example</p>
</div>`;

container.innerHTML+=`
<div class="micro-card">
<h4>Practice Quiz</h4>
<p>Reinforcement questions</p>
</div>`;

}
else{

container.innerHTML+=`
<div class="micro-card">
<h4>Advanced Topic</h4>
<p>Explore deeper concepts</p>
</div>`;

container.innerHTML+=`
<div class="micro-card">
<h4>Case Study</h4>
<p>Real-world application</p>
</div>`;

}

}

/* =========================
   AI COACH
========================= */

function toggleCoach(){

document.getElementById("coachBox").style.display="block";

}

function closeCoach(){

document.getElementById("coachBox").style.display="none";

}
