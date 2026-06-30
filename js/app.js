const app=document.getElementById("app");

function random(list){

return list[Math.floor(Math.random()*list.length)];

}

function category(question){

question=question.toLowerCase();

for(const name in SECURITY){

const group=SECURITY[name];

for(const word of group.keywords){

if(question.includes(word)){

return group;

}

}

}

return null;

}

function build(question){

const group=category(question);

if(group){

return{

foundation:random(group.foundation),

mechanism:random(group.mechanism),

challenge:random(group.challenge)

};

}

return{

foundation:
"What concept should I understand before \""+question+"\"?",

mechanism:
"How does \""+question+"\" actually work?",

challenge:
"What assumption about \""+question+"\" should I question?"

};

}

app.innerHTML=`

<div class="panel">

<div class="title">

Curio

</div>

<div class="subtitle">

One Question In.<br>

Three Better Questions Out.

</div>

<textarea
id="question"
placeholder="Ask a cybersecurity question..."></textarea>

<button id="generate">

Generate

</button>

<div class="section">

<div class="heading">

Foundation

</div>

<button
class="card"
id="foundation">

Click Generate

</button>

</div>

<div class="section">

<div class="heading">

Mechanism

</div>

<button
class="card"
id="mechanism">

Click Generate

</button>

</div>

<div class="section">

<div class="heading">

Challenge

</div>

<button
class="card"
id="challenge">

Click Generate

</button>

</div>

<div class="footer">

Curio v0.6

</div>

</div>

`;

const input=document.getElementById("question");

const foundation=document.getElementById("foundation");

const mechanism=document.getElementById("mechanism");

const challenge=document.getElementById("challenge");

function run(){

const q=input.value.trim();

if(!q){

alert("Enter a question.");

return;

}

const result=build(q);

foundation.textContent=result.foundation;

mechanism.textContent=result.mechanism;

challenge.textContent=result.challenge;

}

document.getElementById("generate").onclick=run;

[foundation,mechanism,challenge].forEach(button=>{

button.onclick=()=>{

input.value=button.textContent;

run();

};

});
