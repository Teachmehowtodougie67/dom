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
