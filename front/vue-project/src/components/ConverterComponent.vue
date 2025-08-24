<template>
    <div>
        <h1>Conversor de Moeda</h1>

        <label for="amount" style="background-color: white;">Valor (BRL):</label>
        <input type="number" id="amount" v-model.number="brlAmount" style="background-color: white;">

        <br><br>

        <label for="currency" style="background-color: white;">Converter para:</label>
        <select id="currency" v-model="targetCurrency" style="background-color: white;">
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
        </select>

        <br><br>

        <p v-if="convertedAmount !== null" style="background-color: blue; color: white;">
            Resultado: {{ convertedAmount.toFixed(2) }} {{ targetCurrency }}
        </p>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const brlAmount = ref(0);
const targetCurrency = ref('USD');

const rates = {
    USD: 5.50,
    EUR: 6.00
};

const convertedAmount = computed(() => {
    if (brlAmount.value <= 0) {
        return null;
    }
    return brlAmount.value / rates[targetCurrency.value];
});
</script>