const $ = id => document.getElementById(id);
let points = Number(localStorage.getItem('clampPoints') || 0);
let completed = Number(localStorage.getItem('clampCompleted') || 0);
let currentQuiz = null;

const english = [
  {letter:'A',word:'Apple',emoji:'🍎'},{letter:'B',word:'Ball',emoji:'⚽'},
  {letter:'C',word:'Cat',emoji:'🐱'},{letter:'D',word:'Dog',emoji:'🐶'},
  {letter:'E',word:'Elephant',emoji:'🐘'},{letter:'F',word:'Fish',emoji:'🐟'},
  {letter:'G',word:'Grapes',emoji:'🍇'},{letter:'H',word:'Hat',emoji:'🎩'},
  {letter:'I',word:'Ice cream',emoji:'🍦'},{letter:'J',word:'Juice',emoji:'🧃'},
  {letter:'K',word:'Kite',emoji:'🪁'},{letter:'L',word:'Lion',emoji:'🦁'},
  {letter:'M',word:'Mango',emoji:'🥭'},{letter:'N',word:'Nest',emoji:'🪺'},
  {letter:'O',word:'Orange',emoji:'🍊'},{letter:'P',word:'Parrot',emoji:'🦜'},
  {letter:'Q',word:'Queen',emoji:'👑'},{letter:'R',word:'Rabbit',emoji:'🐰'},
  {letter:'S',word:'Sun',emoji:'☀️'},{letter:'T',word:'Tiger',emoji:'🐯'},
  {letter:'U',word:'Umbrella',emoji:'☂️'},{letter:'V',word:'Van',emoji:'🚐'},
  {letter:'W',word:'Watch',emoji:'⌚'},{letter:'X',word:'Xylophone',emoji:'🎼'},
  {letter:'Y',word:'Yo-yo',emoji:'🪀'},{letter:'Z',word:'Zebra',emoji:'🦓'}
];
const telugu = [
  ['అ','అమ్మ','👩'],['ఆ','ఆవు','🐄'],['ఇ','ఇల్లు','🏠'],['ఈ','ఈగ','🪰'],
  ['ఉ','ఉడుత','🐿️'],['ఊ','ఊయల','🛝'],['ఋ','ఋషి','🧘'],['ఎ','ఎలుక','🐭'],
  ['ఏ','ఏనుగు','🐘'],['ఐ','ఐదు','5️⃣'],['ఒ','ఒంటె','🐪'],['ఓ','ఓడ','🚢'],['ఔ','ఔషధం','🌿']
];
const numberShapes = [
  ['1','🕯️','Candle'],['2','🦢','Swan'],['3','🐍','Snake'],['4','⛵','Sailboat'],
  ['5','🪝','Hook'],['6','🐘','Elephant trunk'],['7','🌈','Rainbow'],['8','⛄','Snowman'],
  ['9','🎈','Balloon'],['10','🔟','Ten']
];

