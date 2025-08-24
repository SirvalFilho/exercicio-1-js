<template>
  <div class="flex flex-row flex-wrap gap-2 mt-2">

    <InputNome />
    <InputImage />
    <CountBtn />
    <IMCCalculator />
    <ListComponent />
    <ConterComponet />
    <ConverterComponent />
    <FilterComponent />
    <SimpleFormComponent />
    <TempetureConverter />
    <TodoList />
    <ShoppingCard />
    <TaskManager />
  </div>

</template>

<script setup>
import InputNome from './components/InputNome.vue';
import InputImage from './components/InputImage.vue';
import CountBtn from './components/CountBtn.vue';
import IMCCalculator from './components/IMCCalculator.vue';
import ListComponent from './components/ListComponent.vue';
import ConterComponet from './components/ConterComponet.vue';
import ConverterComponent from './components/ConverterComponent.vue';
import FilterComponent from './components/FilterComponent.vue';
import SimpleFormComponent from './components/SimpleFormComponent.vue';
import TempetureConverter from './components/TempetureConverter.vue';
import TodoList from './components/TodoList.vue';
import ShoppingCard from './components/ShoppingCard.vue';
import TaskManager from './components/Task/TaskManager.vue';
</script>

<style scoped></style>
