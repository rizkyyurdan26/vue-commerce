<template>
    <a :href="href" :class="['items-center text-white hover:underline hover:text-white/80', $attrs.class]">{{ text }}</a>
</template>

<script setup>
defineProps({
    href:String,
    text: String,
})
</script>
