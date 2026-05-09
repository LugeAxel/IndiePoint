<template>
  <!-- DEFAULT CARD LAYOUT -->
  <div 
    v-if="game.cardType === 'default' || !game.cardType" 
    :class="[
      isTailwindBg(game.bgColor) ? game.bgColor : '',
      'card-root rounded-2xl overflow-hidden shadow-lg max-w-sm w-full cursor-pointer flex flex-col justify-between',
      isHovering ? 'card-hover' : '',
      isClicked ? 'card-click' : ''
    ]"
    :style="{ 
      minHeight: '110px', 
      backgroundColor: isTailwindBg(game.bgColor) ? undefined : getHexColor(game.bgColor) 
    }"
    @mouseenter="isHovering = true"
    @mouseleave="isHovering = false"
    @click="handleCardClick"
  >
    <!-- Game Image -->
    <div class="relative w-full bg-gray-800 overflow-hidden" style="aspect-ratio: 16 / 9;">
      <img
        :src="game.image"
        :alt="game.title"       
        class="w-full h-full object-cover transition-transform duration-500"
        :class="isHovering ? 'scale-110' : 'scale-100'"
      />
      <!-- Gradient overlay on hover -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300"
           :class="isHovering ? 'opacity-100' : 'opacity-0'"></div>

      <!-- Wishlist Button (top-right) -->
      <button
        @click.stop="toggleWishlist"
        class="wishlist-btn"
        :class="{ 'wishlisted': isWishlisted, 'toggling': wishlistToggling }"
        :title="isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'"
        type="button"
      >
        <svg class="w-5 h-5" viewBox="0 0 24 24" :fill="isWishlisted ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
    </div>

    <!-- Card Content -->
    <div class="p-4 space-y-3">
      <!-- Title + Avatar -->
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <h3 class="text-white text-xl font-bold leading-tight">{{ game.title }}</h3>
          <!-- Developer Studio -->
          <p class="text-white/60 text-xs mt-1 font-medium flex items-center gap-1">
            {{ game.developer || 'Indie Studio' }}
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24"><path fill="#faf3f3" fill-rule="evenodd" d="M21.007 8.27C22.194 9.125 23 10.45 23 12s-.806 2.876-1.993 3.73c.24 1.442-.134 2.958-1.227 4.05c-1.095 1.095-2.61 1.459-4.046 1.225C14.883 22.196 13.546 23 12 23c-1.55 0-2.878-.807-3.731-1.996c-1.438.235-2.954-.128-4.05-1.224c-1.095-1.095-1.459-2.611-1.217-4.05C1.816 14.877 1 13.551 1 12s.816-2.878 2.002-3.73c-.242-1.439.122-2.955 1.218-4.05c1.093-1.094 2.61-1.467 4.057-1.227C9.125 1.804 10.453 1 12 1c1.545 0 2.88.803 3.732 1.993c1.442-.24 2.956.135 4.048 1.227s1.468 2.608 1.227 4.05m-4.426-.084a1 1 0 0 1 .233 1.395l-5 7a1 1 0 0 1-1.521.126l-3-3a1 1 0 0 1 1.414-1.414l2.165 2.165l4.314-6.04a1 1 0 0 1 1.395-.232" clip-rule="evenodd"/></svg>
          </p>
        </div>
        <div class="w-10 h-10 rounded-full bg-gradient-to-br from-slate-500 to-slate-800 flex items-center justify-center text-white ml-2 shrink-0 font-bold text-lg shadow-md border border-white/10">
          {{ game.developer ? game.developer.charAt(0).toUpperCase() : 'I' }}
        </div>
      </div>

      <!-- Platform Icons & ESRB -->
      <div class="flex items-center justify-between">
        <div class="flex space-x-2">
          <span v-if="game.platforms.includes('android')" class="text-2xl"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="#fff" fill-rule="evenodd" d="M7.016 1.646a.5.5 0 0 1 .708 0l1.105 1.106A5.6 5.6 0 0 1 11.647 2h.706a5.6 5.6 0 0 1 2.82.753l1.107-1.107a.5.5 0 1 1 .707.708l-.984.984A5.64 5.64 0 0 1 18 7.648a.353.353 0 0 1-.353.352H6.353A.353.353 0 0 1 6 7.647c0-1.728.776-3.275 2-4.31l-.984-.983a.5.5 0 0 1 0-.708M10.5 5.25a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3.724.75a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5" clip-rule="evenodd"/><path fill="#fff" d="M4 8.947a1 1 0 0 0-1 1v6a1 1 0 0 0 2 0v-6a1 1 0 0 0-1-1m3 0a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1zm12.21 1a1 1 0 1 1 2 0v6a1 1 0 0 1-2 0zM7.793 21a.293.293 0 0 0-.293.294v.206a1.75 1.75 0 1 0 3.5 0v-.206a.293.293 0 0 0-.293-.294zm5.207.294c0-.163.131-.294.293-.294h2.913c.163 0 .294.131.294.294v.206a1.75 1.75 0 1 1-3.5 0z"/></svg></span>
          <span v-if="game.platforms.includes('windows')" class="text-2xl"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="#fff" d="m3.001 5.479l7.377-1.016v7.127H3zm0 13.042l7.377 1.017v-7.04H3zm8.188 1.125L21.001 21v-8.502h-9.812zm0-15.292v7.236h9.812V3z"/></svg></span>
          <span v-if="game.platforms.includes('playstation')" class="text-2xl"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="#fff" d="M22.585 17.011c-.43.543-1.483.93-1.483.93l-7.832 2.817V18.68l5.764-2.057c.654-.234.754-.566.223-.74s-1.492-.125-2.147.111l-3.84 1.354v-2.155l.221-.076s1.11-.393 2.67-.566c1.561-.172 3.472.024 4.972.593c1.69.535 1.88 1.323 1.452 1.866m-8.57-3.537V8.162c0-.624-.115-1.198-.7-1.36c-.447-.144-.725.272-.725.895V21l-3.583-1.139V4c1.523.283 3.743.953 4.936 1.355c3.035 1.043 4.064 2.342 4.064 5.267c0 2.851-1.758 3.932-3.992 2.852m-11.583 4.99c-1.736-.49-2.025-1.51-1.234-2.097c.731-.542 1.975-.95 1.975-.95l5.138-1.83v2.086l-3.698 1.325c-.653.234-.753.566-.223.74c.532.175 1.493.125 2.147-.11l1.774-.644v1.865l-.354.06c-1.774.29-3.663.169-5.525-.445"/></svg></span>
        </div>
        <div class="flex items-center space-x-2">
          <span v-if="game.category" class="px-2 py-1 rounded-full bg-slate-800/80 text-white text-[10px] font-bold border border-slate-600 uppercase tracking-wider backdrop-blur-sm">{{ game.category }}</span>
          <img v-if="game.esrb" :src="getEsrbImage(game.esrb)" :alt="game.esrb" class="h-8 w-auto opacity-80 hover:opacity-100 transition shadow-sm">
        </div>
      </div>

      <!-- Price and Play Button -->
      <div class="flex items-center justify-between pt-3 border-t border-white/10">
        <span class="text-white text-lg font-bold">{{ game.price }}</span>
        <button 
          class="bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-2 rounded-full transition-all duration-200 active:scale-95 hover:shadow-lg hover:shadow-green-500/30"
          @click.stop="$emit('select-game', game)"
        >
          Play
        </button>
      </div>
    </div>
  </div>

  <!-- COMPACT CARD LAYOUT -->
  <div 
    v-else-if="game.cardType === 'compact'" 
    :class="[
      isTailwindBg(game.bgColor) ? game.bgColor : '',
      'card-root rounded-xl overflow-hidden shadow-lg transition-all duration-300 w-72 cursor-pointer',
      isHovering ? 'card-hover' : '',
      isClicked ? 'card-click' : ''
    ]"
    :style="{ backgroundColor: isTailwindBg(game.bgColor) ? undefined : getHexColor(game.bgColor) }"
    @mouseenter="isHovering = true"
    @mouseleave="isHovering = false"
    @click="handleCardClick"
  >
    <div class="flex h-32">
      <div class="shrink-0 overflow-hidden relative" style="width: 150px;">
        <img
          :src="game.image"
          :alt="game.title"       
          class="w-full h-full object-cover transition-transform duration-500"
          :class="isHovering ? 'scale-110' : 'scale-100'"
        />
        <!-- Compact wishlist button -->
        <button
          @click.stop="toggleWishlist"
          class="wishlist-btn wishlist-btn-compact"
          :class="{ 'wishlisted': isWishlisted }"
          type="button"
        >
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" :fill="isWishlisted ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          <span v-if="!isWishlisted" class="wishlist-plus-sm">+</span>
        </button>
      </div>
      <div class="flex-1 p-3 flex flex-col justify-between">
        <div>
          <h3 class="text-white font-bold text-sm">{{ game.title }}</h3>
          <p class="text-white/50 text-xs mt-0.5">{{ game.developer || 'Indie Studio' }}</p>
          <div class="flex space-x-1 mt-1">
            <span v-if="game.platforms.includes('android')" class="text-xs"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"><path fill="#fff" fill-rule="evenodd" d="M7.016 1.646a.5.5 0 0 1 .708 0l1.105 1.106A5.6 5.6 0 0 1 11.647 2h.706a5.6 5.6 0 0 1 2.82.753l1.107-1.107a.5.5 0 1 1 .707.708l-.984.984A5.64 5.64 0 0 1 18 7.648a.353.353 0 0 1-.353.352H6.353A.353.353 0 0 1 6 7.647c0-1.728.776-3.275 2-4.31l-.984-.983a.5.5 0 0 1 0-.708M10.5 5.25a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3.724.75a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5" clip-rule="evenodd"/><path fill="#fff" d="M4 8.947a1 1 0 0 0-1 1v6a1 1 0 0 0 2 0v-6a1 1 0 0 0-1-1m3 0a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1zm12.21 1a1 1 0 1 1 2 0v6a1 1 0 0 1-2 0zM7.793 21a.293.293 0 0 0-.293.294v.206a1.75 1.75 0 1 0 3.5 0v-.206a.293.293 0 0 0-.293-.294zm5.207.294c0-.163.131-.294.293-.294h2.913c.163 0 .294.131.294.294v.206a1.75 1.75 0 1 1-3.5 0z"/></svg></span>
            <span v-if="game.platforms.includes('windows')" class="text-xs"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"><path fill="#fff" d="m3.001 5.479l7.377-1.016v7.127H3zm0 13.042l7.377 1.017v-7.04H3zm8.188 1.125L21.001 21v-8.502h-9.812zm0-15.292v7.236h9.812V3z"/></svg></span>
          </div>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-white text-sm font-bold">{{ game.price }}</span>
          <button 
            class="bg-green-500 hover:bg-green-600 text-white font-bold px-3 py-1 text-xs rounded-full transition-colors"
            @click.stop="$emit('select-game', game)"
          >
            Play
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  game: {
    type: Object,
    required: true,
    default: () => ({
      title: 'Spiritwell',
      price: '$199.00',
      image: '../assets/game1.png',
      bgColor: 'bg-teal-900',
      cardType: 'default',
      developer: 'Indie Studio',
      platforms: ['android', 'windows', 'playstation']
    })
  },
  wishlisted: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['select-game', 'wishlist-changed']);

