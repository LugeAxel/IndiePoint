<template>
  <div class="min-h-screen bg-slate-900 text-white animate-pulse">
    <div class="container mx-auto px-8 pt-8 pb-12">
      <!-- Back button skeleton -->
      <div class="w-24 h-10 bg-slate-700 rounded-full mb-8"></div>
      
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <!-- Left Section Skeleton -->
        <div class="lg:col-span-1 flex flex-col gap-6">
          <div class="w-full h-64 bg-slate-700 rounded-lg"></div>
          
          <div class="bg-slate-800 rounded-xl p-4 space-y-3">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-slate-600"></div>
              <div class="space-y-2">
                <div class="w-16 h-3 bg-slate-600 rounded"></div>
                <div class="w-24 h-4 bg-slate-600 rounded"></div>
              </div>
            </div>
          </div>
          
          <div class="bg-slate-800 rounded-xl p-4 space-y-3">
            <div class="w-24 h-8 bg-slate-600 rounded"></div>
            <div class="w-full h-12 bg-slate-600 rounded-lg"></div>
          </div>
        </div>
        
        <!-- Right Section Skeleton -->
        <div class="lg:col-span-2 flex flex-col gap-6">
          <div class="space-y-3">
            <div class="w-3/4 h-12 bg-slate-700 rounded"></div>
            <div class="flex gap-4">
              <div class="w-24 h-10 bg-slate-700 rounded-lg"></div>
              <div class="w-16 h-10 bg-slate-700 rounded-lg"></div>
            </div>
          </div>
          
          <div class="space-y-3">
            <div class="w-24 h-6 bg-slate-700 rounded"></div>
            <div class="space-y-2">
              <div class="w-full h-4 bg-slate-700 rounded"></div>
              <div class="w-full h-4 bg-slate-700 rounded"></div>
              <div class="w-5/6 h-4 bg-slate-700 rounded"></div>
              <div class="w-3/4 h-4 bg-slate-700 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
