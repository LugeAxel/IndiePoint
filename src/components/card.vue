<template>
  <!-- DEFAULT CARD LAYOUT -->
  <div 
    v-if="game.cardType === 'default' || !game.cardType" 
    :class="[
      game.bgColor,
      'rounded-2xl overflow-hidden shadow-lg transition-all duration-300 max-w-sm w-full cursor-pointer flex flex-col justify-between',
      animationClasses
    ]"
    style="min-height: 110px;"
    @mouseenter="isHovering = true"
    @mouseleave="isHovering = false"
    @click="handleCardClick"
  >
    <!-- Game Image -->
    <div class="relative w-full bg-gray-800 overflow-hidden" style="aspect-ratio: 16 / 9;">
      <img
        :src="game.image"
        :alt="game.title"       
        class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
      />
    </div>

    <!-- Card Content -->
    <div class="p-4 space-y-4">
      <!-- Header with Avatar and Title -->
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <h3 class="text-white text-xl font-bold">{{ game.title }}</h3>
        </div>
        <div class="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-white ml-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="6" r="4" fill="#fff"/><path fill="#fff" d="M20 17.5c0 2.485 0 4.5-8 4.5s-8-2.015-8-4.5S7.582 13 12 13s8 2.015 8 4.5"/></svg>
        </div>
      </div>

      <!-- Platform Icons -->
      <div class="flex space-x-2">
        <span v-if="game.platforms.includes('android')" class="text-2xl"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#fff" fill-rule="evenodd" d="M7.016 1.646a.5.5 0 0 1 .708 0l1.105 1.106A5.6 5.6 0 0 1 11.647 2h.706a5.6 5.6 0 0 1 2.82.753l1.107-1.107a.5.5 0 1 1 .707.708l-.984.984A5.64 5.64 0 0 1 18 7.648a.353.353 0 0 1-.353.352H6.353A.353.353 0 0 1 6 7.647c0-1.728.776-3.275 2-4.31l-.984-.983a.5.5 0 0 1 0-.708M10.5 5.25a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3.724.75a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5" clip-rule="evenodd"/><path fill="#fff" d="M4 8.947a1 1 0 0 0-1 1v6a1 1 0 0 0 2 0v-6a1 1 0 0 0-1-1m3 0a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1zm12.21 1a1 1 0 1 1 2 0v6a1 1 0 0 1-2 0zM7.793 21a.293.293 0 0 0-.293.294v.206a1.75 1.75 0 1 0 3.5 0v-.206a.293.293 0 0 0-.293-.294zm5.207.294c0-.163.131-.294.293-.294h2.913c.163 0 .294.131.294.294v.206a1.75 1.75 0 1 1-3.5 0z"/></svg></span>
        <span v-if="game.platforms.includes('windows')" class="text-2xl"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#fff" d="m3.001 5.479l7.377-1.016v7.127H3zm0 13.042l7.377 1.017v-7.04H3zm8.188 1.125L21.001 21v-8.502h-9.812zm0-15.292v7.236h9.812V3z"/></svg></span>
        <span v-if="game.platforms.includes('playstation')" class="text-2xl"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#fff" d="M22.585 17.011c-.43.543-1.483.93-1.483.93l-7.832 2.817V18.68l5.764-2.057c.654-.234.754-.566.223-.74s-1.492-.125-2.147.111l-3.84 1.354v-2.155l.221-.076s1.11-.393 2.67-.566c1.561-.172 3.472.024 4.972.593c1.69.535 1.88 1.323 1.452 1.866m-8.57-3.537V8.162c0-.624-.115-1.198-.7-1.36c-.447-.144-.725.272-.725.895V21l-3.583-1.139V4c1.523.283 3.743.953 4.936 1.355c3.035 1.043 4.064 2.342 4.064 5.267c0 2.851-1.758 3.932-3.992 2.852m-11.583 4.99c-1.736-.49-2.025-1.51-1.234-2.097c.731-.542 1.975-.95 1.975-.95l5.138-1.83v2.086l-3.698 1.325c-.653.234-.753.566-.223.74c.532.175 1.493.125 2.147-.11l1.774-.644v1.865l-.354.06c-1.774.29-3.663.169-5.525-.445"/></svg></span>
      </div>

      <!-- Price and Play Button -->
      <div class="flex items-center justify-between pt-4 border-t border-teal-700">
        <span class="text-white text-lg font-bold">{{ game.price }}</span>
        <button 
          class="bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-2 rounded-full transition-colors duration-200 active:scale-95"
          @click="$emit('select-game', game)"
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
      game.bgColor,
      'rounded-xl overflow-hidden shadow-lg transition-all duration-300 w-72 cursor-pointer',
      animationClasses
    ]"
    @mouseenter="isHovering = true"
    @mouseleave="isHovering = false"
    @click="handleCardClick"
  >
    <!-- Horizontal Layout -->
    <div class="flex h-32">
      <!-- Image on left -->
      <div class="shrink-0 overflow-hidden" style="width: 150px; aspect-ratio: 16 / 9;">
        <img
          :src="game.image"
          :alt="game.title"       
          class="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>

      <!-- Content on right -->
      <div class="flex-1 p-3 flex flex-col justify-between">
        <div>
          <h3 class="text-white font-bold text-sm">{{ game.title }}</h3>
          <div class="flex space-x-1 mt-1">
            <span v-if="game.platforms.includes('android')" class="text-xs"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"><path fill="#fff" fill-rule="evenodd" d="M7.016 1.646a.5.5 0 0 1 .708 0l1.105 1.106A5.6 5.6 0 0 1 11.647 2h.706a5.6 5.6 0 0 1 2.82.753l1.107-1.107a.5.5 0 1 1 .707.708l-.984.984A5.64 5.64 0 0 1 18 7.648a.353.353 0 0 1-.353.352H6.353A.353.353 0 0 1 6 7.647c0-1.728.776-3.275 2-4.31l-.984-.983a.5.5 0 0 1 0-.708M10.5 5.25a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m3.724.75a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5" clip-rule="evenodd"/><path fill="#fff" d="M4 8.947a1 1 0 0 0-1 1v6a1 1 0 0 0 2 0v-6a1 1 0 0 0-1-1m3 0a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1zm12.21 1a1 1 0 1 1 2 0v6a1 1 0 0 1-2 0zM7.793 21a.293.293 0 0 0-.293.294v.206a1.75 1.75 0 1 0 3.5 0v-.206a.293.293 0 0 0-.293-.294zm5.207.294c0-.163.131-.294.293-.294h2.913c.163 0 .294.131.294.294v.206a1.75 1.75 0 1 1-3.5 0z"/></svg></span>
            <span v-if="game.platforms.includes('windows')" class="text-xs"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"><path fill="#fff" d="m3.001 5.479l7.377-1.016v7.127H3zm0 13.042l7.377 1.017v-7.04H3zm8.188 1.125L21.001 21v-8.502h-9.812zm0-15.292v7.236h9.812V3z"/></svg></span>
          </div>
        </div>

        <!-- Price and Button -->
        <div class="flex items-center justify-between">
          <span class="text-white text-sm font-bold">{{ game.price }}</span>
          <button 
            class="bg-green-500 hover:bg-green-600 text-white font-bold px-3 py-1 text-xs rounded-full transition-colors"
            @click="$emit('select-game', game)"
          >
            Play
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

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
      animationType: 'scale-float', // 'scale-float', 'rotate-flip', 'pulse-bounce'
      platforms: ['android', 'windows', 'playstation']
    })
  }
});

