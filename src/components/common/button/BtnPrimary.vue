<template>
  <button
    @click="click"
    :type="type"
    :disabled="disabled"
    :class="[
      `bg-orange-600 hover:bg-orange-400 hover:scale-105 transform duration-300 text-white font-semibold py-2 rounded-lg cursor-pointer`,
      $attrs.class,
    ]"
  >
    {{ text }}
  </button>
</template>

<script setup>
defineProps({
  text: String,
  click: Function,
  type: String,
  disabled: Boolean,
});
</script>
