<template>
  <div class="min-h-screen bg-violet-100 px-4 py-10 flex items-center justify-center">
    <button @click="route.back()" class="absolute top-0 left-2 md:left-5 md:top-20 lg:left-30 lg:top-10 bg-white/50 py-2 px-4 rounded-full text-2xl cursor-pointer hover:scale-110 transform duration-300"> < </button>
    
    <div class="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
      
      <!-- INFO -->
      <div class="bg-white rounded-xl shadow-sm p-6 text-gray-700 space-y-5">
        
        <div>
          <h1 class="text-base font-semibold">API Used</h1>
          <p class="text-sm text-gray-500">https://dummyjson.com</p>
        </div>

        <hr />

        <div>
          <h1 class="font-semibold">User Account</h1>
          <p class="text-sm">Username: <span class="font-medium">emilys</span></p>
          <p class="text-sm">Password: <span class="font-medium">emilyspass</span></p>
        </div>

        <hr />

        <div>
          <h1 class="font-semibold">Admin Account</h1>
          <p class="text-sm">Username: <span class="font-medium">admin</span></p>
          <p class="text-sm">Password: <span class="font-medium">admin123</span></p>
        </div>

      </div>

      <!-- LOGIN -->
      <div class="w-full">
        <Login />
      </div>

    </div>

  </div>
</template>

<script setup>
import { useRoute, useRouter } from "vue-router";
import Login from "../components/common/form/Login.vue";

const route = useRouter()
</script>