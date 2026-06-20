let i=0,score=0,time=15,intv,name='',elapsed=0;
function startQuiz(){name=document.getElementById('name').value.trim();if(!name){alert('Enter name');return;}
start.classList.add('hidden');quiz.classList.remove('hidden');show();}
function show(){clearInterval(intv);time=15;timer.textContent=time;
qno.textContent=`Question ${i+1}/${questions.length}`;fill.style.width=((i)/questions.length*100)+'%';
question.textContent=questions[i].question;options.innerHTML='';
questions[i].options.forEach((o,idx)=>{let b=document.createElement('button');b.className='option';b.textContent=o;b.onclick=()=>ans(idx);options.appendChild(b);});
intv=setInterval(()=>{time--;elapsed++;timer.textContent=time;if(time<=0)next();},1000);}
function ans(x){if(x===questions[i].answer)score++;next();}
function next(){clearInterval(intv);i++;if(i<questions.length)show();else finish();}
function finish(){quiz.classList.add('hidden');result.classList.remove('hidden');
greet.textContent='Well done, '+name;scoreEl=document.getElementById('score');scoreEl.textContent=`Score: ${score}/${questions.length}`;
let lb=JSON.parse(localStorage.getItem('lb')||'[]');lb.push({name,score,time:elapsed});
lb.sort((a,b)=>b.score-a.score||a.time-b.time);localStorage.setItem('lb',JSON.stringify(lb));
board.innerHTML='';lb.forEach((r,idx)=>board.innerHTML+=`<tr><td>${idx+1}</td><td>${r.name}</td><td>${r.score}</td><td>${r.time}</td></tr>`);}
