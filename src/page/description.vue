<template>
  <SkeletonPage v-if="loading" />

  
  <div v-else-if="!game" class="min-h-screen bg-linear-to-b from-slate-900 to-slate-800 flex items-center justify-center">
    <div class="text-white text-2xl">Game not found</div>
  </div>
  
  <div v-else class="min-h-screen text-white overflow-hidden" :style="{
    backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.85) 50%, rgba(15, 23, 42, 0.7) 100%), url('${game.descriptionBg || game.image}')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed'
  }">
    <!-- Back Button -->
    <button
      @click="goBack"
      class="m-5 top-24 left-8 z-10 flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-full transition-colors duration-200 text-white font-semibold"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M15 19l-7-7 7-7"></path>
      </svg>
      Back
    </button>

    <!-- Main Content Container -->
    <div class="container mx-auto px-8 pt-8 pb-12">
      <!-- Hero Section with Image and Info -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <!-- Left Section: Game Image and Basic Info -->
        <div class="lg:col-span-1 flex flex-col gap-6">
          <!-- Game Image -->
          <div class="rounded-lg overflow-hidden shadow-2xl">
            <img
              :src="game.image"
              :alt="game.title"
              class="w-full h-64 object-cover"
            />
          </div>

          <!-- Developer Info -->
          <div class="bg-slate-800/40 backdrop-blur-md rounded-xl p-4 space-y-3 border border-slate-700/50">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-linear-to-br from-slate-500 to-slate-800 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#fff">
                  <circle cx="12" cy="6" r="4"/>
                  <path d="M20 17.5c0 2.485 0 4.5-8 4.5s-8-2.015-8-4.5S7.582 13 12 13s8 2.015 8 4.5"/>
                </svg>
              </div>
              <div>
                <p class="text-sm text-slate-400">Developer</p>
                <p class="font-bold text-white">{{ game.developer }}</p>
              </div>
            </div>
          </div>

          <!-- Price and Download Button -->
          <div class="bg-linear-to-br from-slate-800/50 to-slate-700/40 backdrop-blur-md rounded-xl p-4 space-y-3 border border-slate-700/50">
            <div class="flex justify-between items-center">
              <div class="text-3xl font-bold text-green-400">{{ game.price }}</div>
              <div v-if="game.version" class="text-xs text-slate-500">v{{ game.version }}</div>
            </div>
            <button 
              @click="handleDownloadAction"
              class="w-full bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 rounded-lg transition-all duration-200 active:scale-95 shadow-lg flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              <span>Download Now</span>
            </button>
            <p v-if="game.fileSize" class="text-center text-[10px] text-slate-500">Size: {{ formatFileSize(game.fileSize) }}</p>
          </div>

          <!-- Platform Icons -->
          <div class="bg-slate-800/40 backdrop-blur-md rounded-xl p-4 border border-slate-700/50">
            <p class="text-sm text-slate-400 mb-3">Available On</p>
            <div class="flex gap-3">
              <div v-if="game.platforms.includes('android')" class="flex-1 flex items-center justify-center bg-slate-700/50 backdrop-blur-sm rounded-lg p-3 hover:bg-slate-600 transition-colors cursor-pointer border border-slate-600/50">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#fff">
                  <path fill-rule="evenodd" d="M7.016 1.646a.5.5 0 0 1 .708 0l1.105 1.106A5.6 5.6 0 0 1 11.647 2h.706a5.6 5.6 0 0 1 2.82.753l1.107-1.107a.5.5 0 1 1 .707.708l-.984.984A5.64 5.64 0 0 1 18 7.648a.353.353 0 0 1-.353.352H6.353A.353.353 0 0 1 6 7.647c0-1.728.776-3.275 2-4.31l-.984-.983a.5.5 0 0 1 0-.708M10.5 5.25a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3.724.75a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5" clip-rule="evenodd"/>
                  <path d="M4 8.947a1 1 0 0 0-1 1v6a1 1 0 0 0 2 0v-6a1 1 0 0 0-1-1m3 0a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1zm12.21 1a1 1 0 1 1 2 0v6a1 1 0 0 1-2 0zM7.793 21a.293.293 0 0 0-.293.294v.206a1.75 1.75 0 1 0 3.5 0v-.206a.293.293 0 0 0-.293-.294zm5.207.294c0-.163.131-.294.293-.294h2.913c.163 0 .294.131.294.294v.206a1.75 1.75 0 1 1-3.5 0z"/>
                </svg>
              </div>
              <div v-if="game.platforms.includes('windows')" class="flex-1 flex items-center justify-center bg-slate-700/50 backdrop-blur-sm rounded-lg p-3 hover:bg-slate-600 transition-colors cursor-pointer border border-slate-600/50">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#fff">
                  <path d="m3.001 5.479l7.377-1.016v7.127H3zm0 13.042l7.377 1.017v-7.04H3zm8.188 1.125L21.001 21v-8.502h-9.812zm0-15.292v7.236h9.812V3z"/>
                </svg>
              </div>
              <div v-if="game.platforms.includes('playstation')" class="flex-1 flex items-center justify-center bg-slate-700/50 backdrop-blur-sm rounded-lg p-3 hover:bg-slate-600 transition-colors cursor-pointer border border-slate-600/50">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#fff">
                  <path d="M22.585 17.011c-.43.543-1.483.93-1.483.93l-7.832 2.817V18.68l5.764-2.057c.654-.234.754-.566.223-.74s-1.492-.125-2.147.111l-3.84 1.354v-2.155l.221-.076s1.11-.393 2.67-.566c1.561-.172 3.472.024 4.972.593c1.69.535 1.88 1.323 1.452 1.866m-8.57-3.537V8.162c0-.624-.115-1.198-.7-1.36c-.447-.144-.725.272-.725.895V21l-3.583-1.139V4c1.523.283 3.743.953 4.936 1.355c3.035 1.043 4.064 2.342 4.064 5.267c0 2.851-1.758 3.932-3.992 2.852m-11.583 4.99c-1.736-.49-2.025-1.51-1.234-2.097c.731-.542 1.975-.95 1.975-.95l5.138-1.83v2.086l-3.698 1.325c-.653.234-.753.566-.223.74c.532.175 1.493.125 2.147-.11l1.774-.644v1.865l-.354.06c-1.774.29-3.663.169-5.525-.445"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Section: Title, Rating, and Description -->
        <div class="lg:col-span-2 flex flex-col gap-6">
          <!-- Title Section -->
          <div class="space-y-3">
            <h1 class="text-5xl font-bold">{{ game.title }}</h1>
            <div class="flex items-center gap-4">
              <div class="flex items-center gap-2 bg-yellow-500 text-slate-900 px-4 py-2 rounded-lg font-bold text-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                {{ game.averageRating || game.rating || '0.0' }} <span class="text-xs ml-1">({{ game.ratingCount || 0 }} ratings)</span>
              </div>
              <div v-if="game.esrb" class="flex items-center gap-2 bg-slate-700/50 px-4 py-2 rounded-lg border border-slate-600/50 hover:bg-slate-700 transition">
                <img :src="getEsrbImage(game.esrb)" :alt="game.esrb" class="h-10 w-auto object-contain">
              </div>
            </div>
          </div>

          <!-- Description -->
          <div class="space-y-3">
            <h2 class="text-xl font-semibold text-slate-300">About</h2>
            <p class="text-slate-300 leading-relaxed text-lg">
              {{ game.description }}
            </p>
            <div v-if="game.descriptionGif" class="mt-4 rounded-xl overflow-hidden shadow-lg border border-slate-700/50">
              <img :src="game.descriptionGif" alt="Description GIF" class="w-full object-cover">
            </div>
          </div>

          <!-- Features -->
          <div class="space-y-3">
            <h2 class="text-xl font-semibold text-slate-300">Features</h2>
            <ul class="space-y-2">
              <li v-for="(feature, index) in game.features" :key="index" class="flex gap-3 text-slate-300">
                <span class="text-teal-400 font-bold mt-1">✓</span>
                <span>{{ feature }}</span>
              </li>
            </ul>
            <div v-if="game.featuresGif" class="mt-4 rounded-xl overflow-hidden shadow-lg border border-slate-700/50">
              <img :src="game.featuresGif" alt="Features GIF" class="w-full object-cover">
            </div>
          </div>
        </div>
      </div>

      <!-- Galleries/Screenshots Section -->
      <div class="mb-12">
        <h2 class="text-2xl font-bold mb-6">Gallery</h2>
        <div class="flex overflow-x-auto gap-4 pb-6 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800/40">
          <div 
            v-for="(img, index) in (game.gallery && game.gallery.length > 0 ? game.gallery : [game.image])" 
            :key="index" 
            class="flex-none w-[85%] md:w-[60%] lg:w-[45%] snap-center rounded-xl overflow-hidden aspect-video cursor-pointer group bg-slate-800/40 backdrop-blur-md border border-slate-700/50 hover:border-slate-500 transition-all duration-500 relative shadow-lg"
          >
            <img
              :src="img"
              :alt="`Gallery ${index + 1}`"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        </div>
      </div>

      <!-- Rating and Comments Section -->
      <div class="bg-linear-to-r from-slate-800/40 to-slate-700/40 backdrop-blur-md border border-slate-700/50 rounded-xl p-6 hover:border-slate-600 transition-all duration-300 mb-12">
        <h2 class="text-xl font-semibold mb-4">Rate This Game</h2>
        <div v-if="!isLoggedIn" class="bg-slate-700/50 border border-slate-600 rounded-lg p-4 mb-4">
          <p class="text-slate-300 mb-3">Please login to rate this game</p>
          <button 
            @click="$router.push('/login')"
            class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition"
          >
            Go to Login
          </button>
        </div>
        <div v-else class="space-y-4">
          <!-- Star Rating -->
          <div class="flex items-center gap-4">
            <div class="flex gap-1">
              <button
                v-for="star in 5"
                :key="star"
                @click="userRating = star"
                :class="[
                  'text-4xl transition-all duration-200',
                  userRating >= star ? 'text-yellow-400 scale-110' : 'text-slate-600 hover:text-yellow-300'
                ]"
              >
                ★
              </button>
            </div>
            <div v-if="userRating > 0">
              <div class="text-2xl font-bold text-yellow-400">{{ userRating }}/5</div>
            </div>
          </div>

          <!-- Comment Input -->
          <div class="space-y-2">
            <label class="block text-sm text-slate-300">Add a comment (optional)</label>
            <textarea
              v-model="userComment"
              placeholder="Share your thoughts about this game..."
              class="w-full bg-slate-700/40 border border-slate-600/50 rounded-lg p-3 text-white placeholder-slate-500 focus:outline-none focus:border-slate-500 resize-none"
              rows="3"
            ></textarea>
          </div>

          <!-- Submit Button -->
          <div class="flex gap-2">
            <button
              @click="submitRating"
              :disabled="userRating === 0 || ratingSubmitting"
              :class="[
                'px-6 py-2 rounded-lg font-semibold transition-all duration-200',
                userRating === 0 
                  ? 'bg-slate-600 text-slate-400 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700 text-white active:scale-95'
              ]"
            >
              {{ ratingSubmitting ? 'Saving...' : 'Submit Rating' }}
            </button>
            <div v-if="ratingSubmitted" class="flex items-center gap-2 text-green-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Rating saved
            </div>
          </div>
        </div>

        <!-- Stats -->
        <div class="mt-4 pt-4 border-t border-slate-700">
          <p class="text-sm text-slate-400">Average rating: <span class="text-yellow-400 font-bold">{{ (game.averageRating || 0) }}</span>/5 from <span class="text-white font-semibold">{{ game.ratingCount || 0 }}</span> players</p>
        </div>
      </div>

      <!-- Comments and Reviews Section -->
      <div v-if="game.ratings && game.ratings.length > 0" class="bg-linear-to-r from-slate-800/40 to-slate-700/40 backdrop-blur-md border border-slate-700/50 rounded-xl p-6 hover:border-slate-600 transition-all duration-300">
        <h2 class="text-xl font-semibold mb-6">Player Reviews ({{ game.ratings.length }})</h2>
        <div class="space-y-4">
          <div 
            v-for="(rating, index) in game.ratings.slice().reverse()"
            :key="index"
            class="bg-slate-700/30 border border-slate-600/30 rounded-lg p-4 space-y-2 hover:border-slate-600 transition-colors"
          >
            <!-- Header with user and rating -->
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-linear-to-br from-blue-400 to-green-600 flex items-center justify-center text-white font-bold text-sm">
                  {{ rating.username ? rating.username.charAt(0).toUpperCase() : '?' }}
                </div>
                <div>
                  <p class="font-semibold text-white">{{ rating.username || 'Anonymous' }}</p>
                  <p class="text-xs text-slate-500">
                    {{ formatDate(rating.createdAt) }}
                  </p>
                </div>
              </div>
              <div class="flex items-center gap-1 bg-yellow-500 text-slate-900 px-2 py-1 rounded-lg font-bold text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                {{ rating.rating }}/5
              </div>
            </div>

            <!-- Comment -->
            <div v-if="rating.comment" class="text-slate-300 leading-relaxed">
              {{ rating.comment }}
            </div>
            <div v-else class="text-slate-500 italic text-sm">
              No comment provided
            </div>
          </div>
        </div>
      </div>

      <!-- Social Media Section -->
      <div v-if="game.twitter" class="bg-linear-to-r from-slate-800/40 to-slate-700/40 backdrop-blur-md border border-slate-700/50 rounded-xl p-6 hover:border-slate-600 transition-all duration-300">
        <h2 class="text-xl font-semibold mb-4">Follow the Developer</h2>
        <div class="flex items-center gap-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#1DA1F2">
            <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 9-2 9-2"/>
          </svg>
          <div class="text-slate-300">{{ game.twitter }}</div>
        </div>
      </div>
    </div>

    <!-- Donation/Payment Modal -->
    <div v-if="showDonationModal" class="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div class="bg-slate-800 border border-slate-700 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
        <div class="bg-linear-to-r from-blue-600 to-green-600 p-6">
          <h3 class="text-2xl font-bold text-white">Support the Developer</h3>
          <p class="text-blue-100 text-sm mt-1">Your contribution helps continue development!</p>
        </div>
        
        <div class="p-6 space-y-6">
          <div class="flex items-center gap-4 bg-slate-700/50 p-4 rounded-xl">
            <img :src="game.image" class="w-16 h-16 rounded object-cover shadow-lg">
            <div>
              <p class="font-bold text-white text-lg">{{ game.title }}</p>
              <p class="text-slate-400 text-sm">by {{ game.developer }}</p>
            </div>
          </div>

          <div class="space-y-3">
            <label class="block text-sm font-semibold text-slate-300">Donation Amount (USD)</label>
            <div class="grid grid-cols-3 gap-2">
              <button 
                v-for="amt in [2, 5, 10]" 
                :key="amt"
                @click="donationAmount = amt"
                :class="['py-2 rounded-lg border-2 font-bold transition-all', donationAmount === amt ? 'bg-green-600 border-green-400 text-white shadow-lg shadow-green-500/20' : 'bg-slate-700 border-slate-600 text-slate-300 hover:border-slate-500']"
              >
                ${{ amt }}
              </button>
            </div>
            <div class="relative">
              <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input 
                v-model="donationAmount"
                type="number" 
                min="0"
                step="0.5"
                placeholder="Custom amount"
                class="w-full bg-slate-700 border border-slate-600 rounded-lg py-3 pl-8 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              >
            </div>
          </div>

          <div class="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
            <p class="text-xs text-slate-400 mb-2">Select Payment Method</p>
            <div class="flex gap-4 justify-center">
              <div class="bg-slate-800 p-2 rounded border border-slate-700 hover:border-blue-500 transition cursor-pointer">
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" class="h-6 w-auto">
              </div>
              <div class="bg-slate-800 p-2 rounded border border-slate-700 hover:border-green-500 transition cursor-pointer">
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" class="h-6 w-auto">
              </div>
            </div>
          </div>
        </div>

        <div class="p-6 bg-slate-900/30 flex gap-3">
          <button 
            @click="processDonation"
            class="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all active:scale-95"
          >
            Support & Download
          </button>
          <button 
            @click="showDonationModal = false"
            class="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
    </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import SkeletonPage from '../components/SkeletonPage.vue';

