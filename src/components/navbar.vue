<template>
  <nav class="bg-linear-to-r from-blue-600 via-emerald-500 to-green-400 shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-24">
        <!-- Logo -->
        <div class="flex items-center space-x-3">
          <div class="w-24 h-24 rounded-full flex items-center justify-center font-bold">
            <img src="../assets/logo-search-grid-2x-removebg-preview 2 (1).png" alt="" class="w-40 bg-amber-50 rounded-full p-1" />
          </div>
          <span class="text-white text-3xl font-bold">IndiePoint</span>
        </div>

        <!-- Search Bar -->
        <div class="hidden md:block flex-1 max-w-2xl mx-12">
          <div class="relative">
            <input
              type="text"
              placeholder="Search it!"
              class="w-full px-6 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-white bg-white shadow-lg text-gray-800 placeholder-gray-500 font-semibold text-lg"
            />
            <button class="absolute right-5 top-3.5 text-gray-600 hover:text-gray-800">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Navigation Links and Auth Buttons -->
        <div class="flex items-center space-x-6">
          <router-link
            to="/"
            class="text-white hover:text-gray-100 font-medium transition-colors"
          >
            Home
          </router-link>
          <router-link
            to="/games"
            class="text-white hover:text-gray-100 font-medium transition-colors"
          >
            Games
          </router-link>

          <!-- Auth Buttons -->
          <button class="px-4 py-2 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors flex items-center space-x-1">
            <span>★</span>
            <span>Log in</span>
          </button>
          <button class="px-4 py-2 rounded-full bg-gray-800 text-white font-semibold hover:bg-gray-900 transition-colors">
            Register
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
// Navbar component
</script>

<style scoped>
/* Tailwind styles are applied via class names */
</style>
