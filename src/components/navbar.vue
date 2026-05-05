<template>
  <nav class="bg-linear-to-r from-blue-600 via-emerald-500 to-green-400 shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-24">
        <div class="flex items-center space-x-3">
          <div class="w-21 h-21 flex items-center justify-center font-bold bg-amber-50 rounded-full">
            <img src="../assets/logo.png" alt="IndiePoint Logo" class="w-40 p-2" />
          </div>
          <span class="text-white text-3xl font-bold">IndiePoint</span>
        </div>

        <div class="hidden md:block flex-1 max-w-2xl mx-12"> 
          <div class="relative">
            <input
              v-model="searchInput"
              type="text"
              placeholder="Search it!"
              class="w-full px-6 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-white bg-white shadow-lg text-gray-800 placeholder-gray-500 font-semibold text-lg"
              @keydown.enter="handleSearch"
            />
            <button
              class="absolute right-5 top-3.5 text-gray-600 hover:text-gray-800 transition-colors"
              @click="handleSearch"
              type="button"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>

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
          <router-link
            v-if="isLoggedIn && userRole === 'developer'"
            to="/developer"
            class="text-white hover:text-gray-100 font-medium transition-colors"
          >
            Developer
          </router-link>

          <template v-if="!isLoggedIn">
            <button
              class="px-4 py-2 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors flex items-center space-x-1"
              @click="router.push('/login')"
              type="button"
            >
              <span>★</span>
              <span>Log in</span>
            </button>
            <button
              class="px-4 py-2 rounded-full bg-gray-800 text-white font-semibold hover:bg-gray-900 transition-colors"
              @click="router.push('/signup')"
              type="button"
            >
              Register
            </button>
          </template>

          <div v-else class="flex items-center space-x-4">
            <span class="text-white font-semibold">{{ userName }}</span>
            <button
              @click="handleLogout"
              type="button"
              class="px-4 py-2 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors"
            >
              Log out
            </button>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const searchInput = ref('');
const isLoggedIn = ref(false);
const userName = ref('');
const userRole = ref('user');

onMounted(() => {
  checkAuth();
});

const checkAuth = () => {
  const user = localStorage.getItem('user');
  if (user) {
    isLoggedIn.value = true;
    const userData = JSON.parse(user);
    userName.value = userData.username || userData.email.split('@')[0];
    userRole.value = userData.role || 'user';
  }
};

const handleSearch = () => {
  if (searchInput.value.trim()) {
    router.push({
      name: 'Gallery',
      query: { search: searchInput.value }
    });
  }
};

const handleLogout = async () => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    await fetch(`${apiUrl}/api/auth/logout`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
  } catch (error) {
    console.error('Logout error:', error);
  }

  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
  isLoggedIn.value = false;
  router.push('/');
};
</script>

<style scoped>
/* Tailwind styles are applied via class names */
</style>