function saveProgress(){
  localStorage.setItem('clampPoints',points);
  localStorage.setItem('clampCompleted',completed);
}
function award(){
  points += 1; completed += 1; saveProgress();
}
function goHome(){
  $('workspace').classList.add('hidden');
  $('home').classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
}
function openModule(name){
  $('home').classList.add('hidden');
  $('workspace').classList.remove('hidden');
  const box=$('moduleContent');
  const modules={english:englishModule,telugu:teluguModule,numbers:numbersModule,maths:mathsModule,quiz:quizModule,reading:readingModule,writing:writingModule,progress:progressModule};
  box.innerHTML='';
  modules[name](box);
  window.scrollTo({top:0,behavior:'smooth'});
}
function speak(text,lang='en-US'){
  if(!('speechSynthesis' in window)){alert('ఈ బ్రౌజర్‌లో వాయిస్ సదుపాయం లేదు.');return;}
  speechSynthesis.cancel();
  const msg=new SpeechSynthesisUtterance(text);
  msg.lang=lang;msg.rate=.82;speechSynthesis.speak(msg);
}
function englishModule(box){
  let index=0;
  box.innerHTML=`<h2>🔤 English Alphabet</h2><p class="center">అక్షరాన్ని చూడండి, పదాన్ని వినండి.</p>
  <div id="engCard" class="center"></div><div class="controls">
  <button class="secondary" id="prev">← Previous</button><button class="primary" id="hear">🔊 Listen</button><button class="secondary" id="next">Next →</button></div>
  <hr style="border:0;border-top:1px solid var(--line);margin:22px 0">
  <h3 class="center">Missing Letter</h3><p class="center">A, B, __, D — ఖాళీలో ఏ అక్షరం వస్తుంది?</p>
  <div class="answer-row"><input id="engAnswer" maxlength="1" placeholder="Type the letter"><button class="primary" id="checkEng">Check</button></div><div id="engFeedback" class="feedback"></div>`;
  const draw=()=>{const x=english[index];$('engCard').innerHTML=`<div class="big-letter">${x.letter}</div><div style="font-size:55px">${x.emoji}</div><div class="word">${x.word}</div><span class="pill">${index+1} / 26</span>`;};
  draw();
  $('prev').onclick=()=>{index=(index+25)%26;draw()};
  $('next').onclick=()=>{index=(index+1)%26;draw()};
  $('hear').onclick=()=>{let x=english[index];speak(x.letter+'. '+x.word)};
  $('checkEng').onclick=()=>{let v=$('engAnswer').value.trim().toUpperCase();let f=$('engFeedback');if(v==='C'){f.textContent='సరైన సమాధానం! 🌟';f.className='feedback good';award()}else{f.textContent='మళ్లీ ప్రయత్నించండి. సరైన అక్షరం C.';f.className='feedback bad'}};
}
function teluguModule(box){
  let index=0;
  box.innerHTML=`<h2>అ తెలుగు అక్షరాలు</h2><p class="center">అక్షరం, పదం, బొమ్మను చూడండి.</p><div id="telCard" class="center"></div>
  <div class="controls"><button class="secondary" id="telPrev">← Previous</button><button class="primary" id="telHear">🔊 వినండి</button><button class="secondary" id="telNext">Next →</button></div>
  <hr style="border:0;border-top:1px solid var(--line);margin:22px 0"><h3 class="center">తర్వాత ఏ అక్షరం?</h3>
  <div class="answer-row"><input id="telAnswer" placeholder="తర్వాతి అక్షరం" maxlength="2"><button class="primary" id="telCheck">Check</button></div><div id="telFeedback" class="feedback"></div>`;
  const draw=()=>{let x=telugu[index];$('telCard').innerHTML=`<div class="big-letter">${x[0]}</div><div style="font-size:54px">${x[2]}</div><div class="word">${x[1]}</div><span class="pill">${index+1} / ${telugu.length}</span>`};
  draw();
  $('telPrev').onclick=()=>{index=(index+telugu.length-1)%telugu.length;draw()};
  $('telNext').onclick=()=>{index=(index+1)%telugu.length;draw()};
  $('telHear').onclick=()=>speak(telugu[index][0]+'. '+telugu[index][1],'te-IN');
  $('telCheck').onclick=()=>{let expected=telugu[(index+1)%telugu.length][0];let ok=$('telAnswer').value.trim()===expected;feedback('telFeedback',ok,ok?'చాలా బాగుంది!':'మళ్లీ ప్రయత్నించండి. సమాధానం: '+expected);if(ok)award()};
}
function numbersModule(box){
  let index=0;
  box.innerHTML=`<h2>🔢 Numbers 1–10</h2><p class="center">సంఖ్యను ఆకారంతో గుర్తుంచుకోండి.</p><div id="numCard" class="center"></div>
  <div class="controls"><button class="secondary" id="numPrev">← Previous</button><button class="primary" id="numHear">🔊 Listen</button><button class="secondary" id="numNext">Next →</button></div>
  <hr style="border:0;border-top:1px solid var(--line);margin:22px 0"><h3 class="center">3 తర్వాత ఏ సంఖ్య?</h3>
  <div class="answer-row"><input id="numAnswer" type="number" placeholder="Your answer"><button class="primary" id="numCheck">Check</button></div><div id="numFeedback" class="feedback"></div>`;
  const draw=()=>{let x=numberShapes[index];$('numCard').innerHTML=`<div class="shape-number">${x[0]}</div><div style="font-size:65px">${x[1]}</div><div class="word">${x[2]}</div><span class="pill">${index+1} / 10</span>`};
  draw();
  $('numPrev').onclick=()=>{index=(index+9)%10;draw()};
  $('numNext').onclick=()=>{index=(index+1)%10;draw()};
  $('numHear').onclick=()=>speak(numberShapes[index][0]+' '+numberShapes[index][2]);
  $('numCheck').onclick=()=>{let ok=$('numAnswer').value.trim()==='4';feedback('numFeedback',ok,ok?'సరైన సమాధానం! 🎉':'మళ్లీ ప్రయత్నించండి. సమాధానం 4.');if(ok)award()};
}
function feedback(id,ok,msg){$(id).textContent=msg;$(id).className='feedback '+(ok?'good':'bad')}
function mathsModule(box){
  let a=2,b=3,op='+';
  box.innerHTML=`<h2>➕ Maths Practice</h2><p class="center">చిన్న లెక్కలు సాధన చేయండి.</p>
  <div class="center" style="font-size:48px;font-weight:800;color:var(--navy);margin:22px" id="mathQuestion"></div>
  <div class="answer-row"><input id="mathAnswer" type="number" placeholder="Answer"><button class="primary" id="mathCheck">Check</button><button class="secondary" id="mathNew">New Question</button></div><div id="mathFeedback" class="feedback"></div>
  <p class="center"><span class="pill">Addition</span> <span class="pill">Subtraction</span> <span class="pill">Multiplication</span></p>`;
  const newQ=()=>{op=['+','−','×'][Math.floor(Math.random()*3)];a=1+Math.floor(Math.random()*10);b=1+Math.floor(Math.random()*10);if(op==='−'&&b>a)[a,b]=[b,a];$('mathQuestion').textContent=`${a} ${op} ${b} = ?`;$('mathAnswer').value='';$('mathFeedback').textContent=''};
  const answer=()=>op==='+'?a+b:op==='−'?a-b:a*b;
  $('mathCheck').onclick=()=>{let ok=$('mathAnswer').value!==''&&Number($('mathAnswer').value)===answer();feedback('mathFeedback',ok,ok?'బాగా చేశారు! ⭐':'మళ్లీ ప్రయత్నించండి.');if(ok)award()};
  $('mathNew').onclick=newQ;newQ();
}
const quizQuestions=[
  {q:'A తర్వాత ఏ అక్షరం వస్తుంది?',opts:['B','D','Z','C'],a:'B'},
  {q:'5 తర్వాత ఏ సంఖ్య వస్తుంది?',opts:['3','4','6','8'],a:'6'},
  {q:'2 + 3 = ?',opts:['4','5','6','7'],a:'5'},
  {q:'ఆ తో ఏ పదం మొదలవుతుంది?',opts:['అమ్మ','ఆవు','ఇల్లు','ఉడుత'],a:'ఆవు'},
  {q:'10 − 4 = ?',opts:['5','6','7','8'],a:'6'}
];
function quizModule(box){
  const q=quizQuestions[Math.floor(Date.now()/86400000)%quizQuestions.length];
  box.innerHTML=`<h2>🧠 Daily Quiz</h2><p class="center">ఈరోజు చిన్న ప్రశ్నకు సమాధానం చెప్పండి.</p><div class="center"><span class="pill">Daily Challenge</span></div>
  <h3 class="center" style="margin-top:25px">${q.q}</h3><div class="choices">${q.opts.map(o=>`<button class="choice" data-answer="${o}">${o}</button>`).join('')}</div><div id="quizFeedback" class="feedback"></div>`;
  box.querySelectorAll('.choice').forEach(btn=>btn.onclick=()=>{let ok=btn.dataset.answer===q.a;feedback('quizFeedback',ok,ok?'అద్భుతం! సరైన సమాధానం 🎉':'మంచి ప్రయత్నం! సరైన సమాధానం: '+q.a);if(ok)award();box.querySelectorAll('.choice').forEach(b=>b.disabled=true)});
}
function readingModule(box){
  const sentence='The sun is bright. I like to read a book.';
  box.innerHTML=`<h2>🎤 Read Aloud</h2><p class="center">ముందుగా వాక్యాన్ని వినండి. తర్వాత మీరు చదవండి.</p>
  <div class="card center" style="background:#f5f9ff;font-size:23px;line-height:1.7">${sentence}</div>
  <div class="controls"><button class="primary" id="readListen">🔊 Listen</button><button class="secondary" id="readSpeak">🎙️ Read to check</button></div>
  <div id="readResult" class="feedback"></div>
  <div class="notice">గమనిక: మైక్రోఫోన్ అనుమతి అవసరం. ఈ సదుపాయం Chrome వంటి కొన్ని బ్రౌజర్లలో మాత్రమే పనిచేయవచ్చు. గుర్తించిన మాటల ఆధారంగా సరిపోల్చడం మాత్రమే జరుగుతుంది; ఉచ్చారణను పూర్తిగా అంచనా వేయదు.</div>`;
  $('readListen').onclick=()=>speak(sentence);
  $('readSpeak').onclick=()=>{
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){$('readResult').textContent='ఈ బ్రౌజర్‌లో Speech Recognition అందుబాటులో లేదు. Chromeలో ప్రయత్నించండి.';return;}
    const rec=new SR();rec.lang='en-US';rec.interimResults=false;rec.maxAlternatives=1;
    $('readResult').textContent='వింటున్నాను… ఇప్పుడు వాక్యాన్ని చదవండి.';
    rec.onresult=e=>{let heard=e.results[0][0].transcript;$('readResult').textContent='మీరు చదివింది: '+heard;};
    rec.onerror=()=>{$('readResult').textContent='వాయిస్ గుర్తించలేకపోయింది. మళ్లీ ప్రయత్నించండి.';};
    rec.start();
  };
}
function writingModule(box){
  box.innerHTML=`<h2>✍️ Writing Practice</h2><p class="center">ఈరోజు అక్షరాన్ని టైప్ చేయండి.</p>
  <div class="center"><div class="big-letter">B</div><div class="word">B for Ball ⚽</div></div>
  <div class="answer-row"><input id="writeAnswer" maxlength="20" placeholder="Type B"><button class="primary" id="writeCheck">Check</button></div><div id="writeFeedback" class="feedback"></div>
  <p class="center" style="color:var(--muted)">తర్వాతి వెర్షన్‌లో స్క్రీన్‌పై వేలితో అక్షరాలు రాసే సదుపాయం జోడించవచ్చు.</p>`;
  $('writeCheck').onclick=()=>{let ok=$('writeAnswer').value.trim().toUpperCase()==='B';feedback('writeFeedback',ok,ok?'చాలా బాగా రాశారు!':'మళ్లీ ప్రయత్నించండి. B అని టైప్ చేయండి.');if(ok)award()};
}
function progressModule(box){
  box.innerHTML=`<h2>🏆 My Progress</h2><div class="grid">
  <div class="card center"><div style="font-size:38px">⭐</div><h2>${points}</h2><p>Points earned</p></div>
  <div class="card center"><div style="font-size:38px">📘</div><h2>${completed}</h2><p>Correct answers</p></div></div>
  <p style="margin-top:22px">మీ అభ్యాస ప్రయాణం</p><div class="progress-track"><div class="progress-fill" style="width:${Math.min(points*5,100)}%"></div></div>
  <p class="center" style="color:var(--muted)">ప్రతిరోజూ సాధన చేస్తూ ముందుకు సాగండి!</p>`;
}
s