const isHovering = ref(false);
const isClicked = ref(false);

const handleCardClick = () => {
  isClicked.value = true;
  setTimeout(() => {
    isClicked.value = false;
  }, 600);
};

const animationClasses = computed(() => {
  const animType = props.game.animationType || 'scale-float';
  
  if (animType === 'scale-float') {
    return [
      isHovering.value ? 'scale-float-hover' : '',
      isClicked.value ? 'scale-float-click' : ''
    ];
  } else if (animType === 'rotate-flip') {
    return [
      isHovering.value ? 'rotate-flip-hover' : '',
      isClicked.value ? 'rotate-flip-click' : ''
    ];
  } else if (animType === 'pulse-bounce') {
    return [
      isHovering.value ? 'pulse-bounce-hover' : '',
      isClicked.value ? 'pulse-bounce-click' : ''
    ];
  }
});
</script>

<style scoped>
/* ANIMATION 1: SCALE & FLOAT */
.scale-float-hover {
  transform: scale(1.1) translateY(-8px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
}

.scale-float-click {
  animation: scaleClick 0.6s ease-out;
}

@keyframes scaleClick {
  0% {
    transform: scale(1.1) translateY(-8px);
  }
  50% {
    transform: scale(0.95) translateY(-4px);
  }
  100% {
    transform: scale(1) translateY(0);
  }
}

/* ANIMATION 2: ROTATE & FLIP */
.rotate-flip-hover {
  box-shadow: 0 0 30px rgba(255, 255, 255, 0.5);
  animation: rotateFlip 0.6s ease-out forwards;
}

.rotate-flip-click {
  animation: flipClick 0.6s ease-out;
}

@keyframes rotateFlip {
  0% {
    transform: rotateY(0deg) rotateX(0deg);
  }
  100% {
    transform: rotateY(5deg) rotateX(2deg);
  }
}

@keyframes flipClick {
  0% {
    transform: rotateY(5deg) rotateX(2deg) scale(1);
  }
  50% {
    transform: rotateY(0deg) rotateX(0deg) scale(0.98);
  }
  100% {
    transform: rotateY(0deg) rotateX(0deg) scale(1);
  }
}

/* ANIMATION 3: PULSE & BOUNCE */
.pulse-bounce-hover {
  animation: pulseBounceHover 0.6s ease-out forwards;
}

.pulse-bounce-click {
  animation: pulseBounceClick 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@keyframes pulseBounceHover {
  0% {
    transform: translateY(0);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
  }
  50% {
    transform: translateY(-12px);
    box-shadow: 0 20px 40px rgba(255, 255, 255, 0.3);
  }
  100% {
    transform: translateY(-8px);
    box-shadow: 0 15px 35px rgba(255, 255, 255, 0.25);
  }
}

@keyframes pulseBounceClick {
  0% {
    transform: translateY(-8px) scale(1);
  }
  25% {
    transform: translateY(-20px) scale(1.05);
  }
  50% {
    transform: translateY(0) scale(0.95);
  }
  75% {
    transform: translateY(-5px) scale(1.02);
  }
  100% {
    transform: translateY(0) scale(1);
  }
}
</style>
