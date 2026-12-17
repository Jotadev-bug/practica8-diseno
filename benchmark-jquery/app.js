$(function(){
  let state='ready',timer=null,start=0,best=Infinity;

  function setState(name){$('#benchmark').attr('class','benchmark state-'+name)}

  function waiting(){
    state='waiting';
    setState('wait');
    $('#title').text('Espera...');
    $('#message').text('No pulses todavía.');
    $('#record').hide();
    timer=setTimeout(()=>{
      state='red';
      setState('red');
      $('#title').text('¡Ahora!');
      $('#message').text('Pulsa lo más rápido que puedas');
      start=performance.now();
    },900+Math.random()*3000);
  }

  function fail(){
    clearTimeout(timer);
    state='ready';
    setState('ready');
    $('#title').text('Demasiado pronto');
    $('#message').text('Pulsa para intentarlo de nuevo.');
    $('#record').hide();
  }

  function result(){
    const ms=Math.round(performance.now()-start);
    state='ready';
    setState('result');
    $('#title').text(ms+' ms');
    $('#message').text(ms<200?'¡Reacción excepcional!':ms<300?'¡Muy buena reacción!':'Puedes intentarlo otra vez');
    if(ms<best){best=ms;$('#record').text('Nuevo mejor: '+ms+' ms')}
    else $('#record').text('Mejor marca: '+best+' ms');
    $('#record').show();
  }

  $('#benchmark').on('click',function(){
    if(state==='ready')waiting();
    else if(state==='waiting')fail();
    else if(state==='red')result();
  });
});
