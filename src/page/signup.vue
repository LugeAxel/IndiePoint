<template>
  <div class="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Logo/Header -->
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold text-white mb-2">IndiePoint</h1>
        <p class="text-slate-400">Games Point</p>
      </div>

      <!-- Signup Card -->
      <div class="bg-slate-700 rounded-lg shadow-2xl p-8 space-y-6">
        <div class="text-center">
          <h2 class="text-2xl font-bold text-white">Join IndiePoint</h2>
          <p class="text-slate-400 text-sm mt-2">Create your account to get started</p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSignup" class="space-y-4">
          <!-- Username Input -->
          <div>
            <label for="username" class="block text-sm font-medium text-slate-300 mb-2">Username</label>
            <input
              id="username"
              v-model="formData.username"
              type="text"
              required
              minlength="3"
              maxlength="20"
              pattern="^[a-zA-Z0-9_.-]+$"
              title="Username can only contain letters, numbers, underscores, dots and hyphens"
              placeholder="your_username"
              class="w-full px-4 py-2 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
            />
          </div>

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
              minlength="6"
              maxlength="128"
              placeholder="••••••••"
              class="w-full px-4 py-2 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
            />
            <p class="text-slate-400 text-xs mt-1">At least 6 characters</p>
          </div>

          <!-- Confirm Password Input -->
          <div>
            <label for="confirmPassword" class="block text-sm font-medium text-slate-300 mb-2">Confirm Password</label>
            <input
              id="confirmPassword"
              v-model="formData.confirmPassword"
              type="password"
              required
              placeholder="••••••••"
              class="w-full px-4 py-2 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
            />
          </div>

          <!-- Terms Checkbox -->
          <div class="flex items-center">
            <input
              id="terms"
              v-model="formData.agreeTerms"
              type="checkbox"
              class="w-4 h-4 rounded bg-slate-600 border-slate-500 text-green-500 focus:ring-2 focus:ring-green-500 cursor-pointer"
              required
            />
            <label for="terms" class="ml-2 text-sm text-slate-300 cursor-pointer">
              I agree to the
              <a href="#" class="text-green-400 hover:text-green-300">Terms of Service</a>
            </label>
          </div>

          <!-- Error Message -->
          <div v-if="errorMessage" class="p-3 bg-red-900 border border-red-700 rounded-lg text-red-200 text-sm">
            {{ errorMessage }}
          </div>

          <!-- Success Message -->
          <div v-if="successMessage" class="p-3 bg-green-900 border border-green-700 rounded-lg text-green-200 text-sm">
            {{ successMessage }}
          </div>

          <!-- Signup Button -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200 active:scale-95"
          >
            {{ loading ? 'Creating Account...' : 'Create Account' }}
          </button>
        </form>

        <!-- Sign In Link -->
        <div class="text-center">
          <p class="text-slate-400 text-sm">
            Already have an account?
            <router-link to="/login" class="text-green-400 hover:text-green-300 font-semibold transition-colors">
              Sign in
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

const router = useRouter();
const loading = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

const formData = ref({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false
});

const handleSignup = async () => {
  // Client-side validation
  if (formData.value.password !== formData.value.confirmPassword) {
    errorMessage.value = 'Passwords do not match';
    return;
  }

  if (formData.value.password.length < 6) {
    errorMessage.value = 'Password must be at least 6 characters';
    return;
  }

  if (!formData.value.agreeTerms) {
    errorMessage.value = 'You must agree to the terms of service';
    return;
  }

  loading.value = true;
  errorMessage.value = '';
  successMessage.value = '';

  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const response = await fetch(`${apiUrl}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username: formData.value.username,
        email: formData.value.email,
        password: formData.value.password
      })
    });

    const data = await response.json();

    if (!response.ok) {
      errorMessage.value = data.error || 'Registration failed';
      return;
    }

    // Store token
    localStorage.setItem('authToken', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    successMessage.value = 'Account created successfully! Redirecting...';
    
    setTimeout(() => {
      window.location.href = '/';
    }, 1500);
  } catch (error) {
    errorMessage.value = 'An error occurred. Please try again.';
    console.error('Signup error:', error);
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