const router = useRouter();
const route = useRoute();
const game = ref(null);
const loading = ref(true);
const userRating = ref(0);
const userComment = ref('');
const ratingSubmitting = ref(false);
const ratingSubmitted = ref(false);
const showDonationModal = ref(false);
const donationAmount = ref(5);

const esrbMap = {
  'E': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/ESRB_2013_Everyone.svg/960px-ESRB_2013_Everyone.svg.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  'E10+': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/ESRB_2013_Everyone_10%2B.svg/960px-ESRB_2013_Everyone_10%2B.svg.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  'T': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/ESRB_2013_Teen.svg/960px-ESRB_2013_Teen.svg.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  'M': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/ESRB_2013_Mature.svg/960px-ESRB_2013_Mature.svg.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
  'AO': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/ESRB_2013_Adults_Only_18%2B.svg/960px-ESRB_2013_Adults_Only_18%2B.svg.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail'
};


const getEsrbImage = (text) => {
  if (!text) return esrbMap['E'];
  const key = text.split(' ')[0].toUpperCase();
  return esrbMap[key] || esrbMap['E'];
};

const formatFileSize = (bytes) => {
  if (!bytes) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const isLoggedIn = computed(() => {
  return !!localStorage.getItem('user');
});

const getAuthToken = () => {
  const user = localStorage.getItem('user');
  if (user) {
    try {
      const userData = JSON.parse(user);
      return userData.token;
    } catch (e) {
      return null;
    }
  }
  return null;
};

const getUserId = () => {
  const user = localStorage.getItem('user');
  if (user) {
    try {
      const userData = JSON.parse(user);
      return userData.id || userData.email;
    } catch (e) {
      return null;
    }
  }
  return null;
};

const getUsername = () => {
  const user = localStorage.getItem('user');
  if (user) {
    try {
      const userData = JSON.parse(user);
      return userData.username || userData.email;
    } catch (e) {
      return null;
    }
  }
  return null;
};

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  return date.toLocaleDateString();
};

