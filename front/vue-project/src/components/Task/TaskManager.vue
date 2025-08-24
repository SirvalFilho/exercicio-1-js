<template>
    <div class="m-3">
        <h1>Minhas Tarefas</h1>

        <input type="text" v-model="searchText" placeholder="Buscar tarefa..." style="background-color: white;">

        <TaskForm :editing-task="editingTask" @submit="handleFormSubmit" />

        <TaskList :tasks="filteredTasks" @toggleComplete="toggleComplete" @edit="startEditing" @remove="removeTask" />
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import TaskForm from './TaskForm.vue';
import TaskList from './TaskList.vue';

const tasks = ref([]);
const searchText = ref('');
const editingTask = ref(null);

const filteredTasks = computed(() => {
    if (!searchText.value) {
        return tasks.value;
    }
    const searchTerm = searchText.value.toLowerCase();
    return tasks.value.filter(task => task.text.toLowerCase().includes(searchTerm));
});

const handleFormSubmit = ({ text, isEditing }) => {
    if (isEditing) {
        const index = tasks.value.findIndex(t => t.id === editingTask.value.id);
        if (index !== -1) {
            tasks.value[index].text = text;
        }
        editingTask.value = null;
    } else {
        tasks.value.push({
            id: Date.now(),
            text,
            completed: false
        });
    }
};

const toggleComplete = (taskId) => {
    const task = tasks.value.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
    }
};

const startEditing = (task) => {
    editingTask.value = task;
};

const removeTask = (taskId) => {
    tasks.value = tasks.value.filter(task => task.id !== taskId);
};
</script>