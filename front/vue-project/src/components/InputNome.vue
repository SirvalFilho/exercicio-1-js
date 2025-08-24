<template>
    <div class="container" style="max-width: 250px;">
        <div>
            <form>
                <label for="nome" class="mr-2">Nome:</label>
                <input type="text" name="nome" v-model="nome" style="background-color: white;">
            </form>
        </div>
        <div>
            <h1>Olá {{ nome }}</h1>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

let nome = ref('Mundo!');

</script>