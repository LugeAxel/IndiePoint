<template>
  <div>
    <Navbar/>
  </div>
  <div class="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Logo/Header -->
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold text-white mb-2">IndiePoint</h1>
        <p class="text-slate-400">Games Point</p>
      </div>

      <!-- Login Card -->
      <div class="bg-slate-700 rounded-lg shadow-2xl p-8 space-y-6">
        <div class="text-center">
          <h2 class="text-2xl font-bold text-white">Welcome Back</h2>
          <p class="text-slate-400 text-sm mt-2">Sign in to your account</p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleLogin" class="space-y-4">
          <!-- Email Input -->
          <div>
            <label for="email" class="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
            <input
              id="email"
              v-model="formData.email"
              type="email"
              required
              maxlength="100"
              placeholder="you@example.com"
              class="w-full px-4 py-2 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
            />
          </div>

          <!-- Password Input -->
          <div>
            <label for="password" class="block text-sm font-medium text-slate-300 mb-2">Password</label>
            <input
              id="password"
              v-model="formData.password"
              type="password"
              required
              maxlength="128"
              placeholder="••••••••"
              class="w-full px-4 py-2 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
            />
          </div>

          <!-- Remember Me -->
          <div class="flex items-center">
            <input
              id="remember"
              v-model="formData.rememberMe"
              type="checkbox"
              class="w-4 h-4 rounded bg-slate-600 border-slate-500 text-green-500 focus:ring-2 focus:ring-green-500 cursor-pointer"
            />
            <label for="remember" class="ml-2 text-sm text-slate-300 cursor-pointer">Remember me</label>
          </div>

          <!-- Error Message -->
          <div v-if="errorMessage" class="p-3 bg-red-900 border border-red-700 rounded-lg text-red-200 text-sm">
            {{ errorMessage }}
          </div>

          <!-- Success Message -->
          <div v-if="successMessage" class="p-3 bg-green-900 border border-green-700 rounded-lg text-green-200 text-sm">
            {{ successMessage }}
          </div>

          <!-- Login Button -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200 active:scale-95"
          >
            {{ loading ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>

        <!-- Divider -->
        <div class="relative">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-slate-600"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-slate-700 text-slate-400">Or</span>
          </div>
        </div>

        <!-- Social Login Buttons -->
        <div class="space-y-2">
          <button
            type="button"
            class="w-full bg-slate-600 hover:bg-slate-500 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </button>
          <button
            type="button"
            class="w-full bg-slate-600 hover:bg-slate-500 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.745 12.27c0-.79-.3-1.54-.82-2.11v-2.49h-2.84v1.74c-.35-.17-.74-.27-1.15-.27-1.79 0-3.29 1.43-3.29 3.25s1.5 3.25 3.29 3.25c1.38 0 2.57-.89 3.02-2.05h2.91c-.26 1.37-1.04 2.53-2.21 3.31v2.77h2.84v-2.77c.77-.78 1.25-1.85 1.25-3.03zm-6.08 0c-.56 0-1.03-.47-1.03-1.05s.47-1.05 1.03-1.05 1.03.47 1.03 1.05-.47 1.05-1.03 1.05z"/>
              <path d="M12 24C5.373 24 0 18.627 0 12S5.373 0 12 0s12 5.373 12 12-5.373 12-12 12zm0-22.5C6.201 1.5 1.5 6.201 1.5 12S6.201 22.5 12 22.5s10.5-4.701 10.5-10.5S17.799 1.5 12 1.5z"/>
            </svg>
            Google
          </button>
        </div>

        <!-- Sign Up Link -->
        <div class="text-center">
          <p class="text-slate-400 text-sm">
            Don't have an account?
            <router-link to="/register" class="text-green-400 hover:text-green-300 font-semibold transition-colors">
              Sign up
            </router-link>
          </p>
        </div>
      </div>

      <!-- Footer -->
      <div class="text-center mt-8 text-slate-500 text-xs space-y-1">
        <p>© 2026 IndiePoint. All rights reserved.</p>
        <p class="space-x-4">
          <a href="#" class="hover:text-slate-400">Privacy Policy</a>
          <a href="#" class="hover:text-slate-400">Terms of Service</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Navbar from '../components/navbar.vue';

const router = useRouter();
const loading = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

const formData = ref({
  email: '',
  password: '',
  rememberMe: false
});

const handleLogin = async () => {
  loading.value = true;
  errorMessage.value = '';
  successMessage.value = '';

  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const response = await fetch(`${apiUrl}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: formData.value.email,
        password: formData.value.password
      })
    });

    const data = await response.json();

    if (!response.ok) {
      errorMessage.value = data.error || 'Login failed';
      return;
    }

    // Always store token and user data
    localStorage.setItem('authToken', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    successMessage.value = 'Login successful! Redirecting...';
    
    setTimeout(() => {
      window.location.href = '/';
    }, 1500);
  } catch (error) {
    errorMessage.value = 'An error occurred. Please try again.';
    console.error('Login error:', error);
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
input:focus {
  outline: none;
}
</style>
