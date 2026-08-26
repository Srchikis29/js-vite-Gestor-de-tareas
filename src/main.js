import './style.css'
import { App } from './assets/todos/app.js'
import store from './assets/store/todo.store.js'


store.initStore();

App('#app')