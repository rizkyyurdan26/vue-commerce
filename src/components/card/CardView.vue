<template>
  <div class="w-full md:max-w-[80%] px-2 mx-auto py-10">

    <h1 class="text-3xl font-bold text-center mb-6">
      Top Products
    </h1>

    <div class="flex gap-4 overflow-x-auto pb-2 lg:justify-left">
      <CardComponent
        v-for="prod in products"
        :key="prod.id"
        :products="prod"
        :to="`/product/${prod.id}`"
      />
    </div>

  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useFetch } from "../../compossable/useFetch";
import { getProduct } from "../../services/api";
import CardComponent from "./CardComponent.vue";

const { data: products, loading, error, execute } = useFetch(getProduct);

onMounted(execute);
</script>
