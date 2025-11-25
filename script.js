//trovare un elemento nel dom 

//getelementid

const divOne = document.getElementById('div1');
console.log(divOne);

//getElementsByClassName
const pCollection = document.getElementsByClassName ('hello');

const divCollection = document.getElementsByClassName ('world');
console.log(divCollection);

//getElementsByTagName
const tagCollection = document.getElementsByTagName ('p');
console.log(tagCollection);

//querySelector
const firstP = document.querySelector ('p');
console.log (firstP)

//querySelectorAll

const allPs = document.querySelectorAll ('p');
console.log (allPs)


const allWorld = document.querySelectorAll ('.world');
console.log (allWorld)


const divOneA = document.querySelector ('#div1');
console.log (divOneA)

// READING THE CONTENT

console.log(divOne.innerText);
console.log(divOne.textContent);
console.log(divOne.innerHTML);
console.log(divOne.outerHTML);
console.log(divOne.children);

//// WRITING THE CONTENT

//appendChild
const newP = document.createElement ('p');
divOne.appendChild(newP)

//TextNode

const node = document.createTextNode('quarto');
newP.appendChild(node);

//innerHTML

newP.innerHTML = 'quarto paragraph'
newP.innerHTML = '<strong>quarto paragraph</strong>'

//example

const student1 = {name:'alexander', surname:'macias', age: 26, gender:'male'};
const student2 = {name:'evelyn', surname:'medina', age: undefined, gender:'female'};

//append
const emptyDiv = document.getElementById('div2-empty');

const cardDiv = document.createElement('div');
cardDiv.id = 'first-card';
emptyDiv.appendChild(cardDiv)
const nameP = document.createElement('p');

const nameNode = document.createElement('nome:' + student1.name);
nameP.appendChild(nameNode);
cardDiv.appendChild(nameP);

const surnameP = document.createElement('p');
const surnameNode = document.createTextNode('cognome:' + student1.surname);
surnameP.appendChild(surnameNode);
cardDiv.appendChild(surnameP)

const ageP = document.createElement('p');
const ageNode = document.createTextNode('age:' + student1.age);
ageP.appendChild(ageNode);
cardDiv.appendChild(ageP)

const genderP = document.createElement('p');
const genderNode = document.createTextNode('gender:' + student1.gender);
genderP.appendChild(genderNode);
cardDiv.appendChild(genderP)


//inner HTML

const htmlString = `<div class="card">

   <p>name: ${student2.name} </p>
   <p>surname: ${student2.surname} </p>
   <p>age: ${student2.age} </p>
   <p>gender: ${student2.gender} </p>

</div>`

console.log(htmlString);
console.log(emptyDiv.innerHTML);

//emptyDiv.innerHTML = emptyDiv.innerHTML + htmlString ;
emptyDiv.innerHTML +=htmlString;


///// ADD CLASS

const card = document.getElementById('first-card');
//card.className = 'card';