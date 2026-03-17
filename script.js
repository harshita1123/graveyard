let ideas = JSON.parse(localStorage.getItem("ideas")) || [];

function addIdea(){

let title = titleInput();
let desc = descInput();
let reason = reasonInput();

if(!title || !desc || !reason){
alert("Fill all fields");
return;
}

ideas.unshift({
title, desc, reason,
votes:0,
comments:[]
});

save();
displayIdeas();
}

function titleInput(){ return document.getElementById("title").value; }
function descInput(){ return document.getElementById("desc").value; }
function reasonInput(){ return document.getElementById("reason").value; }

function save(){
localStorage.setItem("ideas", JSON.stringify(ideas));
}

function displayIdeas(){

let html="";

ideas.forEach((i,index)=>{

html+=`
<div class="card">

<h3>${i.title}</h3>

<p>${i.desc}</p>

<p><b>Failure:</b> ${i.reason}</p>

<p class="vote">👍 ${i.votes}</p>

<button onclick="upvote(${index})">👍</button>

<button onclick="aiSuggest('${i.title}','${i.reason}')">🤖 Fix Idea</button>

<br><br>

<input id="c${index}" placeholder="Comment...">
<button onclick="addComment(${index})">Post</button>

<div>
${i.comments.map(c=>`<div class="comment">${c}</div>`).join("")}
</div>

</div>
`;
});

document.getElementById("ideas").innerHTML = html;
}

function upvote(i){
ideas[i].votes++;
save();
displayIdeas();
}

function addComment(i){

let c = document.getElementById("c"+i).value;

if(c){
ideas[i].comments.push(c);
save();
displayIdeas();
}
}

function searchIdeas(){

let val = document.getElementById("search").value.toLowerCase();

let filtered = ideas.filter(i => 
i.title.toLowerCase().includes(val)
);

let html="";

filtered.forEach(i=>{
html+=`
<div class="card">
<h3>${i.title}</h3>
<p>${i.desc}</p>
</div>
`;
});

document.getElementById("ideas").innerHTML = html;
}

function aiSuggest(title, reason){

let suggestion = "Improve marketing & validate with real users.";

if(reason.includes("fund")){
suggestion="Try crowdfunding or reduce initial cost.";
}
else if(reason.includes("marketing")){
suggestion="Use social media & influencers.";
}
else if(reason.includes("idea")){
suggestion="Refine idea with MVP testing.";
}

alert("AI Suggestion for "+title+":\n\n"+suggestion);
}

function toggleMode(){
document.body.classList.toggle("dark");
}

displayIdeas();