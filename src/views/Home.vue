<template>
  <div class="flex flex-col items-center justify-center gap-10">
    <Carousel />
    <FilterView/>
    <CardView />
    
  </div>
</template>

<script setup>
import CardView from "../components/card/CardView.vue";
import FilterView from "../components/filter/FilterView.vue";
import Carousel from "../components/layout/Carousel.vue";
</script>
