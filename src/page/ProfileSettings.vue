<template>
  <div class="min-h-screen bg-slate-900">
    <!-- Header -->
    <div class="bg-slate-700 border border-slate-600 shadow-xl">
      <div class="max-w-7xl mx-auto px-4 py-10">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-4xl font-bold text-white flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12a5 5 0 100-10 5 5 0 000 10zM2.5 20c0-2 2.5-5 9.5-5s9.5 3 9.5 5v2h-19v-2z"/>
              </svg>
              <span>Profile Settings</span>
            </h1>
            <p class="text-blue-100 mt-2">Customize your public profile and preferences</p>
          </div>
          <router-link to="/" class="bg-slate-600 hover:bg-slate-500 text-white font-semibold py-2 px-4 rounded-lg transition">
            ← Back
          </router-link>
        </div>
      </div>
    </div>

    <!-- Notification -->
    <div v-if="successMessage" class="bg-green-500 text-white px-4 py-3 flex justify-between items-center sticky top-0 z-99 shadow-lg">
      <div class="flex items-center gap-3">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414L8.414 15 5.293 11.879a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l9-9a1 1 0 00-1.414-1.414L8.414 17.586 6.707 15.879a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l10-10a1 1 0 000-1.414z" clip-rule="evenodd" />
        </svg>
        <span>{{ successMessage }}</span>
      </div>
      <button @click="successMessage = ''" class="text-lg font-bold">&times;</button>
    </div>

    <!-- Main Content -->
    <div class="max-w-4xl mx-auto px-4 py-8">
      <!-- Profile Section -->
      <div class="bg-slate-700 rounded-lg overflow-hidden border border-slate-600 shadow-xl mb-6">
        <div class="p-6 border-b border-slate-600 bg-slate-800">
          <h2 class="text-xl font-bold text-white">Public Profile</h2>
          <p class="text-slate-400 text-sm mt-1">This information will be visible on your public profile</p>
        </div>

        <form @submit.prevent="saveProfile" class="p-8 space-y-6">
          <!-- Username Display (Read-only) -->
          <div>
            <label class="block text-sm font-semibold text-slate-300 mb-2">Username</label>
            <div class="px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-slate-300">
              {{ userData.username }}
            </div>
            <p class="text-xs text-slate-400 mt-1">Your username cannot be changed</p>
          </div>

          <!-- Bio -->
          <div>
            <label class="block text-sm font-semibold text-slate-300 mb-2">Bio</label>
            <textarea
              v-model="formData.bio"
              maxlength="500"
              placeholder="Tell players about yourself and your games"
              rows="4"
              class="w-full px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition resize-none"
            ></textarea>
            <p class="text-xs text-slate-400 mt-1">{{ formData.bio.length }}/500 characters</p>
          </div>

          <!-- Website -->
          <div>
            <label class="block text-sm font-semibold text-slate-300 mb-2">Website</label>
            <input
              v-model="formData.website"
              type="url"
              placeholder="https://yourwebsite.com"
              class="w-full px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
            />
          </div>

          <!-- Social Links -->
          <div class="border-t border-slate-600 pt-6">
            <h3 class="text-lg font-bold text-white mb-4">Social Links</h3>
            
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-semibold text-slate-300 mb-2">Twitter/X</label>
                <div class="flex items-center gap-2">
                  <span class="text-slate-400">@</span>
                  <input
                    v-model="formData.socialLinks.twitter"
                    type="text"
                    placeholder="username"
                    class="flex-1 px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                  />
                </div>
              </div>

              <div>
                <label class="block text-sm font-semibold text-slate-300 mb-2">Discord</label>
                <input
                  v-model="formData.socialLinks.discord"
                  type="text"
                  placeholder="Your Discord username or server invite link"
                  class="w-full px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                />
              </div>

              <div>
                <label class="block text-sm font-semibold text-slate-300 mb-2">YouTube</label>
                <input
                  v-model="formData.socialLinks.youtube"
                  type="text"
                  placeholder="Your YouTube channel URL or username"
                  class="w-full px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                />
              </div>
            </div>
          </div>

          <!-- Preferences -->
          <div class="border-t border-slate-600 pt-6">
            <h3 class="text-lg font-bold text-white mb-4">Preferences</h3>
            
            <label class="flex items-center gap-3 p-4 bg-slate-600 rounded-lg cursor-pointer hover:bg-slate-500 transition">
              <input
                v-model="formData.preferences.notifications"
                type="checkbox"
                class="w-4 h-4 rounded"
              />
              <div>
                <p class="text-white font-medium">Email Notifications</p>
                <p class="text-xs text-slate-400 mt-1">Receive email updates about your games</p>
              </div>
            </label>
          </div>

          <!-- Save Button -->
          <div class="flex gap-4 pt-4 bg-slate-800 -mx-8 -mb-8 px-8 py-4 rounded-b-lg">
            <button
              type="submit"
              :disabled="savingProfile"
              class="flex-1 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 disabled:from-gray-600 disabled:to-gray-600 text-white font-bold py-3 rounded-lg transition transform hover:scale-105"
            >
              {{ savingProfile ? 'Saving...' : 'Save Profile' }}
            </button>
            <router-link to="/" class="flex-1 bg-slate-600 hover:bg-slate-500 text-white font-bold py-3 rounded-lg transition text-center">
              Cancel
            </router-link>
          </div>
        </form>
      </div>

      <!-- Account Section -->
      <div class="bg-slate-700 rounded-lg overflow-hidden border border-slate-600 shadow-xl">
        <div class="p-6 border-b border-slate-600 bg-slate-800">
          <h2 class="text-xl font-bold text-white">Account Information</h2>
        </div>

        <div class="p-8 space-y-4">
          <div>
            <label class="block text-sm font-semibold text-slate-300 mb-2">Email</label>
            <div class="px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-slate-300">
              {{ userData.email }}
            </div>
          </div>

          <div>
            <label class="block text-sm font-semibold text-slate-300 mb-2">Role</label>
            <div class="px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-slate-300 capitalize">
              {{ userData.role }}
            </div>
          </div>

          <div>
            <label class="block text-sm font-semibold text-slate-300 mb-2">Account Created</label>
            <div class="px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-slate-300">
              {{ new Date(userData.createdAt).toLocaleDateString() }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const savingProfile = ref(false);
const successMessage = ref('');

const userData = ref({
  username: '',
  email: '',
  role: '',
  createdAt: new Date()
});

const formData = ref({
  bio: '',
  website: '',
  socialLinks: {
    twitter: '',
    discord: '',
    youtube: ''
  },
  preferences: {
    notifications: true,
    theme: 'dark'
  }
});

onMounted(async () => {
  await loadProfile();
});

const loadProfile = async () => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const response = await fetch(`${apiUrl}/api/user/profile`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });

    if (response.ok) {
      const profile = await response.json();
      userData.value = {
        username: profile.username,
        email: profile.email,
        role: profile.role,
        createdAt: profile.createdAt || new Date()
      };

      formData.value = {
        bio: profile.bio || '',
        website: profile.website || '',
        socialLinks: profile.socialLinks || { twitter: '', discord: '', youtube: '' },
        preferences: profile.preferences || { notifications: true, theme: 'dark' }
      };
    } else if (response.status === 401) {
      router.push('/login');
    }
  } catch (error) {
    console.error('Error loading profile:', error);
  }
};

const saveProfile = async () => {
  savingProfile.value = true;

  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const response = await fetch(`${apiUrl}/api/user/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify({
        bio: formData.value.bio,
        website: formData.value.website,
        socialLinks: formData.value.socialLinks,
        preferences: formData.value.preferences
      })
    });

    if (response.ok) {
      successMessage.value = 'Profile updated successfully!';
      setTimeout(() => {
        successMessage.value = '';
      }, 3000);
    } else {
      console.error('Failed to save profile');
    }
  } catch (error) {
    console.error('Error saving profile:', error);
  } finally {
    savingProfile.value = false;
  }
};
</script>

<style scoped>
</style>
