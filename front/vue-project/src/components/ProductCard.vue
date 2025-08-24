<template>
    <div class="product-card">
        <h3>{{ product.name }}</h3>
        <p>R$ {{ product.price.toFixed(2) }}</p>
        <button @click="$emit('addToCart', product)">Adicionar ao carrinho</button>
    </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
    product: {
        type: Object,
        required: true
    }
});

const emit = defineEmits(['addToCart']);
</script>

<style scoped>
.product-card {

    border-radius: 8px;
    text-align: center;
}
</style>