<script setup>
import HelloWorld from './components/HelloWorld.vue'
import Navbar from './components/navbar.vue';
import Card from './components/card.vue';
import game1Image from './assets/game1.png';
import game2Image from './assets/game2.png';
import game3Image from './assets/game3.png';

const game1 = {
  title: 'Spiritwell',
  price: '$199.00',
  image: game1Image,
  bgColor: 'bg-teal-900',
  cardType: 'default',
  animationType: 'rotate-flip',
  platforms: ['android', 'windows', 'playstation']
};

const game2 = {
  title: 'Necken',
  price: 'FREE',
  image: game2Image, // Replace with game2.png when available
  bgColor: 'bg-pink-900',
  cardType: 'default',
  animationType: 'rotate-flip',
  platforms: ['android', 'playstation']
};

const game3 = {
  title: 'Vessels Of Decay',
  price: '$99.0',
  image: game3Image, // Replace with game3 .png when available
  bgColor: 'bg-blue-900',
  cardType: 'default',
  animationType: 'rotate-flip',
  platforms: ['android', 'playstation']
};
</script>

<template>
  <Navbar />
  <div class="flex gap-6 p-8 justify-center flex-wrap">
    <Card :game="game1" />
    <Card :game="game2" />
    <Card :game="game3" />
    <Card :game="game1"/>
    <Card :game="game2"/>
    <Card :game="game3"/>
    <Card :game="game1"/>
    <Card :game="game2"/> 
  </div>
</template>

