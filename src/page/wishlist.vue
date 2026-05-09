<template>
  <div class="wishlist-page min-h-screen">

    <!-- Hero Header -->
    <div class="wishlist-hero">
      <div class="hero-glow"></div>
      <div class="max-w-7xl mx-auto px-6 pt-14 pb-10 relative z-10">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div class="flex items-center gap-3 mb-3">
              <div class="hero-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" class="w-7 h-7">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
              <span class="text-white/50 text-sm font-semibold uppercase tracking-widest">Your Collection</span>
            </div>
            <h1 class="text-5xl font-bold text-white mb-2">Wishlist</h1>
            <p class="text-white/50">
              {{ wishlistGames.length }} {{ wishlistGames.length === 1 ? 'game' : 'games' }} saved
            </p>
          </div>

          <!-- Sort controls -->
          <div v-if="wishlistGames.length > 0" class="flex items-center gap-3">
            <span class="text-white/40 text-sm">Sort by</span>
            <select v-model="sortBy" class="sort-select">
              <option value="added">Latest Release</option>
              <option value="title">Title A–Z</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading State (Skeleton) -->
    <div v-if="loading" class="max-w-7xl mx-auto px-6 pb-16 animate-pulse mt-8">
      <!-- Featured Skeleton -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 bg-slate-800/60 rounded-20 mb-6 p-6 min-h-[300px]">
        <div class="w-full h-full bg-slate-700 rounded-lg"></div>
        <div class="flex flex-col justify-center gap-4">
          <div class="h-10 bg-slate-700 rounded w-3/4"></div>
          <div class="h-4 bg-slate-700 rounded w-1/3"></div>
          <div class="h-20 bg-slate-700 rounded w-full"></div>
          <div class="h-10 bg-slate-700 rounded w-1/4 mt-4"></div>
        </div>
      </div>
      <!-- List Skeleton -->
      <div class="space-y-3">
        <div v-for="i in 3" :key="'w-skel-'+i" class="flex gap-4 p-4 bg-slate-800/50 rounded-16">
          <div class="w-20 h-14 bg-slate-700 rounded-lg shrink-0"></div>
          <div class="flex-1 space-y-2">
            <div class="h-5 bg-slate-700 rounded w-1/3"></div>
            <div class="h-3 bg-slate-700 rounded w-1/4"></div>
          </div>
          <div class="w-16 h-8 bg-slate-700 rounded self-center"></div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="wishlistGames.length === 0" class="max-w-lg mx-auto px-6 py-24 text-center">
      <div class="empty-heart mb-8">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" class="w-20 h-20 mx-auto text-white/20">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>
      <h2 class="text-2xl font-bold text-white mb-3">Nothing here yet</h2>
      <p class="text-white/40 mb-8 leading-relaxed">
        Browse our game library and tap the heart icon on any game to save it to your wishlist.
      </p>
      <router-link to="/" class="explore-btn">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
        </svg>
        Explore Games
      </router-link>
    </div>

    <!-- Wishlist Grid — Bento-style layout -->
    <div v-else class="max-w-7xl mx-auto px-6 pb-16">

      <!-- Featured item (first game, large) -->
      <div v-if="sortedGames.length > 0" class="featured-card mb-6" @click="goToGame(sortedGames[0])">
        <div class="featured-img-wrap">
          <img :src="sortedGames[0].image" :alt="sortedGames[0].title" class="featured-img"/>
          <div class="featured-overlay">
            <div class="featured-badge">Saved</div>
          </div>
        </div>
        <div class="featured-info">
          <div class="flex items-start justify-between gap-4 mb-4">
            <div>
              <p class="text-white/50 text-xs font-semibold uppercase tracking-widest mb-1">Featured</p>
              <h2 class="text-3xl font-bold text-white leading-tight">{{ sortedGames[0].title }}</h2>
              <p class="text-white/50 text-sm mt-1 flex items-center gap-1.5">
                <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 7a4 4 0 00-4 4v2a4 4 0 004 4h1a3 3 0 006 0h1a4 4 0 004-4v-2a4 4 0 00-4-4H6z"/>
                </svg>
                {{ sortedGames[0].developer || 'Indie Studio' }}
              </p>
            </div>
            <div class="rating-pill">
              <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              {{ sortedGames[0].averageRating || '—' }}
            </div>
          </div>
          <p class="text-white/50 text-sm leading-relaxed mb-6 line-clamp-3">{{ sortedGames[0].description }}</p>
          <div class="flex items-center justify-between">
            <span class="text-2xl font-bold text-green-400">{{ sortedGames[0].price }}</span>
            <div class="flex gap-3">
              <button @click.stop="removeFromWishlist(sortedGames[0])" class="remove-btn">
                Remove
              </button>
              <button @click.stop="goToGame(sortedGames[0])" class="play-btn-featured">View Game</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Rest of games — compact list style -->
      <div v-if="sortedGames.length > 1" class="space-y-3">
        <h3 class="text-white/40 text-xs font-bold uppercase tracking-widest mb-4">More in Wishlist</h3>
        <div
          v-for="game in sortedGames.slice(1)"
          :key="game.id"
          class="wishlist-row"
          @click="goToGame(game)"
        >
          <!-- Thumbnail -->
          <div class="row-thumb">
            <img :src="game.image" :alt="game.title" class="w-full h-full object-cover"/>
          </div>

          <!-- Info -->
          <div class="flex-1 min-w-0">
            <h4 class="text-white font-bold text-base truncate">{{ game.title }}</h4>
            <p class="text-white/45 text-xs mt-0.5">{{ game.developer || 'Indie Studio' }}</p>
            <!-- Platforms -->
            <div class="flex gap-1.5 mt-2">
              <span v-if="game.platforms?.includes('windows')" class="platform-tag">Windows</span>
              <span v-if="game.platforms?.includes('android')" class="platform-tag platform-android">Android</span>
              <span v-if="game.platforms?.includes('playstation')" class="platform-tag platform-ps">PS</span>
            </div>
          </div>

          <!-- Rating -->
          <div class="text-center hidden sm:block">
            <div class="flex items-center gap-1 text-yellow-400 font-bold">
              <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span class="text-sm">{{ game.averageRating || '—' }}</span>
            </div>
            <p class="text-white/30 text-xs mt-0.5">{{ game.ratingCount || 0 }} reviews</p>
          </div>

          <!-- Price + Actions -->
          <div class="flex items-center gap-3">
            <span class="text-green-400 font-bold text-sm">{{ game.price }}</span>
            <button @click.stop="removeFromWishlist(game)" class="row-remove-btn" title="Remove">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const loading = ref(true);
