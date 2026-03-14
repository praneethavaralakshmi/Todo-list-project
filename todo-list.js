const todoList = [];


function displayTodoList(){
  let todoListHTML = '';

  for(let i = 0; i < todoList.length; i++){
    const todoObject = todoList[i];
    // const name = todoObject.name;
    // const dueDate = todoObject.dueDate;
    const {name,dueDate} = todoObject;

    const html = `
      <div>${name}</div>
      <div>${dueDate}</div>
      <button class="delete-btn" onclick="
        todoList.splice(${i},1);
        displayTodoList();
      ">Delete</button>
    
    `;
    todoListHTML += html;
  }
  document.querySelector('.todo-list')
  .innerHTML = todoListHTML;
}

function addTodo(){
  const inputElement = document.querySelector('.js-input');
  const name = inputElement.value;

  const dateInputElement = document.querySelector('.due-date-input');
  const dueDate = dateInputElement.value;

  
  todoList.push({
    // name: name, //shorthand property
    // dueDate: dueDate
    name,
    dueDate
  });

  inputElement.value = '';
  dateInputElement.value = '';


  displayTodoList();
}

