<template>
    <form @submit.prevent="submitTask">
        <input type="text" v-model="taskText" placeholder="Nova tarefa..." style="background-color: white;">
        <button type="submit">{{ editing ? 'Salvar' : 'Adicionar' }}</button>
    </form>
</template>

<script setup>
import { ref, watch } from 'vue';


const props = defineProps(['editingTask']);


const emit = defineEmits(['submit']);

const taskText = ref('');
const editing = ref(false);

watch(() => props.editingTask, (newTask) => {
    if (newTask) {
        taskText.value = newTask.text;
        editing.value = true;
    } else {
        taskText.value = '';
        editing.value = false;
    }
});

const submitTask = () => {
    if (taskText.value.trim() !== '') {

        emit('submit', { text: taskText.value, isEditing: editing.value });
        taskText.value = '';
        editing.value = false;
    }
};
</script>