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
            class="font-medium transition-colors px-3 py-1.5 rounded-lg"
            :class="$route.path === '/' ? 'bg-white/20 text-white font-bold shadow-sm' : 'text-white/80 hover:text-white hover:bg-white/10'"
          >
            Home
          </router-link>
          <router-link
            to="/wishlist"
            class="font-medium transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
            :class="$route.path === '/wishlist' ? 'bg-white/20 text-white font-bold shadow-sm' : 'text-white/80 hover:text-white hover:bg-white/10'"
          >
            Wishlist
          </router-link>
          <router-link
            v-if="isLoggedIn && userRole === 'developer'"
            to="/developer"
            class="font-medium transition-colors px-3 py-1.5 rounded-lg"
            :class="$route.path === '/developer' ? 'bg-white/20 text-white font-bold shadow-sm' : 'text-white/80 hover:text-white hover:bg-white/10'"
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

          <!-- Profile Dropdown (Logged In) -->
          <div v-else class="relative" ref="profileRef">
            <button
              @click="showDropdown = !showDropdown"
              type="button"
              class="flex items-center gap-2.5 h-12 pl-2 pr-3 py-1 rounded-full transition-all duration-200 "
              :class="showDropdown ? 'bg-white/40' : 'hover:bg-white/30'"
            >
              <!-- Avatar with initial -->
              <div class="w-9 h-9 rounded-full bg-gradient-to-br from-slate-500 to-slate-800 flex items-center justify-center text-white font-bold text-sm shadow-md">
                {{ userInitial }}
              </div>
              <span class="text-white font-semibold text-sm max-w-[90px] truncate">{{ userName }}</span>
              <svg
                class="w-3.5 h-3.5 text-white/70 transition-transform duration-200"
                :class="{ 'rotate-180': showDropdown }"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <!-- Dropdown -->
            <Transition name="dropdown">
              <div v-if="showDropdown" class="profile-dropdown">
                <!-- User header -->
                <div class="px-4 py-3 border-b border-slate-700/60">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-gradient-to-br from-slate-500 to-slate-800 flex items-center justify-center text-white font-bold shadow-md">
                      {{ userInitial }}
                    </div>
                    <div class="min-w-0 flex-1">
                      <p class="text-white font-semibold text-sm truncate">{{ userName }}</p>
                      <p class="text-slate-400 text-xs truncate">{{ userEmail }}</p>
                      <span
                        class="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                        :class="userRole === 'developer'
                          ? 'bg-green-500/20 text-green-300 border border-green-400/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'"
                      >
                        {{ userRole }}
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Links -->
                <div class="py-1.5">
                  <router-link to="/profile" class="dropdown-link" @click="showDropdown = false">
                    <svg class="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 12a5 5 0 100-10 5 5 0 000 10zM2.5 20c0-2 2.5-5 9.5-5s9.5 3 9.5 5v2h-19v-2z"/>
                    </svg>
                    Profile Settings
                  </router-link>
                  <router-link to="/wishlist" class="dropdown-link" @click="showDropdown = false">
                    <svg class="w-4 h-4 text-pink-400" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                    My Wishlist
                  </router-link>
                  <router-link v-if="userRole === 'developer'" to="/developer" class="dropdown-link" @click="showDropdown = false">
                    <svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                    Dashboard
                  </router-link>
                  <router-link v-if="userRole === 'developer'" to="/earnings" class="dropdown-link" @click="showDropdown = false">
                    <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
                    </svg>
                    Earnings & Payouts
                  </router-link>
                </div>

                <!-- Logout -->
                <div class="border-t border-slate-700/60 py-1.5">
                  <button @click="handleLogout" type="button" class="dropdown-link dropdown-link-danger w-full text-left">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Log out
                  </button>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const searchInput = ref('');
const isLoggedIn = ref(false);
const userName = ref('');
const userEmail = ref('');
const userRole = ref('user');
const showDropdown = ref(false);
const profileRef = ref(null);

const userInitial = computed(() => {
  return userName.value ? userName.value.charAt(0).toUpperCase() : '?';
});

onMounted(() => {
  checkAuth();
  document.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside);
});

const handleClickOutside = (e) => {
  if (profileRef.value && !profileRef.value.contains(e.target)) {
    showDropdown.value = false;
  }
};

const checkAuth = () => {
  const user = localStorage.getItem('user');
  if (user) {
    isLoggedIn.value = true;
    const userData = JSON.parse(user);
    userName.value = userData.username || userData.email.split('@')[0];
    userEmail.value = userData.email || '';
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
  showDropdown.value = false;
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
/* Profile Dropdown */
.profile-dropdown {
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  width: 250px;
  background: rgba(15, 23, 42, 0.96);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(100, 116, 139, 0.3);
  border-radius: 14px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.4);
  overflow: hidden;
  z-index: 100;
}

.dropdown-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 16px;
  color: rgba(255, 255, 255, 0.75);
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.15s ease;
  text-decoration: none;
  cursor: pointer;
  border: none;
  background: none;
}
.dropdown-link:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.07);
}

.dropdown-link-danger {
  color: rgba(248, 113, 113, 0.85);
}
.dropdown-link-danger:hover {
  color: #f87171;
  background: rgba(248, 113, 113, 0.1);
}

/* Dropdown animation */
.dropdown-enter-active {
  animation: ddIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}
.dropdown-leave-active {
  animation: ddIn 0.15s cubic-bezier(0.16, 1, 0.3, 1) reverse;
}
@keyframes ddIn {
  from { opacity: 0; transform: translateY(-6px) scale(0.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
</style>
