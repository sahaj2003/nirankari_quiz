let leaderboard =
JSON.parse(localStorage.getItem("leaderboard")) || [];

const body =
document.getElementById("leaderboardBody");

leaderboard.forEach((player,index)=>{

let medal="";

if(index==0){

medal="🥇";

}

else if(index==1){

medal="🥈";

}

else if(index==2){

medal="🥉";

}

else{

medal=index+1;

}

body.innerHTML+=`

<tr>

<td>${medal}</td>

<td>${player.name}</td>

<td>${player.score}</td>

</tr>

`;

});

function goHome(){

window.location.href="index.html";

}

function resetLeaderboard(){

let password=
prompt("Enter Admin Password");

if(password==="nirankari2026"){

localStorage.removeItem("leaderboard");

location.reload();

}else{

alert("Wrong Password");

}

}