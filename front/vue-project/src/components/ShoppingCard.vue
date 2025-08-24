<template>
    <div class="shopping-cart">
        <h1>Produtos Disponíveis</h1>
        <div class="products-list">
            <ProductCard v-for="product in products" :key="product.id" :product="product" @addToCart="addToCart" />
        </div>

        <hr>

        <div class="cart-summary">
            <h2>Carrinho</h2>
            <ul v-if="cart.length > 0">
                <li v-for="item in cart" :key="item.id">
                    {{ item.name }} - R$ {{ item.price.toFixed(2) }}
                </li>
            </ul>
            <p v-else>Seu carrinho está vazio.</p>

            <h3>Total: R$ {{ cartTotal.toFixed(2) }}</h3>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import ProductCard from './ProductCard.vue';


const products = ref([
    { id: 1, name: 'Smartphone', price: 2500.00 },
    { id: 2, name: 'Notebook', price: 4500.00 },
    { id: 3, name: 'Monitor', price: 1200.00 }
]);


const cart = ref([]);


const addToCart = (product) => {
    cart.value.push(product);
};


const cartTotal = computed(() => {
    return cart.value.reduce((total, item) => total + item.price, 0);
});
</script>

<style scoped>
.shopping-cart {
    font-family: sans-serif;
    max-width: 600px;
    border-radius: 8px;
    margin-left: 20px;
}

.products-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.cart-summary {
    margin-top: 2rem;
    padding: 1rem;
    border-radius: 4px;
}

ul {
    list-style-type: none;
    padding: 0;
}
</style>