const isHovering = ref(false);
const isClicked = ref(false);
const isWishlisted = ref(props.wishlisted);
const wishlistToggling = ref(false);

const isTailwindBg = (bg) => {
  return bg && bg.startsWith('bg-') && !bg.includes('#');
};

const getHexColor = (bg) => {
  if (!bg) return '#0f172a'; // slate-900 fallback
  // Handle "[#ff0000]" format or raw "#ff0000" format
  if (bg.startsWith('[') && bg.endsWith(']')) return bg.slice(1, -1);
  if (bg.startsWith('#')) return bg;
  return '#0f172a';
};

watch(() => props.wishlisted, (val) => {
  isWishlisted.value = val;
});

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

const toggleWishlist = async () => {
  const user = localStorage.getItem('user');
  if (!user) {
    alert('Please login to use the wishlist');
    return;
  }

  const token = localStorage.getItem('authToken');
  if (!token) {
    alert('Please login to use the wishlist');
    return;
  }

  wishlistToggling.value = true;
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const gameId = String(props.game._id || props.game.id);
    
    const response = await fetch(`${apiUrl}/api/wishlist/toggle`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ gameId })
    });

    if (!response.ok) throw new Error('Failed to toggle wishlist');

    const data = await response.json();
    isWishlisted.value = data.added;

    // Persist wishlist state to localStorage for instant UI on reload
    const stored = JSON.parse(localStorage.getItem('wishlistIds') || '[]');
    const id = gameId;
    if (data.added) {
      if (!stored.includes(id)) stored.push(id);
    } else {
      const idx = stored.indexOf(id);
      if (idx > -1) stored.splice(idx, 1);
    }
    localStorage.setItem('wishlistIds', JSON.stringify(stored));

    emit('wishlist-changed', { game: props.game, added: data.added });
  } catch (error) {
    console.error('Error toggling wishlist:', error);
  } finally {
    wishlistToggling.value = false;
  }
};