onMounted(async () => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const gameId = route.params.id;
    const response = await fetch(`${apiUrl}/api/games/${gameId}`);
    
    if (!response.ok) {
      throw new Error('Game not found');
    }
    
    game.value = await response.json();
  } catch (error) {
    console.error('Error loading game:', error);
  } finally {
    loading.value = false;
  }
});

const submitRating = async () => {
  if (!isLoggedIn.value) {
    router.push('/login');
    return;
  }

  if (userRating.value === 0) {
    alert('Please select a rating');
    return;
  }

  ratingSubmitting.value = true;
  ratingSubmitted.value = false;

  try {
    const userId = getUserId();
    const username = getUsername();
    if (!userId) {
      throw new Error('User not authenticated');
    }

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const response = await fetch(`${apiUrl}/api/games/${game.value._id || game.value.id}/rate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        userId,
        username,
        rating: userRating.value,
        comment: userComment.value
      })
    });

    if (!response.ok) {
      throw new Error('Failed to submit rating');
    }

    const data = await response.json();
    
    // Update game with new rating
    if (game.value) {
      game.value.averageRating = data.averageRating;
      game.value.ratingCount = data.ratingCount;
      game.value.ratings = data.ratings || [];
    }

    ratingSubmitted.value = true;
    userRating.value = 0;
    userComment.value = '';
    
    setTimeout(() => {
      ratingSubmitted.value = false;
    }, 2000);
  } catch (error) {
    console.error('Error submitting rating:', error);
    alert('Failed to submit rating. Please try again.');
  } finally {
    ratingSubmitting.value = false;
  }
};

const goBack = () => {
  router.push({ name: 'Gallery' });
};

const handleDownloadAction = async () => {
  if (game.value.pricingType === 'donation') {
    showDonationModal.value = true;
  } else if (game.value.pricingType === 'must-pay') {
    alert('Payment system for premium games is coming soon! For now, only free and donation games are available.');
  } else {
    // Free download
    await triggerDownload();
  }
};

const processDonation = async () => {
  // Simulate payment processing
  alert(`Thank you for your donation of $${donationAmount.value}! Your download will start now.`);
  showDonationModal.value = false;
  await triggerDownload();
};

const triggerDownload = async () => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    // Increment download count on server
    await fetch(`${apiUrl}/api/games/${game.value._id || game.value.id}/download`, {
      method: 'POST'
    });
    
    if (game.value.fileUrl) {
      window.open(game.value.fileUrl, '_blank');
    } else {
      // Create a dummy download for demonstration if no fileUrl exists
      const blob = new Blob(['Demo game file content'], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${game.value.title.replace(/\s+/g, '_')}_v${game.value.version || '1.0.0'}.zip`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    }
    
    // Update local count
    if (game.value) {
      game.value.downloads = (game.value.downloads || 0) + 1;
    }
  } catch (error) {
    console.error('Download error:', error);
  }
};
</script>

<style scoped>
/* Add smooth transitions and animations if needed */
</style>
