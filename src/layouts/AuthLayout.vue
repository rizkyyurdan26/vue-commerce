<template>
    <div class="flex flex-col
    ">

        <HeaderComponent/>
    
        <main >
            <router-view/>
        </main>
    
        <FooterComponent/>
    </div>
</template>

<script setup>
import FooterComponent from '../components/layout/FooterComponent.vue';
import HeaderComponent from '../components/layout/HeaderComponent.vue';


</script>
