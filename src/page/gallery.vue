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
      <div v-show="!loading" class="flex gap-6 p-8 justify-center flex-wrap">
        <Card 
          v-for="game in games" 
          :key="game.id"
          :game="game"
          :wishlisted="isWishlisted(game)"
          @select-game="goToDescription"
          @wishlist-changed="onWishlistChanged"
        />
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import Card from '../components/card.vue';
import SkeletonCard from '../components/SkeletonCard.vue';

const router = useRouter();
const games = ref([]);
const loading = ref(true);
const wishlistIds = ref([]);

// dynamic skeleton count
const skeletonCount = computed(() => games.value.length || 8);

onMounted(async () => {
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
</style>