const wishlistGames = ref([]);
const sortBy = ref('added');

const sortedGames = computed(() => {
  const games = [...wishlistGames.value];
  if (sortBy.value === 'title') {
    return games.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy.value === 'rating') {
    return games.sort((a, b) => parseFloat(b.averageRating || 0) - parseFloat(a.averageRating || 0));
  }
  return games; // 'added' — server order
});

onMounted(async () => {
  await loadWishlist();
});

const loadWishlist = async () => {
  loading.value = true;
  try {
    const token = localStorage.getItem('authToken');
    if (!token) {
      router.push('/login');
      return;
    }
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const res = await fetch(`${apiUrl}/api/wishlist/games`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) {
      const games = await res.json();
      wishlistGames.value = games.map(g => ({ ...g, id: g.id || g._id }));
      // Sync to localStorage
      const ids = wishlistGames.value.map(g => String(g._id || g.id));
      localStorage.setItem('wishlistIds', JSON.stringify(ids));
    }
  } catch (e) {
    console.error('Error loading wishlist:', e);
  } finally {
    loading.value = false;
  }
};

const removeFromWishlist = async (game) => {
  const token = localStorage.getItem('authToken');
  if (!token) return;
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const gameId = String(game._id || game.id);
    await fetch(`${apiUrl}/api/wishlist/toggle`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ gameId })
    });
    wishlistGames.value = wishlistGames.value.filter(g => String(g._id || g.id) !== gameId);
    // Sync localStorage
    const ids = wishlistGames.value.map(g => String(g._id || g.id));
    localStorage.setItem('wishlistIds', JSON.stringify(ids));
  } catch (e) {
    console.error('Error removing from wishlist:', e);
  }
};

const goToGame = (game) => {
  router.push({ name: 'Description', params: { id: game._id || game.id } });
};
</script>

<style scoped>
/* Page bg */
.wishlist-page {
  background: linear-gradient(180deg, #0f172a 0%, #1e1b4b 40%, #0f172a 100%);
}

/* Hero */
.wishlist-hero {
  position: relative;
  background: linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(244,63,94,0.08) 100%);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  overflow: hidden;
}
.hero-glow {
  position: absolute;
  top: -80px;
  left: 50%;
  transform: translateX(-50%);
  width: 600px;
  height: 300px;
  background: radial-gradient(ellipse, rgba(244,63,94,0.12) 0%, transparent 70%);
  pointer-events: none;
}
.hero-icon {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(244,63,94,0.3), rgba(244,63,94,0.1));
  border: 1px solid rgba(244,63,94,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #f43f5e;
}

