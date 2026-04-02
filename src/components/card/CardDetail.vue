<template>
  <div
    class="flex flex-col max-w-[80%] mt-10 w-full mx-auto items-center gap-5"
    >
    <button @click="$router.back()" class="absolute left-5 md:left-10 lg:left-40 bg-gray-300 shadow p-2 rounded-full cursor-pointer hover:scale-110 "> <Icon icon="ic:round-arrow-back-ios-new"/> </button>
    <img
      :src="product?.thumbnail || product?.images?.[0]"
      class="w-50 md:w-70 object-cover shadow-lg"
    />

    <!-- Card Body -->
    <div class="md:max-w-[50%] w-full flex flex-col gap-2">
      <div class="flex gap-2">
        <span class="self-start px-2 py-1 text-xs rounded-full bg-black/10">
          {{ product?.category }}
        </span>
        <span
          class="self-start px-2 py-1 text-xs rounded-full bg-green-600 text-white"
        >
          {{ product?.brand }}
        </span>
      </div>
      <h1 class="text-lg font-semibold">{{ product?.title }}</h1>
      <p class="font-bold text-orange-600">${{ product?.price }}</p>
      <h1 class="">{{ product?.description }}</h1>
      <div class="flex justify-between font-bold">
        <p class="">Stock: {{ product?.stock }}</p>
        <p class="">⭐ {{ product?.rating }}</p>
      </div>

      <div class="flex gap-2 mt-2">
        <button
          class="flex gap-2 items-center bg-orange-500 text-white rounded-lg font-semibold px-4 py-1"
        >
          <Icon icon="ic:baseline-add-shopping-cart" class="text-xl" /> Add to
          cart
        </button>
        <button
          class="flex gap-2 items-center bg-green-500 text-white rounded-lg font-semibold px-4 py-1"
        >
          <Icon icon="ic:baseline-payments" class="text-xl" />Buy Now
        </button>
      </div>
      <hr class="mt-5 text-gray-400" />
    </div>
  </div>

  <!-- Reviews -->
  <div class="gap-6 flex flex-col max-w-[80%] w-full mx-auto mt-10">
    <h1 class="text-xl font-bold">Customer Reviews:</h1>
    <div
      v-for="rev in product?.reviews"
      :key="rev.id"
      class="flex flex-col gap-2"
    >
      <div class="flex gap-10 items-center">
        <h1 class="font-semibold">{{ rev.reviewerName }}</h1>
        <p class="font-semibold text-xs">Rating: ⭐{{ rev.rating }}</p>
      </div>
      <p>email: {{ rev.reviewerEmail }}</p>
      <p>Comment: {{ rev.comment }}</p>
      <hr class="text-gray-400" />
    </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { useFetch } from "../../compossable/useFetch";
import { getProductId } from "../../services/api";
import { computed, onMounted, ref } from "vue";
import { Icon } from "@iconify/vue";

const route = useRoute();
const {
  data: product,
  loading,
  error,
  execute,
} = useFetch(() => getProductId(route.params.id));

onMounted(execute);

// JIKA ADA BANYAK IMAGES
// const currentIndex = ref(0);

// const currentImage = computed(() => {
//   return product.value?.images?.[currentIndex.value]
//     || product.value?.thumbnail;
// });

// const nextImage = () => {
//   if (!product.value?.images) return;
//   currentIndex.value =
//     (currentIndex.value + 1) % product.value.images.length;
// };

// const prevImage = () => {
//   if (!product.value?.images) return;
//   currentIndex.value =
//     (currentIndex.value - 1 + product.value.images.length) %
//     product.value.images.length;
// };
</script>
