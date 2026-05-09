<template>
  <div class="card-root rounded-2xl overflow-hidden shadow-lg max-w-sm w-full flex flex-col bg-slate-800/80 border border-slate-700 backdrop-blur-sm animate-pulse" style="min-height: 110px;">
    <!-- Image -->
    <div class="relative w-full bg-slate-700/50" style="aspect-ratio: 16 / 9;">
      <div class="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-slate-600/50"></div>
    </div>

    <!-- Content -->
    <div class="p-4 space-y-3">
      <!-- Title + Avatar -->
      <div class="flex items-start justify-between">
        <div class="flex-1 space-y-2 pt-1">
          <div class="h-5 bg-slate-600/50 rounded-md w-3/4"></div>
          <div class="h-3 bg-slate-600/50 rounded-md w-1/2 mt-2"></div>
        </div>
        <div class="w-10 h-10 rounded-full bg-slate-600/50 ml-2 shrink-0 border border-slate-500/30"></div>
      </div>

      <!-- Platforms -->
      <div class="flex items-center justify-between mt-2">
        <div class="flex space-x-2">
          <div class="w-5 h-5 bg-slate-600/50 rounded-md"></div>
          <div class="w-5 h-5 bg-slate-600/50 rounded-md"></div>
          <div class="w-12 h-5 bg-slate-600/50 rounded-full ml-2"></div>
        </div>
        <div class="w-8 h-8 bg-slate-600/50 rounded-md"></div>
      </div>

      <!-- Price + Button -->
      <div class="flex items-center justify-between pt-3 border-t border-slate-600/30">
        <div class="h-6 bg-slate-600/50 rounded-md w-16"></div>
        <div class="h-9 bg-slate-600/50 rounded-full w-20"></div>
      </div>
    </div>
  </div>
</template>