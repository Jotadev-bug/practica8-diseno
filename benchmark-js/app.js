const screen=document.getElementById('benchmark');
const title=document.getElementById('title');
const message=document.getElementById('message');
const record=document.getElementById('record');
let state='ready',timer=null,start=0,best=Infinity;

function setState(name){screen.className='benchmark state-'+name}

function waiting(){
  state='waiting';
  setState('wait');
  title.textContent='Espera...';
  message.textContent='No pulses todavía.';
  record.hidden=true;
  timer=setTimeout(()=>{
    state='red';
    setState('red');
    title.textContent='¡Ahora!';
    message.textContent='Pulsa lo más rápido que puedas';
    start=performance.now();
  },900+Math.random()*3000);
}

function fail(){
  clearTimeout(timer);
  state='ready';
  setState('ready');
  title.textContent='Demasiado pronto';
  message.textContent='Pulsa para intentarlo de nuevo.';
  record.hidden=true;
}

function result(){
  const ms=Math.round(performance.now()-start);
  state='ready';
  setState('result');
  title.textContent=ms+' ms';
  message.textContent=ms<200?'¡Reacción excepcional!':ms<300?'¡Muy buena reacción!':'Puedes intentarlo otra vez';
  record.hidden=false;
  if(ms<best){best=ms;record.textContent='Nuevo mejor: '+ms+' ms'}
  else record.textContent='Mejor marca: '+best+' ms';
}

screen.addEventListener('click',()=>{
  if(state==='ready')waiting();
  else if(state==='waiting')fail();
  else if(state==='red')result();
});
