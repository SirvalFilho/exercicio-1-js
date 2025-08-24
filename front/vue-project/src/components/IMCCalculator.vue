<template>
    <div class="container" style="max-width: 300px;">
        <div>
            <form class="flex flex-col">
                <div class="flex flex-row">
                    <label for="peso" class="mr-2">Peso (em kg):</label>
                    <input type="text" name="peso" v-model="peso" style="background-color: white" class="ml-4 mb-2">
                </div>
                <div class="flex flex-row">
                    <label for="altura" class="mr-2">Altura (em cm):</label>
                    <input type="text" name="altura" v-model="altura" style="background-color: white;">
                </div>
            </form>
            <button style="background-color: white;" class="px-2 py-2 mt-2" @click="calcularImc">Calcular!</button>
        </div>
        <div>
            <h2 class="mt-2">{{ resultado ? `Seu Imc atual é de: ${resultado}` : 'Calcule agora!' }}</h2>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const peso = ref();
const altura = ref();
const resultado = ref()

const calcularImc = () => {
    resultado.value = (peso.value / altura.value);
};
</script>