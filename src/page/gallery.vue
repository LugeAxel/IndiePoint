<template>
  <div class="min-h-screen">
    <!-- Skeleton -->
    <transition name="fade">
      <div v-show="loading" class="flex gap-6 p-8 justify-center flex-wrap">
        <SkeletonCard v-for="i in skeletonCount" :key="'skel-' + i" />
      </div>
    </transition>

    <!-- Content -->
    <transition name="fade">
      <div v-show="!loading" class="flex flex-col">
        <!-- Featured Games Banners -->
        <div v-if="featuredGames.length > 0" class="w-full relative h-[60vh] min-h-[400px] overflow-hidden bg-slate-900 mb-8">
          <transition-group name="banner-fade" tag="div" class="w-full h-full relative">
            <div 
              v-for="(game, index) in featuredGames" 
              v-show="index === currentBannerIndex"
              :key="'banner-' + game.id" 
              class="absolute inset-0 w-full h-full"
            >
              <!-- Background Image -->
              <div 
                class="absolute inset-0 bg-cover bg-center transition-transform duration-10000"
                :class="{'scale-105': index === currentBannerIndex}"
                :style="{ backgroundImage: `url(${game.image})` }"
              ></div>
              <!-- Overlay Gradient -->
              <div class="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
              <div class="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>

              <!-- Content -->
              <div class="absolute inset-0 flex items-center p-5">
                <div class="container mx-auto px-8 md:px-16 flex flex-col md:flex-row gap-8">
                  <div class="flex-1 max-w-2xl text-white space-y-6">
                    <div class="inline-block px-3 py-1 bg-green-500/20 border border-green-500/50 text-green-400 text-xs font-bold uppercase tracking-widest rounded-full backdrop-blur-sm">
                      Featured
                    </div>
                    <h2 class="text-5xl md:text-6xl font-bold leading-tight">{{ game.title }}</h2>
                    <p class="text-slate-300 text-lg line-clamp-3">{{ game.description }}</p>
                    <div class="flex gap-2 flex-wrap">
                      <span v-for="platform in game.platforms" :key="platform" class="px-3 py-1 bg-slate-800/60 border border-slate-700 text-slate-300 text-xs rounded-full capitalize backdrop-blur-sm">
                        {{ platform }}
                      </span>
                      <span class="px-3 py-1 bg-slate-800/60 border border-slate-700 text-yellow-400 font-bold text-xs rounded-full backdrop-blur-sm flex items-center gap-1">
                        ★ {{ game.averageRating || game.rating || '0.0' }}
                      </span>
                    </div>
                    <div class="pt-4 flex gap-4">
                      <button 
                        @click="goToDescription(game)"
                        class="px-8 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition-colors shadow-lg shadow-green-500/30 flex items-center gap-2"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd" />
                        </svg>
                        Play Now
                      </button>
                    </div>
                  </div>
                  
                  <!-- Screenshots Grid -->
                  <div class="hidden lg:grid grid-cols-2 gap-4 flex-1 self-center pl-12">
                    <div 
                      v-for="(img, i) in (game.gallery || []).slice(0, 4)" 
                      :key="i"
                      class="rounded-xl overflow-hidden aspect-video shadow-2xl border border-slate-700/50 hover:border-slate-500 transition-colors cursor-pointer group"
                      @click="goToDescription(game)"
                    >
                      <img :src="img" :alt="`${game.title} screenshot ${i+1}`" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </transition-group>

          <!-- Slider Controls -->
          <div class="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-20">
            <button 
              v-for="(_, index) in featuredGames" 
              :key="'dot-' + index"
              @click="setBanner(index)"
              class="w-3 h-3 rounded-full transition-all duration-300"
              :class="index === currentBannerIndex ? 'bg-green-400 w-8' : 'bg-slate-500/50 hover:bg-slate-400'"
              :aria-label="`Go to banner ${index + 1}`"
            ></button>
          </div>
          
          <button @click="prevBanner" class="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-slate-900/50 hover:bg-slate-800 text-white rounded-full backdrop-blur-sm border border-slate-700 transition-colors z-20">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button @click="nextBanner" class="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-slate-900/50 hover:bg-slate-800 text-white rounded-full backdrop-blur-sm border border-slate-700 transition-colors z-20">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>

        <!-- All Games Grid -->
        <div class="container mx-auto px-4">
          <h2 class="text-3xl font-bold text-white mb-8 pl-4 border-l-4 border-green-500">Discover Games</h2>
          <div class="flex gap-6 justify-center flex-wrap">
        <Card 
          v-for="game in games" 
          :key="game.id"
          :game="game"
          :wishlisted="isWishlisted(game)"
          @select-game="goToDescription"
          @wishlist-changed="onWishlistChanged"
        />
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import Card from '../components/card.vue';
import SkeletonCard from '../components/SkeletonCard.vue';

