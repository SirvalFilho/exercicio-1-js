<template>
    <div>
        <h1>Filtro de Produtos</h1>

        <input type="text" v-model="searchText" placeholder="Buscar produto..." style="background-color: white;">

        <ul>
            <li v-for="product in filteredProducts" :key="product.id" style="background-color: yellow;">
                {{ product.name }}
            </li>
        </ul>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const products = ref([
    { id: 1, name: 'Maçã' },
    { id: 2, name: 'Banana' },
    { id: 3, name: 'Laranja' },
    { id: 4, name: 'Morango' },
    { id: 5, name: 'Uva' }
]);

const searchText = ref('');

const filteredProducts = computed(() => {
    return products.value.filter(product => {
        return product.name.toLowerCase().includes(searchText.value.toLowerCase());
    });
});
</script>