const animals=[
  {name:'Zorro',emoji:'🦊'},
  {name:'Oso',emoji:'🐻'},
  {name:'Panda',emoji:'🐼'},
  {name:'Gato',emoji:'🐱'},
  {name:'Koala',emoji:'🐨'},
  {name:'Conejo',emoji:'🐰'}
];

const grid=document.getElementById('elements');

function setTheme(color){
  document.documentElement.style.setProperty('--theme',color);
}

function card(animalIndex){
  const element=document.createElement('article');
  element.className='animal-card';
  element.dataset.animal=animalIndex;
  element.innerHTML=`
    <div class="animal-image">${animals[animalIndex].emoji}</div>
    <div class="animal-name">${animals[animalIndex].name}</div>
    <div class="card-actions">
      <button type="button" class="change">Cambiar</button>
      <button type="button" class="delete">Borrar</button>
    </div>`;
  return element;
}

function reset(){
  grid.innerHTML='';
  animals.forEach((animal,index)=>grid.appendChild(card(index)));
}

grid.addEventListener('click',event=>{
  const element=event.target.closest('.animal-card');
  if(!element)return;

  if(event.target.matches('.change')){
    const current=Number(element.dataset.animal);
    let next=current;
    while(next===current)next=Math.floor(Math.random()*animals.length);
    element.dataset.animal=next;
    element.querySelector('.animal-image').textContent=animals[next].emoji;
    element.querySelector('.animal-name').textContent=animals[next].name;
  }

  if(event.target.matches('.delete'))element.remove();
});

document.getElementById('changeColor').addEventListener('click',()=>{
  setTheme(document.getElementById('colorPicker').value);
});

document.getElementById('colorPicker').addEventListener('input',event=>setTheme(event.target.value));

document.getElementById('addAnimal').addEventListener('click',()=>{
  grid.appendChild(card(Math.floor(Math.random()*animals.length)));
});

document.getElementById('resetAnimals').addEventListener('click',reset);
reset();
