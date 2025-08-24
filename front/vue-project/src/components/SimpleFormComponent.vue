<template>
    <div>
        <h1>Formulário de Cadastro</h1>

        <form @submit.prevent="submitForm">
            <div>
                <label for="name">Nome:</label>
                <input type="text" id="name" v-model="form.name" style="background-color: white;" class="ml-3">
                <p v-if="errors.name" class="error">{{ errors.name }}</p>
            </div>

            <div>
                <label for="email">Email:</label>
                <input type="email" id="email" v-model="form.email" style="background-color: white;" class="ml-3">
                <p v-if="errors.email" class="error">{{ errors.email }}</p>
            </div>

            <div>
                <label for="password">Senha:</label>
                <input type="password" id="password" v-model="form.password" class="ml-2"
                    style="background-color: white;">
                <p v-if="errors.password" class="error">{{ errors.password }}</p>
            </div>

            <button type="submit" style="background-color: blue;">Cadastrar</button>
        </form>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const form = ref({
    name: '',
    email: '',
    password: ''
});

const errors = ref({});

const validateForm = () => {
    errors.value = {};

    if (!form.value.name) {
        errors.value.name = 'O nome é obrigatório.';
    }
    if (!form.value.email) {
        errors.value.email = 'O email é obrigatório.';
    }
    if (!form.value.password) {
        errors.value.password = 'A senha é obrigatória.';
    }
};

const submitForm = () => {
    validateForm();

    if (Object.keys(errors.value).length === 0) {
        alert('Formulário enviado com sucesso!');
        console.log('Dados do formulário:', form.value);


        form.value.name = '';
        form.value.email = '';
        form.value.password = '';
    }
};
</script>

<style scoped>
/* Estilo básico para as mensagens de erro */
.error {
    color: red;
    font-size: 0.8rem;
    margin-top: 0.2rem;
}
</style>