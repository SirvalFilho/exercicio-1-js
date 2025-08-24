<template>
    <div class="container" style="max-width: 200px;">
        <div>
            <form>
                <label for="imagem" class="mr-2">Adicione uma url para carregar uma imagem:</label>
                <input type="text" name="imagem" v-model="imagem">
            </form>
        </div>
        <div>
            <img :src="imagem" alt="Imagem do coelho" class="mt-2">
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const imagem = ref("src/assets/rabbit-image.png");

</script>