const router = useRouter();
const games = ref([]);
const loading = ref(true);
const wishlistIds = ref([]);

// dynamic skeleton count
const skeletonCount = computed(() => games.value.length || 8);

const currentBannerIndex = ref(0);
let bannerInterval = null;

const featuredGames = computed(() => {
  const featured = games.value.filter(g => g.isFeatured);
  if (featured.length > 0) return featured.slice(0, 5);
  // Fallback to top rated games if none explicitly featured
  return [...games.value].sort((a, b) => (parseFloat(b.averageRating || 0) - parseFloat(a.averageRating || 0))).slice(0, 5);
});

const nextBanner = () => {
  currentBannerIndex.value = (currentBannerIndex.value + 1) % featuredGames.value.length;
  resetBannerInterval();
};

const prevBanner = () => {
  currentBannerIndex.value = (currentBannerIndex.value - 1 + featuredGames.value.length) % featuredGames.value.length;
  resetBannerInterval();
};

const setBanner = (index) => {
  currentBannerIndex.value = index;
  resetBannerInterval();
};

const resetBannerInterval = () => {
  if (bannerInterval) clearInterval(bannerInterval);
  bannerInterval = setInterval(nextBanner, 5000);
};

onMounted(async () => {
  resetBannerInterval();
  const stored = localStorage.getItem('wishlistIds');
  if (stored) {
    wishlistIds.value = JSON.parse(stored);
  }

  // ⚠️ basic caching (prevents refetch on revisit)
  const cachedGames = localStorage.getItem('gamesCache');
  if (cachedGames) {
    games.value = JSON.parse(cachedGames);
    loading.value = false;
  }

  await loadGames();

  const token = localStorage.getItem('authToken');
  if (token) {
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const res = await fetch(`${apiUrl}/api/wishlist`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        wishlistIds.value = data.wishlist || [];
        localStorage.setItem('wishlistIds', JSON.stringify(wishlistIds.value));
      }
    } catch {}
  }
});

onUnmounted(() => {
  if (bannerInterval) clearInterval(bannerInterval);
});

const loadGames = async () => {
  const start = Date.now();

  try {
    const apiUrl = import.meta.env.VITE_API_URL;
    const response = await fetch(`${apiUrl}/api/games`);
    if (!response.ok) throw new Error('Failed to fetch games');

    let fetchedGames = await response.json();

    fetchedGames = fetchedGames.map(game => ({
      ...game,
      id: game.id || game._id
    }));

    games.value = fetchedGames;

    // cache it
    localStorage.setItem('gamesCache', JSON.stringify(fetchedGames));

  } catch (error) {
    console.error('Error loading games:', error);
  }

  // minimum loading time (avoid flicker)
  const elapsed = Date.now() - start;
  if (elapsed < 400) {
    await new Promise(r => setTimeout(r, 400 - elapsed));
  }

  loading.value = false;
};

const isWishlisted = (game) => {
  const id = String(game._id || game.id);
  return wishlistIds.value.includes(id);
};

const onWishlistChanged = ({ game, added }) => {
  const id = String(game._id || game.id);
  if (added) {
    if (!wishlistIds.value.includes(id)) wishlistIds.value.push(id);
  } else {
    wishlistIds.value = wishlistIds.value.filter(x => x !== id);
  }
};

const goToDescription = (game) => {
  router.push({ 
    name: 'Description', 
    params: { id: game._id || game.id }
  });
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.banner-fade-enter-active,
.banner-fade-leave-active {
  transition: opacity 0.8s ease;
}
.banner-fade-enter-from,
.banner-fade-leave-to {
  opacity: 0;
}
</style>