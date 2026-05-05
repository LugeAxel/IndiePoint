<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import Navbar from './components/navbar.vue';

const route = useRoute();
const showNavbar = ref(true);

// Hide navbar on login page
watch(
  () => route.path,
  (newPath) => {
    showNavbar.value = newPath !== '/login';
  },
  { immediate: true }
);
</script>

<template>
  <div id="app">
    <Navbar v-if="showNavbar" />
    <router-view />
  </div>
</template>

<style scoped>
</style>