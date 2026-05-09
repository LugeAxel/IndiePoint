<template>
  <div class="min-h-screen bg-slate-900 text-white animate-pulse pb-12">
    <!-- Hero Banner Skeleton -->
    <div class="w-full h-[50vh] min-h-[400px] bg-slate-800/80 relative">
      <div class="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
      <div class="absolute bottom-0 left-0 right-0 p-8">
        <div class="container mx-auto px-8">
          <div class="h-12 bg-slate-700/60 rounded-md w-1/3 mb-4"></div>
          <div class="h-6 bg-slate-700/60 rounded-md w-1/4"></div>
        </div>
      </div>
    </div>
    
    <div class="container mx-auto px-8 pt-8">
      <div class="w-24 h-10 bg-slate-800/80 rounded-full mb-8 border border-slate-700"></div>
      
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <!-- Left Section Skeleton -->
        <div class="lg:col-span-1 flex flex-col gap-6">
          <div class="w-full h-64 bg-slate-800/80 rounded-xl border border-slate-700"></div>
          
          <div class="bg-slate-800/60 rounded-xl p-4 space-y-3 border border-slate-700/50 backdrop-blur-sm">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-slate-700/60"></div>
              <div class="space-y-2">
                <div class="w-16 h-3 bg-slate-700/60 rounded-md"></div>
                <div class="w-24 h-4 bg-slate-700/60 rounded-md"></div>
              </div>
            </div>
          </div>
          
          <div class="bg-slate-800/60 rounded-xl p-4 space-y-3 border border-slate-700/50 backdrop-blur-sm">
            <div class="w-24 h-8 bg-slate-700/60 rounded-md"></div>
            <div class="w-full h-12 bg-slate-700/60 rounded-lg"></div>
          </div>
        </div>
        
        <!-- Right Section Skeleton -->
        <div class="lg:col-span-2 flex flex-col gap-6">
          <div class="space-y-3 bg-slate-800/40 p-6 rounded-xl border border-slate-700/30">
            <div class="w-3/4 h-8 bg-slate-700/60 rounded-md mb-6"></div>
            <div class="space-y-2">
              <div class="w-full h-4 bg-slate-700/60 rounded-md"></div>
              <div class="w-full h-4 bg-slate-700/60 rounded-md"></div>
              <div class="w-5/6 h-4 bg-slate-700/60 rounded-md"></div>
              <div class="w-3/4 h-4 bg-slate-700/60 rounded-md"></div>
            </div>
          </div>
          
          <div class="flex gap-4">
            <div class="w-32 h-12 bg-slate-800/80 rounded-lg border border-slate-700"></div>
            <div class="w-16 h-12 bg-slate-800/80 rounded-lg border border-slate-700"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
