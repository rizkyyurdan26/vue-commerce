<template>
    <footer id="footer" class="flex flex-col py-10 px-6 w-full justify-center border-t-1 border-gray-300 mt-20">
        <!-- Container -->
         <div class="flex flex-col md:flex-row max-w-[80%] w-full gap-5  justify-around mx-auto">

            <!-- Left -->
            <div class="flex flex-col w-full text-black">
                <h1 class="text-2xl font-bold mb-2 text-violet-900" >RYS | Store</h1>
                <ul class="list-disc list-inside marker:text-gray-400 marker:text-xl">
                    <li><a href="" class="hover:text-violet-600">Lorem Ipsum</a></li>
                    <li><a href="" class="hover:text-violet-600">Lorem Ipsum Dolor</a></li>
                    <li><a href="" class="hover:text-violet-600">Lorem Ipsum</a></li>
                    <li><a href="" class="hover:text-violet-600">Lorem Ipsum</a></li>
                    <li><a href="" class="hover:text-violet-600">Lorem Ipsum Dolor</a></li>
                    <li><a href="" class="hover:text-violet-600">Lorem Ipsum</a></li>
                </ul>
            </div>

            <!-- Middle left -->
             <div class="flex flex-col w-full">
                <h1 class="text-lg font-semibold mb-2">Our Services</h1>
                
                <a href="" class="hover:text-green-600">Lorem Ipsum</a>
                <a href="" class="hover:text-green-600">Lorem Ipsum</a>
                <a href="" class="hover:text-green-600">Lorem Ipsum</a>
                <a href="" class="hover:text-green-600">Lorem Ipsum</a>
             </div>

            <!-- Middle Right -->
             <div class="flex flex-col w-full">
                <h1 class="text-lg font-semibold mb-2">Terms & Privacy</h1>
                <a href="" class="hover:text-orange-600">Lorem Ipsum</a>
                <a href="" class="hover:text-orange-600">Lorem Ipsum</a>
                <a href="" class="hover:text-orange-600">Lorem Ipsum</a>
             </div>
            <!--  Right -->
             <div class="flex flex-col w-full gap-2">
                <h1 class="text-xl font-semibold mb-2">Contact</h1>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
                <h5 class="font-semibold">Email &nbsp;:&nbsp;xxxxx@mail.com</h5>
                <h5 class="font-semibold">Telp &nbsp;:&nbsp;xxxx-xxx</h5>

                <div class="flex flex-col mt-2">
                    <h1 class="font-semibold">Social Media:</h1>
                    <div class="flex gap-2 items-center">
                        <a href=""><Icon icon="mdi:facebook" class="text-blue-500 text-2xl"/></a>
                        <a href=""><Icon icon="mdi:instagram" class="text-orange-500 text-2xl"/></a>
                        <a href=""><Icon icon="mdi:twitter" class="text-blue-500 text-2xl"/></a>
                        <a href=""><Icon icon="mdi:youtube" class="text-red-500 text-2xl"/></a>
                        
                    </div>
                </div>
             </div>
         </div>

         <!-- copyright -->
          <div class="w-full flex justify-center border-t-2 border-gray-300 mt-10">
            <div class="max-w-[80%] flex flex-col items-center pt-2">
                <p class="text-lg">&copy;2026 - RYS | Store</p>
                <p class="text-black/70">All Right Reserved</p>
            </div>
          </div>

    </footer>
</template>

<script setup>
import { Icon } from '@iconify/vue';




</script>
