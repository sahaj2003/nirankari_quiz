const player = localStorage.getItem("playerName");

const score = localStorage.getItem("score");

document.getElementById("playerName").innerHTML=player;

document.getElementById("score").innerHTML=score;

let msg="";

if(score==50){

msg="🏆 Perfect Score!";

}

else if(score>=40){

msg="🌟 Excellent!";

}

else if(score>=30){

msg="👏 Very Good!";

}

else if(score>=20){

msg="😊 Good Attempt!";

}

else{

msg="💪 Keep Learning!";

}

document.getElementById("message").innerHTML=msg;

// Save Leaderboard

let leaderboard=JSON.parse(localStorage.getItem("leaderboard"))||[];

leaderboard.push({

name:player,

score:Number(score)

});

leaderboard.sort((a,b)=>b.score-a.score);

localStorage.setItem("leaderboard",JSON.stringify(leaderboard));

function playAgain(){

window.location.href="index.html";

}

function goLeaderboard(){

window.location.href="leaderboard.html";

}