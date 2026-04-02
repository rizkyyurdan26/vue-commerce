<template>
  <div class="min-w-[180px] max-w-[180px] flex-shrink-0">
    <router-link
      :to="to"
      class="flex flex-col p-3 gap-2 shadow rounded-lg bg-white hover:scale-105 transition"
    >
      
      <span class="self-start px-2 py-1 text-xs rounded-full bg-black/10">
        {{ products.category }}
      </span>

      <img
        :src="products.thumbnail || products.images?.[0]"
        class="w-full h-[120px] object-cover rounded-md"
      />

      <h1 class="font-bold line-clamp-1">
        {{ products.title }}
      </h1>

      <p class="text-xs line-clamp-2 text-gray-600">
        {{ products.description }}
      </p>
      <p class="text-xs text-orange-600 font-semibold">${{ products.price }}</p>

      <div class="flex justify-between">
        <p class="text-xs">Stock: {{ products.stock }}</p>
        <p class="text-xs">⭐ {{ products.rating }}</p>
      </div>

    </router-link>
  </div>
</template>

<script setup>
defineProps({
  products: Object,
  to: {
    type: String,
    default: "",
  },
});
</script>

