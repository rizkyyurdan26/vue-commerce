<template>
  <div class="max-w-[80%] w-full flex flex-col px-6 py-10">
    <h1 class="flex w-full justify-center text-3xl font-bold mb-5
    ">Top Products</h1>
    <div class="grid grid-cols-4">
      <CardComponent
        v-for="(prod, i) in dataProducts"
        :key="prod"
        :products="prod"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import CardComponent from "./CardComponent.vue";

const dataProducts = ref([]);
const limit = 10;

async function getProduct() {
  const response = await fetch(
    `https://freefakeapi.com/api/products?page=1&limit=4`,
  );
  const data = await response.json();
  dataProducts.value = data.data;
  console.log(dataProducts.value);
}

onMounted(getProduct);
</script>
