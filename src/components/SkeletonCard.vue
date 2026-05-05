<template>
  <div class="rounded-2xl overflow-hidden shadow-lg max-w-sm w-full flex flex-col bg-slate-500 animate-pulse">

    <!-- Image -->
    <div class="relative w-full bg-slate-700 aspect-video">
      <!-- Wishlist button placeholder -->
      <div class="absolute top-[10px] right-[10px] w-[38px] h-[38px] rounded-full bg-slate-600"></div>
    </div>

    <!-- Content -->
    <div class="p-4 space-y-3">

      <!-- Title + Avatar -->
      <div class="flex items-start justify-between">
        <div class="flex-1 space-y-2">
          <div class="h-6 bg-slate-600 rounded w-3/4"></div>
          <div class="h-3 bg-slate-600 rounded w-1/2"></div>
        </div>
        <div class="w-10 h-10 rounded-full bg-slate-600 ml-2 shrink-0"></div>
      </div>

      <!-- Platforms -->
      <div class="flex space-x-2">
        <div class="w-5 h-5 bg-slate-600 rounded"></div>
        <div class="w-5 h-5 bg-slate-600 rounded"></div>
        <div class="w-5 h-5 bg-slate-600 rounded"></div>
      </div>

      <!-- Price + Button -->
      <div class="flex items-center justify-between pt-3 border-t border-white/10">
        <div class="h-6 bg-slate-600 rounded w-16"></div>
        <div class="h-10 bg-slate-600 rounded-full w-24"></div>
      </div>

    </div>
  </div>
</template>