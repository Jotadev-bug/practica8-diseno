$(function(){
  const animals=[
    ['Zorro','🦊'],
    ['Oso','🐻'],
    ['Panda','🐼'],
    ['Gato','🐱'],
    ['Koala','🐨'],
    ['Conejo','🐰']
  ];

  function setTheme(color){
    document.documentElement.style.setProperty('--theme',color);
  }

  function card(index){
    return $('<article>').addClass('animal-card').attr('data-animal',index).html(`
      <div class="animal-image">${animals[index][1]}</div>
      <div class="animal-name">${animals[index][0]}</div>
      <div class="card-actions">
        <button type="button" class="change">Cambiar</button>
        <button type="button" class="delete">Borrar</button>
      </div>`);
  }

  function reset(){
    const grid=$('#elements').empty();
    animals.forEach((animal,index)=>grid.append(card(index)));
  }

  $('#changeColor').on('click',()=>setTheme($('#colorPicker').val()));
  $('#colorPicker').on('input',function(){setTheme($(this).val())});
  $('#addAnimal').on('click',()=>$('#elements').append(card(Math.floor(Math.random()*animals.length))));
  $('#resetAnimals').on('click',reset);

  $('#elements').on('click','.change',function(){
    const element=$(this).closest('.animal-card');
    const current=Number(element.attr('data-animal'));
    let next=current;
    while(next===current)next=Math.floor(Math.random()*animals.length);
    element.attr('data-animal',next);
    element.find('.animal-image').text(animals[next][1]);
    element.find('.animal-name').text(animals[next][0]);
  });

  $('#elements').on('click','.delete',function(){
    $(this).closest('.animal-card').remove();
  });

  reset();
});
