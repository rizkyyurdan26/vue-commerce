<template>
  <section class="flex w-full items-center justify-center mt-10 ">
    <div class="relative flex  md:max-w-[70%] w-full mx-auto h-64 overflow-hidden rounded-lg">
      <!-- Slider -->
      <div
      class="flex"
        :class="{'transition-transform duration-1000': isTransition}"
        :style="{ transform: `translateX(-${currIdx * 100}%)` }"
      >
        <img
          v-for="(image, i) in slides"
          :key="i"
          :src="image"
          class="w-full h-full object-cover flex-shrink-0"
        />
      </div>

      <!-- Right Button -->
      <button
        @click="nextImg"
        class="absolute text-white text-3xl top-1/2 -translate-y-1/2 right-3 hover:bg-white/90 hover:text-gray-700 px-4 py-2 rounded-full font-bold"
      >
        >
      </button>

      <!-- Left Button -->
      <button
        @click="prevImg"
        class="absolute text-3xl left-3 -translate-y-1/2 top-1/2 text-white hover:bg-white/90 hover:text-gray-700 px-4 py-2 rounded-full font-bold"
      >
        <
      </button>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import image1 from "../../assets/carousel-1.png";
import image2 from "../../assets/carousel-2.png";
import image3 from "../../assets/carousel-3.png";

const images = [image1, image2, image3];
const slides = [...images, images[0]]
const isTransition = ref(true)
const currIdx = ref(0);

function nextImg() {
  currIdx.value++

  if (currIdx.value === slides.length - 1) {
    setTimeout(() => {
      isTransition.value = false
      currIdx.value = 0

      setTimeout(() => {
        isTransition.value = true
      }, 20) // kecil saja, cukup 1 frame
    }, 1000)
  }
}

function prevImg() {
  currIdx.value = (currIdx.value - 1 + images.length) % images.length;
}

let interval;

onMounted(() => {
  interval = setInterval(nextImg, 3000);
});

onUnmounted(() => {
  clearInterval(interval);
});
</script>
