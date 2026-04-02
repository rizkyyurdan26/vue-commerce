<template>
  <div class="flex-shrink-0 w-[100px] min-w-[100px]">
    <router-link
      :to="link"
      class="flex flex-col items-center justify-start gap-2 hover:scale-105"
    >
      <Icon :icon="icon" :class="['text-3xl', iconClass]" />

      <p class="text-xs text-center leading-tight break-words">
        {{ text }}
      </p>
    </router-link>
  </div>
</template>

<script setup>
import { Icon } from "@iconify/vue";

defineProps({
  link: String,
  icon: String,
  text: String,
  iconClass: String,
});
</script>