import html from './app.html?raw'
import todoStore, { Filters } from '../store/todo.store.js'
import { renderTodos, renderPending } from './use-cases/index.js'


const elementIds = {
    TodoList: '.todo-list',
    NewTodoInput: '#new-todo-input',
    ClearCompletedButton: '.clear-completed',
    TodoFilters: '.filtro',
    PendingCountLable: '#pending-count', 
}

export const App = (elementId) => {

    const displayTodos = () => {
        const todos = todoStore.getTodos(todoStore.getCurrentFilter());
        renderTodos(elementIds.TodoList, todos);
        updatePendingCount();
    }

    const updatePendingCount = ()=> {
        renderPending(elementIds.PendingCountLable);
    }

    (() => {
        const app = document.createElement('div');
        app.innerHTML = html;
        document.querySelector(elementId).append(app);
        displayTodos();
    })();

//referencias html
    const newDescriptionInput = document.querySelector(elementIds.NewTodoInput);
    const todoListUl = document.querySelector(elementIds.TodoList);
    const clearCompletedButton = document.querySelector(elementIds.ClearCompletedButton);
    const filtersUL = document.querySelectorAll(elementIds.TodoFilters);

// listeners

    newDescriptionInput.addEventListener('keyup', (event) => {
        if (event.keyCode !== 13) return;
        if (event.target.value.trim().length === 0) return;

        todoStore.addTodo(event.target.value);
        displayTodos();
        event.target.value = '';
    })

    todoListUl.addEventListener('click', (event) => {
        if (!event.target.classList.contains('toggle')) return;
        const element = event.target.closest('[data-id]');
        if (!element) return;
        todoStore.toggleTodo(element.getAttribute('data-id'));
        displayTodos();
});

    todoListUl.addEventListener('click', (event) => {
        const isDestroyElement = event.target.className === 'destroy';
        const element = event.target.closest('[data-id]');
        if (!isDestroyElement) return;
        todoStore.deleteTodo(element.getAttribute('data-id'));
        displayTodos();
    });

    clearCompletedButton.addEventListener('click', () =>{
        todoStore.deleteCompleted();
        displayTodos();
    });

    filtersUL.forEach( element => {
        element.addEventListener('click', (element) => {
            filtersUL.forEach(el => el.classList.remove('selected'));
            element.target.classList.add('selected')
            switch (element.target.text){
                case 'Todos' :
                    todoStore.setFilter(Filters.All)
                break;
                case 'Pendientes' :
                    todoStore.setFilter(Filters.Pending)
                break;
                case 'Completados' :
                    todoStore.setFilter(Filters.Completed)
                break;
            }

            displayTodos();
        })
        
    });


}