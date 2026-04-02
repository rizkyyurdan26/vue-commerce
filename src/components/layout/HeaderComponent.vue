<template>
  <header class="sticky top-0 z-10 flex w-full mx-auto items-center justify-center bg-violet-600">
    <nav class="max-w-[80%] w-full mx-auto py-8">
      <!-- Top -->
      <div class="hidden md:block md:relative gap-4 -top-6 md:flex items-center jusity-between w-full">
        <!-- left -->
        <div class="flex flex-row gap-2 w-full">
          <LinkA text="Store" class="font-light" href="" />
          <Separator />
          <LinkA text="Promotion" class="font-light" href="" />
          <Separator />
          <LinkA text="Features" class="font-light" href="" />
          <Separator />
          <LinkA text="Market" class="font-light" href="" />
        </div>

        <!-- Right -->
        <div class="flex gap-2">
          <Icon icon="ic:baseline-help-outline" class="text-white text-2xl"/>
          <LinkA href="" text="Help" />

          <Separator />
          <Icon icon="ic:baseline-notifications" class="text-white text-2xl"/>
          <LinkA href="" text="Notification" class="flex gap-1" />
          
          <Separator />
          <Icon icon="ic:outline-shopping-cart" class="text-white text-2xl"/>
          
          
          <LinkA href="" text="Cart" />
        </div>
      </div>

      <!-- Middle -->

      <div class="flex flex-col gap-5  md:flex-row justify-between items-center ">
        <div class="">
          <!-- <img src="../../../public/logo.png" class="object-contain w-20 h-auto bg-white"> -->
          <a href="" class="text-white font-semibold text-3xl flex items-center gap-2"><Icon icon="ic:sharp-store-mall-directory" class="text-green
            -400 md:text-8xl lg:text-6xl"/> RYS Store</a>
        </div>

        <div
          class="hidden md:block md:flex items-center bg-white max-w-[60%] w-full justify-between rounded-xl py-1 gap-1"
        >
          <input
            type="text"
            placeholder="Search"
            class="bg-white w-full text-lg p-1 ml-4 focus:outline-none"
          />
          <button
            @click=""
            class="bg-violet-500 text-2xl px-4 py-1 mr-1 rounded-lg"
          >
            <Icon icon="ic:round-search" class="text-white text-3xl"/>
          </button>
        </div>

        <div class="flex max-w-[50%] md:max-w-[20%] lg:max-w-[15%] w-full items-center justify-around">
          <LinkA text="Login" class="text-lg font-medium" href="" />
          <Separator />
          <LinkA text="Register" class="text-lg font-medium" href="" />
        </div>
      </div>

      <!-- Bottom -->
      <div class="hidden md:flex items-center justify-center gap-4 w-full mt-4">
        <LinkA href="" text="Clothes"/>
        <LinkA href="" text="Pants"/>
        <LinkA href="" text="Dress"/>
        <LinkA href="" text="Furnitures"/>
        <LinkA href="" text="Elektronics"/>
        <LinkA href="" text="Phone"/>
        
      </div>

    </nav>
  </header>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import LinkA from "../common/button/LinkA.vue";
import Separator from "../common/button/Separator.vue";
import { Icon } from "@iconify/vue";

const isScrolled = ref(false)

const handleScroll = () =>{
    isScrolled.value = window.scrollY > 50
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll)
    handleScroll()
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})
</script>
