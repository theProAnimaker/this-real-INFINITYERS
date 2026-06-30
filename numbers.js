const numberImages = [
"num0.png",
"num1.png",
"num2.png",
"num3.png",
"num4.png",
"num5.png",
"num6.png",
"num7.png",
"num8.png",
"num9.png"
];

function setVoteNumber(number){

number = Number(number);

if(isNaN(number)){
number = 0;
}

if(number < 0){
number = 0;
}

if(number > 9){
number = number % 10;
}

document.getElementById("voteNumber").src = numberImages[number];

}

function addVote(){

votes++;

localStorage.setItem("votes", votes);

setVoteNumber(votes);

}

window.onload = function(){

let savedVotes = localStorage.getItem("votes");

if(savedVotes == null){

savedVotes = 0;

}

votes = Number(savedVotes);

setVoteNumber(votes);

}