<template>
    <li @click="$emit('remove', todo.id)" class="todo-item">
        {{ todo.text }}
    </li>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
    todo: {
        type: Object,
        required: true
    }
});

const emit = defineEmits(['remove']);
</script>

<style scoped>
.todo-item {
    cursor: pointer;
    padding: 8px;
    border-bottom: 1px solid #eee;
    transition: background-color 0.2s;
}

.todo-item:hover {
    background-color: #f0f0f0;
}
</style>