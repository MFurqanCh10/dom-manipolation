// EXAMINE THE DOCUMENT OBJECT
//console.dir(document)
/*console.log(document.domain);
console.log(document.URL);
console.log(document.title);
//document.title = 123;
console.log(document.doctype);
console.log(document.head);
console.log(document.body);
console.log(document.all);
console.log(document.all[10]);
//document.all[10].textContent = 'hello';
console.log(document.forms);
console.log(document.links);*/
//console.log(document.images);

// GET ELEMENT BY ID
//var headerTitle = document.getElementById('header-title');
//var header = document.getElementById('main-header');

//console.log(headerTitle);
//headerTitle.textContent = 'Hello';
//headerTitle.innerText = 'Goodbye';
//headerTitle.innerHTML = '<h3>Hello</h3>';
//header.style.borderBottom = 'solid 3px #000';

// GET ELEMENT BY CLASS NAME
//var items = document.getElementsByClassName('list-group-item');
//console.log(items);
//console.log(items[1]);
//items[1].textContent = 'Hello 2';
//items[1].style.fontWeight = 'bold';
//items[1].style.backgroundColor = 'yellow';

//this gives error
//items.style.backgroundColor = 'grey';

///for(var i = 0; i < items.length; i++){
//items[i].style.backgroundColor = 'grey';
//}

//GET ELEMENTS BY TAG NAME

//var li = document.getElementsByTagName('li');
/*console.log(li);
console.log(li[1]);
li[1].textContent = 'Hello 2';
li[1].style.fontWeight = 'bold';
li[1].style.backgroundColor = 'yellow';

//this gives error
//items.style.backgroundColor = 'grey';

for(var i = 0; i < li.length; i++){
li[i].style.backgroundColor = 'grey';
}*/

// Query Selector

/*var header = document.querySelector('#main-header');
header.style.borderBottom = 'solid 4px #ccc';

var input = document.querySelector('input');
input.value = 'Hello World';

var submit = document.querySelector('input[type="submit"]');
submit.value = "SEND";

var item = document.querySelector('.list-group-item');
item.style.color = 'red';

var lastItem = document.querySelector
('.list-group-item:last-child');
lastItem.style.color = 'blue';

var secondItem = document.querySelector
('.list-group-item:nth-child(2)');
secondItem.style.color = 'coral';*/

// query selector all
/*var titles = document.querySelectorAll('.title');
console.log(titles);
titles[0].textContent = 'hello';

var odd = document.querySelectorAll('li:nth-child(odd)');
var even = document.querySelectorAll('li:nth-child(even)');


for(var i = 0; i <odd.length;i++){
odd[i].style.backgroundColor = 'grey';
}


for(var i = 0; i <even.length;i++){
even[i].style.backgroundColor = 'orange';
}*/

//traversing the dom

//var itemList = document.querySelector('#items');
//parent node
//console.log(itemList.parentNode);
//itemList.parentNode.style.backgroundColor = 'grey';

// parent node and parent element are same same

//child nodes
 //console.log(itemList.childNodes);
 //console.log(itemList.children);
 //console.log(itemList.children[1]);
 //itemList.children[1].style.backgroundColor = 'yellow';

 // first child
 //console.log(itemList.firstChild);

 // first element child
 //console.log(itemList.firstElementChild);
 //itemList.firstElementChild.textContent = 'Hello';

 // last child
 //console.log(itemList.lastChild);

 // last element child
 //console.log(itemList.lastElementChild);
 //itemList.lastElementChild.textContent = 'Hello 4';

 // next sibling
 //console.log(itemList.nextSibling);
 // next element sibling
 //console.log(itemList.nextElementSibling);\\

 // previous sibling
 //console.log(itemList.previousSibling);
 // previous element sibling
// console.log(itemList.previousElementSibling);
 //itemList.previousElementSibling.style.color = 'green';

// method for create element

//create a div
//var newDiv = document.createElement('div');

//add class
//newDiv.className = 'hello';

// add id
//newDiv.id = 'hello 1';

// add attribute
//newDiv.setAttribute('title','Hello Div');

//create text node
//var newDivText = document.createTextNode(' Hello World');

//add text to div
//newDiv.appendChild(newDivText);

//var container = document.querySelector('header .container');
//var h1 = document.querySelector('header h1');

//console.log(newDiv);

//newDiv.style.fontSize = '40px';

//container.insertBefore(newDiv,h1);

// events
//var button = document.getElementById('button').addEventListener
//('click',buttonClick);

//function buttonClick(e){

//console.log('Button Clicked');

//document.getElementById('header-title').textContent = 'Changed';
//document.querySelector('#main').style.background = 'grey';
//console.log(e);
//console.log(e.target);
//console.log(e.target.id);
//console.log(e.target.className);
//console.log(e.target.classList);
//var output = document.getElementById('output');
//output.innerHTML = '<h3>' +e.target.id+ '</h3?';

//console.log(e.type);
//console.log(e.clientX);
//console.log(e.clientY);

//console.log(e.offsetX);
//console.log(e.offsetY);

//console.log(e.altKey);
//console.log(e.ctrlKey);
//console.log(e.shiftKey);

//}

var button = document.getElementById('button');
var box = document.getElementById('box');
//button.addEventListener('click',runEvent);
//button.addEventListener('dblclick',runEvent);
//button.addEventListener('mousedown',runEvent);
//button.addEventListener('mouseup',runEvent);


//box.addEventListener('mousemove', runEvent);

function runEvent(e){
console.log('Event TYPE: ' +e.type);

//output.innerHTML = '<h3>MouseX: '+e.offsetX+'
 //</h3><h3>MouseY: '+e.offsetY+'</h3> ';


//box.style.backgroundColor = "rgb("+e.offset+","+e.offsetY+",40)";
}