const handleCardClick = () => {
  isClicked.value = true;
  emit('select-game', props.game);
  setTimeout(() => { isClicked.value = false; }, 600);
};
</script>

<style scoped>
/* ===== UNIFIED CARD ANIMATION: LIFT + GLOW ===== */
.card-root {
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
              box-shadow 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
  will-change: transform;
}
.card-hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.4),
    0 0 0 1px rgba(255, 255, 255, 0.08),
    0 0 40px rgba(16, 185, 129, 0.15);
}
.card-click {
  animation: cardPress 0.45s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards;
}
@keyframes cardPress {
  0%   { transform: translateY(-10px) scale(1.02); }
  40%  { transform: translateY(2px) scale(0.97); }
  70%  { transform: translateY(-5px) scale(1.01); }
  100% { transform: translateY(0) scale(1); }
}

/* ===== WISHLIST BUTTON ===== */
.wishlist-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1.5px solid rgba(255, 255, 255, 0.18);
  color: rgba(255, 255, 255, 0.8);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 10;
}
.wishlist-btn:hover {
  background: rgba(0, 0, 0, 0.65);
  border-color: rgba(255, 255, 255, 0.35);
  transform: scale(1.12);
}
.wishlist-btn.wishlisted {
  color: #f43f5e;
  background: rgba(244, 63, 94, 0.18);
  border-color: rgba(244, 63, 94, 0.5);
}
.wishlist-btn.wishlisted:hover {
  background: rgba(244, 63, 94, 0.28);
  border-color: rgba(244, 63, 94, 0.7);
}
.wishlist-btn.toggling {
  animation: heartBeat 0.4s ease-out;
}
@keyframes heartBeat {
  0%   { transform: scale(1); }
  30%  { transform: scale(1.35); }
  60%  { transform: scale(0.9); }
  100% { transform: scale(1); }
}

/* Plus badge */
.wishlist-plus {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #22c55e;
  color: #fff;
  font-size: 11px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  transition: all 0.2s ease;
}

/* Compact variant */
.wishlist-btn-compact {
  width: 28px;
  height: 28px;
  top: 6px;
  right: 6px;
}
.wishlist-plus-sm {
  position: absolute;
  bottom: -1px;
  right: -1px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #22c55e;
  color: #fff;
  font-size: 9px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}
</style>
