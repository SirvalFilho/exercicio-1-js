<template>
    <div class="todo-list">
        <h1>Lista de Tarefas</h1>

        <input type="text" v-model="newTodoText" @keyup.enter="addTodo" placeholder="Adicionar nova tarefa...">
        <button @click="addTodo">Adicionar</button>

        <ul>
            <TodoItem v-for="todo in todos" :key="todo.id" :todo="todo" @remove="removeTodo" />
        </ul>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import TodoItem from './TodoItem.vue';

const todos = ref([
    { id: 1, text: 'Comprar pão' },
    { id: 2, text: 'Estudar Vue.js' },
    { id: 3, text: 'Ir à academia' }
]);

const newTodoText = ref('');

let nextId = 4;

const addTodo = () => {
    if (newTodoText.value.trim() !== '') {
        todos.value.push({
            id: nextId++,
            text: newTodoText.value
        });
        newTodoText.value = '';
    }
};

const removeTodo = (todoId) => {
    todos.value = todos.value.filter(todo => todo.id !== todoId);
};
</script>

<style scoped>
.todo-list {
    font-family: sans-serif;
    max-width: 500px;
    border-radius: 8px;
}

ul {
    list-style-type: none;
    padding: 0;
}

button {
    margin-left: 5px;
}
</style>