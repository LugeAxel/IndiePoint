<template>
  <div class="min-h-screen">
    <div class="flex gap-6 p-8 justify-center flex-wrap">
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
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import Card from '../components/card.vue';

const router = useRouter();
const games = ref([]);
const loading = ref(true);
const wishlistIds = ref([]);

onMounted(async () => {
  // Load persisted wishlist IDs from localStorage for instant UI
  const stored = localStorage.getItem('wishlistIds');
  if (stored) {
    wishlistIds.value = JSON.parse(stored);
  }

  await loadGames();

  // If logged in, also fetch fresh wishlist from server and sync
  const token = localStorage.getItem('authToken');
  if (token) {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${apiUrl}/api/wishlist`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        wishlistIds.value = data.wishlist || [];
        localStorage.setItem('wishlistIds', JSON.stringify(wishlistIds.value));
      }
    } catch (e) {
      // Silently fall back to localStorage
    }
  }
});

const loadGames = async () => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const response = await fetch(`${apiUrl}/api/games`);
    if (!response.ok) throw new Error('Failed to fetch games');
    let fetchedGames = await response.json();
    fetchedGames = fetchedGames.map(game => ({
      ...game,
      id: game.id || game._id
    }));
    games.value = fetchedGames;
  } catch (error) {
    console.error('Error loading games:', error);
  } finally {
    loading.value = false;
  }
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
</style>
