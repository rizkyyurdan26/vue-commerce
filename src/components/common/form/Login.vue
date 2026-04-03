<template>
  <form
    @submit.prevent="handleLogin"
    class="flex flex-col w-full max-w-md mx-auto p-10 md:p-15 bg-violet-600 rounded-xl text-white"
  >
    <h1 class="text-2xl font-semibold mb-5">Form Login</h1>
    <div class="flex flex-col w-full gap-4">
      <FieldComponent
        text="Username"
        labelText="Username:"
        type="text"
        v-model="usernameForm"
        required
      />
      <FieldComponent
        text="*******"
        labelText="Password:"
        type="password"
        v-model="passwordForm"
        required
      />

      <div class="flex gap-2 mt-5">
        <input type="checkbox" v-model="isChecked" />
        <p class="text-white text-xs md:text-md">I agree to all terms and conditions</p>
      </div>

      <BtnPrimary
        text="Login"
        type="submit"
        :disabled="!isChecked"
        class="disabled:bg-gray-400 disabled:cursor-not-allowed"
      />
    </div>
  </form>
</template>

<script setup>
import { onMounted, ref } from "vue";
import BtnPrimary from "../button/BtnPrimary.vue";
import FieldComponent from "./FieldComponent.vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../../../stores/auth";
import { getProduct, loginUser } from "../../../services/api";
import { useFetch } from "../../../compossable/useFetch";

const usernameForm = ref("");
const passwordForm = ref("");
const isChecked = ref(false);

const router = useRouter();
const auth = useAuthStore();

const handleLogin = async () => {
  if (!usernameForm.value || !passwordForm.value) {
    alert("Fill All Field");
    return;
  }

  if (!isChecked.value) {
    alert("Please Checklist");
    return;
  }

  try {
    // Admin default
    if (usernameForm.value === "admin" && passwordForm.value === "admin123") {
      const adminUser = {
        username: "admin",
        role: "admin",
      };

      auth.setUser(adminUser);
      router.push("/admin");
      return;
    }

    // User From API
    const user = await loginUser(usernameForm.value, passwordForm.value);

    const userWithRole = {
      ...user,
      role: "user",
    };

    auth.setUser(userWithRole);
    router.push("/");

  } catch (err) {
    console.error(err);
    alert(err.message);
  }

  usernameForm.value = "";
  passwordForm.value = "";
};
</script>
