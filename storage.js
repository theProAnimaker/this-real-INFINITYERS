function showFinalMessage(){

document.getElementById("confirmWindow").style.display="none";

const dark=document.createElement("div");

dark.id="darkBackground";

dark.style.position="fixed";
dark.style.top="0";
dark.style.left="0";
dark.style.width="100%";
dark.style.height="100%";
dark.style.background="rgba(0,0,0,0.65)";
dark.style.zIndex="9998";

document.body.appendChild(dark);

const final=document.createElement("img");

final.src="finalMesiga.png";

final.style.position="fixed";
final.style.left="50%";
final.style.top="50%";
final.style.transform="translate(-50%,-50%)";
final.style.width="min(90vw,700px)";
final.style.zIndex="9999";

document.body.appendChild(final);

disableVoting();

}

function saveVote(contestant){

localStorage.setItem("alreadyVoted","true");

localStorage.setItem("votedContestant",contestant);

}

function hasAlreadyVoted(){

return localStorage.getItem("alreadyVoted")=="true";

}

function getVotedContestant(){

return localStorage.getItem("votedContestant");

}

window.addEventListener("load",function(){

if(hasAlreadyVoted()){

disableVoting();

}

});