/* Sort select */
.sort-select {
  padding: 8px 14px;
  border-radius: 10px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12);
  color: #fff;
  font-size: 0.85rem;
  font-weight: 500;
  outline: none;
  cursor: pointer;
  transition: all 0.2s ease;
}
.sort-select:hover {
  background: rgba(255,255,255,0.1);
}
.sort-select option {
  background: #1e293b;
  color: #fff;
}

/* Loading spinner */
.loading-spinner {
  width: 44px;
  height: 44px;
  border: 3px solid rgba(244,63,94,0.15);
  border-top-color: #f43f5e;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Empty state heart pulse */
.empty-heart {
  animation: pulse 2.5s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 0.4; }
  50% { transform: scale(1.08); opacity: 0.6; }
}

.explore-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 28px;
  border-radius: 12px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff;
  font-weight: 700;
  font-size: 0.95rem;
  text-decoration: none;
  transition: all 0.25s ease;
  box-shadow: 0 8px 24px rgba(99,102,241,0.35);
}
.explore-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(99,102,241,0.45);
}

/* Featured card */
.featured-card {
  display: grid;
  grid-template-columns: 1fr;
  border-radius: 20px;
  overflow: hidden;
  background: rgba(30, 41, 59, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.08);
  cursor: pointer;
  transition: all 0.3s ease;
}
@media (min-width: 768px) {
  .featured-card {
    grid-template-columns: 1.2fr 1fr;
  }
}
.featured-card:hover {
  border-color: rgba(244,63,94,0.3);
  box-shadow: 0 0 0 1px rgba(244,63,94,0.2), 0 20px 60px rgba(0,0,0,0.3);
  transform: translateY(-2px);
}
.featured-img-wrap {
  position: relative;
  overflow: hidden;
  min-height: 280px;
}
.featured-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}
.featured-card:hover .featured-img {
  transform: scale(1.05);
}
.featured-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(244,63,94,0.2) 0%, transparent 60%);
  display: flex;
  align-items: flex-start;
  padding: 16px;
}
.featured-badge {
  padding: 5px 12px;
  border-radius: 20px;
  background: rgba(244,63,94,0.85);
  backdrop-filter: blur(8px);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
}
.featured-info {
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.rating-pill {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 20px;
  background: rgba(234,179,8,0.15);
  border: 1px solid rgba(234,179,8,0.25);
  color: #fbbf24;
  font-weight: 700;
  font-size: 0.85rem;
  white-space: nowrap;
  flex-shrink: 0;
}

.remove-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 9px 16px;
  border-radius: 10px;
  background: rgba(244,63,94,0.1);
  border: 1px solid rgba(244,63,94,0.25);
  color: #f43f5e;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.remove-btn:hover {
  background: rgba(244,63,94,0.2);
}

.play-btn-featured {
  padding: 9px 20px;
  border-radius: 10px;
  background: linear-gradient(135deg, #10b981, #059669);
  color: #fff;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
  box-shadow: 0 4px 14px rgba(16,185,129,0.35);
}
.play-btn-featured:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(16,185,129,0.45);
}

/* Wishlist row items */
.wishlist-row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 20px;
  border-radius: 16px;
  background: rgba(30, 41, 59, 0.5);
  border: 1px solid rgba(255,255,255,0.06);
  cursor: pointer;
  transition: all 0.25s ease;
}
.wishlist-row:hover {
  background: rgba(30, 41, 59, 0.8);
  border-color: rgba(255,255,255,0.12);
  transform: translateX(4px);
}

.row-thumb {
  width: 80px;
  height: 52px;
  border-radius: 10px;
  overflow: hidden;
  flex-shrink: 0;
  background: #1e293b;
}

.platform-tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 6px;
  font-size: 0.65rem;
  font-weight: 700;
  background: rgba(59,130,246,0.2);
  color: #93c5fd;
  border: 1px solid rgba(59,130,246,0.2);
}
.platform-android {
  background: rgba(34,197,94,0.15);
  color: #86efac;
  border-color: rgba(34,197,94,0.2);
}
.platform-ps {
  background: rgba(139,92,246,0.2);
  color: #c4b5fd;
  border-color: rgba(139,92,246,0.2);
}

.row-remove-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(244,63,94,0.1);
  border: 1px solid rgba(244,63,94,0.2);
  color: #f43f5e;
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
}
.row-remove-btn:hover {
  background: rgba(244,63,94,0.25);
  transform: scale(1.1);
}

/* Line clamp */
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
