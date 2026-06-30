let selectedContestant = "";
let deniedOnce = false;

const voteImages = [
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

let votes = Number(localStorage.getItem("votes"));

if(isNaN(votes)){
    votes = 0;
}

updateVoteImage();

if(localStorage.getItem("alreadyVoted")=="true"){
    disableVoting();
}

function chooseContestant(name){

    if(localStorage.getItem("alreadyVoted")=="true"){
        return;
    }

    selectedContestant = name;

    document.getElementById("confirmWindow").style.display="flex";
}

function confirmVote(){

    if(localStorage.getItem("alreadyVoted")=="true"){
        return;
    }

    votes++;

    localStorage.setItem("votes",votes);

    localStorage.setItem("alreadyVoted","true");

    localStorage.setItem("votedContestant",selectedContestant);

    updateVoteImage();

    document.getElementById("confirmWindow").style.display="none";

    disableVoting();

}

function denyVote(){

    if(!deniedOnce){

        deniedOnce=true;

        document.getElementById("confirmWindow").style.display="none";

        selectedContestant="";

        return;

    }

    document.getElementById("confirmWindow").style.display="none";

}

function updateVoteImage(){

    let number = votes.toString();

    if(number.length>1){

        number=number[number.length-1];

    }

    document.getElementById("voteNumber").src=voteImages[Number(number)];

}

function disableVoting(){

    let buttons=document.querySelectorAll(".voteButton");

    buttons.forEach(function(button){

        button.style.opacity="0.45";

        button.style.pointerEvents="none";

    });

}