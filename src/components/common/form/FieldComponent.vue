<template>
  <div class="flex flex-col gap-1">
    <label class="text-md font-medium">{{ labelText }}</label>
    <div class="relative border border-gray-400 rounded-lg">
      <input
        :type="inputType"
        :placeholder="text"
        :value="modelValue"
        :required="required"
        @input="emit('update:modelValue', $event.target.value)"

        :class="['px-3 py-1 rounded-lg w-full focus:outline-none', type === 'password' ? 'max-w-[90%]' : 'w-full']"
      />
      <span
        v-if="type === 'password'"
        @click="showPassword = !showPassword"
        class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer select-none material-icon"
        ><Icon class="text-xl" :icon="showPassword ? 'ic:outline-visibility-off' : 'ic:outline-visibility'"/></span
      >
    </div>
  </div>
</template>

<script setup>
import { Icon } from "@iconify/vue";
import { computed, ref } from "vue";

const props = defineProps({
  modelValue: String,
  text: String,
  type: {
    type: String,
    default: "text",
  },
  required: Boolean,

  labelText: String,
});

const emit = defineEmits(["update:modelValue"]);

const showPassword = ref(false);

const inputType = computed(() => {
  if (props.type === "password") {
    return showPassword.value ? "text" : "password";
  }
  return props.type;
});
</script>
