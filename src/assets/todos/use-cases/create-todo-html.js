export const createTodoHtml = (todo) => {

    if (!todo) throw new Error('Todo is required');

    const html = `
        <div class="view">

            <input
                class="toggle"
                type="checkbox"
                ${todo.done ? 'checked' : ''}
            >

            <label>${todo.descripcion}</label>

            <button
                class="destroy"
                type="button"
                aria-label="Eliminar tarea"
            ></button>

        </div>

        <input
            class="edit"
            value="${todo.descripcion}"
        >
    `;

    const liElement = document.createElement('li');

    liElement.innerHTML = html;

    liElement.setAttribute('data-id', todo.id);

    if (todo.done) {
        liElement.classList.add('completed');
    }

    return liElement;
};