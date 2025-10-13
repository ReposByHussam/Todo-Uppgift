//Deklarerar element genom att använda DOM
const completedElement = document.querySelector("#completedElement");
const inputTodo = document.querySelector("#inputTodo");
const addTodoBtn = document.querySelector("#addTodoBtn");
const infoTextElement = document.querySelector("small");
const todoList = document.querySelector("#todoList");

//En variabel som räknar hur många aktiviter som är klara
let completed = 0;

//En array som ska lagra aktiviter och om de är utförda eller inte
const allTheTodos = [];

//En starttext som visar hur många aktiviteter användaren har utfört
completedElement.textContent = completed + " Completed";

//En lyssnare på knappen, när man klickar på den ska en uppgift läggas till
addTodoBtn.addEventListener("click", addTodo);

//Funktionen som ska köras när användaren har klickat på knappen
function addTodo() {
  //Starttexten rensas och uppdateras när användaren gör klart en aktivitet
  infoTextElement.textContent = "";

  //En variebel som tar bort "whitespace" från texen som användaren skriver
  const todoText = inputTodo.value.trim();

  //en if-sats som meddelar om användaren inte skriver in något men trycker på knappen ändå
  if (todoText.length === 0) {
    infoTextElement.textContent = "Input must not be empty";
    infoTextElement.style.animation = "none";
    infoTextElement.offsetHeight;
    infoTextElement.style.animation = "pulseText 300ms alternate 5";
    infoTextElement.classList.add("error");
    inputTodo.classList.add("error");
    return;
  }
  infoTextElement.textContent = "";
  infoTextElement.style.animation = "none";
  infoTextElement.classList.remove("error");
  inputTodo.classList.remove("error");

  //En variabel som skapar objekt för varje uppgift och lägger in den i arrayen
  const todoObject = { name: todoText, completed: false };
  //push() lägger in i arrayen
  allTheTodos.push(todoObject);

  //Skapar ett <li> element, alltså en rad i listan
  const item = document.createElement("li");

  //skapar en <span> som är till för att markera och gruppera själva texten
  const itemText = document.createElement("span");
  itemText.innerText = todoText;

  //Lägga till texten i listan
  item.appendChild(itemText);

  //En funktion för att toggla till completed när man klickar på elementet i listan
  item.addEventListener("click", function (e) {
    //För att inte stryka över soptunnan när den blir completed
    if (e.target.classList.contains("trashcan")) return;
    const doneTodo = itemText.classList.toggle("completed");

    //Uppdatera räknaren när användaren klickar på en aktivitet
    if (doneTodo) {
      completed++;
    } else {
      completed--;
    }

    //Håller arrayen i synk genom att sätt completed till true eller false
    todoObject.completed = doneTodo;

    //Skriver ut den nya texten som räknar hur många aktiviteter användaren har utfört
    completedElement.textContent = completed + " Completed";
  });

  //Skapar soptunnan, ett litet <span> med soptunnsemoji
  const trashcan = document.createElement("span");
  trashcan.textContent = "🗑️";

  //lägger till soptunnan i en class för att lättare kunna stylea i css
  trashcan.classList.add("trashcan");

  //en lyssnare när användaren klickar på soptunnan
  trashcan.addEventListener("click", function () {
    //en if-sats om användaren har markerat raden och den är klar, så ska räknaren sänkas
    if (itemText.classList.contains("completed")) {
      completed--;
      completedElement.textContent = completed + " Completed";
    }

    //hitta vilken index en aktivitet har i <ul>
    const todoListIndex = [...todoList.children].indexOf(item);

    //en if-sats som raderar den valda aktivteten från arrayen
    if (todoListIndex > -1) {
      allTheTodos.splice(todoListIndex, 1);
    }

    //tar bort <li> från DOM
    item.classList.add("fadeOut");

    setTimeout(() => {
      item.remove();
    }, 250);
  });

  //Det här lägger in soptunnan brevid aktivitetslistan
  item.appendChild(trashcan);

  //lägger till <li> i <ul>
  todoList.appendChild(item);

  //Sista steget, tömmer fältet så användaren kan skriva ny aktivitet
  inputTodo.value = "";
}
