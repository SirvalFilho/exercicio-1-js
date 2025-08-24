<template>
    <div>
        <ul>
            <li v-for="task in tasks" :key="task.id" :class="{ completed: task.completed }">
                <span @click="$emit('toggleComplete', task.id)">{{ task.text }}</span>
                <button @click="$emit('edit', task)" class="p-1" style="background-color: yellow;">Editar</button>
                <button @click="$emit('remove', task.id)" class="p-1" style="background-color: red;">Remover</button>
            </li>
        </ul>
    </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps(['tasks']);
const emit = defineEmits(['toggleComplete', 'edit', 'remove']);
</script>

<style scoped>
ul {
    list-style-type: none;
    padding: 0;
}

li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px;
    border-bottom: 1px solid #ccc;
    margin-bottom: 5px;
}

li.completed span {
    text-decoration: line-through;
    color: #888;
}

span {
    cursor: pointer;
    flex-grow: 1;
}
</style>