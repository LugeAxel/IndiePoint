<template>
  <div class="min-h-screen">
    <div class="flex gap-6 p-8 justify-center flex-wrap">
      <Card 
        v-for="game in games" 
        :key="game.id"
        :game="game"
        @select-game="goToDescription"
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

onMounted(async () => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const response = await fetch(`${apiUrl}/api/games`);
    if (!response.ok) throw new Error('Failed to fetch games');
    let fetchedGames = await response.json();
    // Ensure all games have 'id' field mapped from '_id' for consistency
    fetchedGames = fetchedGames.map(game => ({
      ...game,
      id: game.id || game._id  // Use _id if id doesn't exist
    }));
    games.value = fetchedGames;
  } catch (error) {
    console.error('Error loading games:', error);
    // Fallback: you can add default games here
  } finally {
    loading.value = false;
  }
});

const goToDescription = (game) => {
  router.push({ 
    name: 'Description', 
    params: { id: game._id || game.id }  // Try _id first, fallback to id
  });
};
</script>

<style scoped>
</style>
