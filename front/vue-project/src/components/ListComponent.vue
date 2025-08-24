<template>
    <div class="container" style="max-width: 300px;">
        <form>
            <div class="flex flex-row">
                <label for="nome" class="mr-2">Nome:</label>
                <input type="text" name="nome" v-model="nome" style="background-color: white" class="ml-4 mb-2">
            </div>
            <div class="flex flex-row">
                <label for="telefone" class="mr-2">Telefone:</label>
                <input type="text" name="telefone" v-model="telefone" style="background-color: white;"
                    class="ml-4 mb-2">
            </div>
            <div class="flex flex-row">
                <label for="email" class="mr-2">Email:</label>
                <input type="text" name="email" v-model="email" style="background-color: white;">
            </div>
        </form>
        <button class="mt-2 p-2" @click="enviar()" style="background-color: white;">Adicionar a lista!</button>
        <table class="table-auto">
            <thead>
                <tr>
                    <th>
                        Nome:
                    </th>
                    <th>
                        Telefone:
                    </th>
                    <th>
                        Email:
                    </th>
                </tr>

            </thead>
            <tbody>
                <tr v-for="item in list" :key="item">
                    <td>{{ item.nome }}</td>
                    <td class="mr-2">{{ item.telefone }}</td>
                    <td>{{ item.email }}</td>
                    <td><button class="ma-2 p-2" style="background-color: red;" @click="remover(item.id)"> remover
                        </button></td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
<script setup>
import { ref } from 'vue';

const nome = ref(null);
const telefone = ref(null);
const email = ref(null);
let contador = ref(0);


const list = ref([]);

const enviar = () => {
    contador.value++;
    const novoItem = {
        id: contador.value,
        nome: nome.value ?? null,
        telefone: telefone.value ?? null,
        email: email.value ?? null,
    };

    list.value.push(novoItem);

    nome.value = undefined;
    telefone.value = undefined;
    email.value = undefined;
}

const remover = (itemId) => {
    const newList = list.value.filter((item) => {
        if (item.id != itemId) {
            return true;
        }
        return false;
    });

    list.value = newList;
}
</script>
<style></style>