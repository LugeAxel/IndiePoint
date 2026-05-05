<template>
  <div class="min-h-screen bg-linear-to-brom-slate-900 to-slate-800">
    <!-- Header -->
    <div class="bg-linear-to-r from-blue-600 via-purple-600 to-purple-700 shadow-xl">
      <div class="max-w-7xl mx-auto px-4 py-10">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-4xl font-bold text-white flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-7 h-7 opacity-90">
                <path d="M6 7a4 4 0 00-4 4v2a4 4 0 004 4h1a3 3 0 006 0h1a4 4 0 004-4v-2a4 4 0 00-4-4H6zm2 4h2v2H8v-2zm6 0h2v2h-2v-2zm-6-4h2v2H8V7zm6 0h2v2h-2V7z" />
              </svg>
              <span>Publisher Dashboard</span>
            </h1>
            <p class="text-blue-100 mt-2">Build, manage, and publish your indie games</p>
          </div>
          <button
            @click="showUploadModal = true"
            class="bg-white hover:bg-blue-50 text-purple-600 font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-3"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            <span>Publish New Game</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Notification -->
    <div v-if="successMessage" class="bg-green-500 text-white px-4 py-3 flex justify-between items-center">
      <div class="flex items-center gap-3">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414L8.414 15 5.293 11.879a1 1 0 10-1.414 1.414l4 4a1 1 0 001.414 0l9-9a1 1 0 00-1.414-1.414L8.414 17.586 6.707 15.879a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l10-10a1 1 0 000-1.414z" clip-rule="evenodd" />
        </svg>
        <span>{{ successMessage }}</span>
      </div>
      <button @click="successMessage = ''" class="text-lg font-bold">&times;</button>
    </div>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Enhanced Stats Section -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div class="bg-linear-to-br from-blue-600 to-blue-700 rounded-xl p-6 border border-blue-500 shadow-lg">
          <div class="flex justify-between items-start">
            <div>
              <p class="text-blue-100 text-sm font-semibold uppercase tracking-wider">Total Games</p>
              <p class="text-4xl font-bold text-white mt-3">{{ userGames.length }}</p>
              <p class="text-blue-200 text-xs mt-2">Published titles</p>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24"><g fill="none"><path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z"/><path fill="#fff" d="M17 4c1.106 0 1.955.843 2.584 1.75l.213.321l.195.32q.093.157.178.308c.787 1.407 1.472 3.244 1.925 5.059c.45 1.801.699 3.682.54 5.161C22.475 18.404 21.71 20 20 20c-1.534 0-2.743-.82-3.725-1.621l-1.11-.931C14.242 16.692 13.232 16 12 16s-2.243.692-3.164 1.448l-1.11.93C6.742 19.18 5.533 20 4 20c-1.711 0-2.476-1.596-2.635-3.081c-.158-1.48.09-3.36.54-5.161c.453-1.815 1.138-3.652 1.925-5.059l.178-.309l.195-.319l.213-.321C5.045 4.843 5.894 4 7 4c.51 0 1.017.124 1.515.27l.593.182q.147.045.292.086c.865.248 1.75.462 2.6.462s1.735-.214 2.6-.462l.885-.267C15.983 4.124 16.49 4 17 4M8.5 8a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5m7 0a1 1 0 0 0-1 1v.5H14a1 1 0 1 0 0 2h.5v.5a1 1 0 1 0 2 0v-.5h.5a1 1 0 1 0 0-2h-.5V9a1 1 0 0 0-1-1m-7 2a.5.5 0 1 1 0 1a.5.5 0 0 1 0-1"/></g></svg>
          </div>
        </div>
        <div class="bg-linear-to-br from-purple-600 to-purple-700 rounded-xl p-6 border border-purple-500 shadow-lg">
          <div class="flex justify-between items-start">
            <div>
              <p class="text-purple-100 text-sm font-semibold uppercase tracking-wider">Total Downloads</p>
              <p class="text-4xl font-bold text-white mt-3">{{ totalDownloads.toLocaleString() }}</p>
              <p class="text-purple-200 text-xs mt-2">All games combined</p>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 text-white opacity-95" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 3h2v18H3V3zm6 6h2v12H9V9zm6-4h2v16h-2V5zm6 8h2v8h-2v-8z" />
            </svg>
          </div>
        </div>
        <div class="bg-linear-to-br from-pink-600 to-pink-700 rounded-xl p-6 border border-pink-500 shadow-lg">
          <div class="flex justify-between items-start">
            <div>
              <p class="text-pink-100 text-sm font-semibold uppercase tracking-wider">Avg Rating</p>
              <p class="text-4xl font-bold text-white mt-3">
                <span class="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .587l3.668 7.568L24 9.748l-6 5.854L19.335 24 12 20.201 4.665 24 6 15.602 0 9.748l8.332-1.593L12 .587z" />
                  </svg>
                  <span>{{ averageRating }}</span>
                </span>
              </p>
              <p class="text-pink-200 text-xs mt-2">Community score</p>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 text-white opacity-95" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .587l3.668 7.568L24 9.748l-6 5.854L19.335 24 12 20.201 4.665 24 6 15.602 0 9.748l8.332-1.593L12 .587z" />
            </svg>
          </div>
        </div>
        <div class="bg-linear-to-br from-green-600 to-green-700 rounded-xl p-6 border border-green-500 shadow-lg">
          <div class="flex justify-between items-start">
            <div>
              <p class="text-green-100 text-sm font-semibold uppercase tracking-wider">Top Rated</p>
              <p class="text-4xl font-bold text-white mt-3">{{ topRatedCount }}</p>
              <p class="text-green-200 text-xs mt-2">Games rated 4.0+</p>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24"><path fill="#fff" d="m23 12l-2.44-2.79l.34-3.69l-3.61-.82l-1.89-3.2L12 2.96L8.6 1.5L6.71 4.69L3.1 5.5l.34 3.7L1 12l2.44 2.79l-.34 3.7l3.61.82L8.6 22.5l3.4-1.47l3.4 1.46l1.89-3.19l3.61-.82l-.34-3.69zM9.38 16.01L7 13.61a.996.996 0 0 1 0-1.41l.07-.07c.39-.39 1.03-.39 1.42 0l1.61 1.62l5.15-5.16c.39-.39 1.03-.39 1.42 0l.07.07c.39.39.39 1.02 0 1.41l-5.92 5.94c-.41.39-1.04.39-1.44 0"/></svg>
          </div>
        </div>
      </div>

      <!-- Search & Filter -->
      <div class="mb-6 flex gap-4">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search your games..."
          class="flex-1 px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        />
        <button
          @click="viewMode = viewMode === 'table' ? 'card' : 'table'"
          class="px-6 py-3 bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded-lg text-white font-medium transition"
        >
          {{ viewMode === 'table' ? 'Card View' : 'Table View' }}
        </button>
      </div>

      <!-- Games Table View -->
      <div v-if="viewMode === 'table'" class="bg-slate-700 rounded-lg overflow-hidden border border-slate-600 shadow-xl">
        <div class="p-6 border-b border-slate-600 bg-slate-800">
          <h2 class="text-xl font-bold text-white">Your Published Games</h2>
        </div>

        <!-- Table -->
        <div v-if="filteredGames.length > 0" class="overflow-x-auto">
          <table class="w-full">  
            <thead>
              <tr class="bg-slate-800 border-b border-slate-600">
                <th class="px-6 py-4 text-left text-sm font-semibold text-slate-300">Game</th>
                <th class="px-6 py-4 text-left text-sm font-semibold text-slate-300">Price</th>
                <th class="px-6 py-4 text-left text-sm font-semibold text-slate-300">Rating</th>
                <th class="px-6 py-4 text-left text-sm font-semibold text-slate-300">Platforms</th>
                <th class="px-6 py-4 text-left text-sm font-semibold text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="game in filteredGames" :key="game.id" class="border-b border-slate-600 hover:bg-slate-800 transition">
                <td class="px-6 py-4">
                  <div class="flex items-center gap-3">
                    <img :src="game.image" :alt="game.title" class="w-12 h-12 rounded object-cover">
                    <div>
                      <p class="text-white font-semibold">{{ game.title }}</p>
                      <p class="text-xs text-slate-400">by {{ game.developer }}</p>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 text-white font-semibold">{{ game.price }}</td>
                <td class="px-6 py-4">
                  <span class="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 .587l3.668 7.568L24 9.748l-6 5.854L19.335 24 12 20.201 4.665 24 6 15.602 0 9.748l8.332-1.593L12 .587z" />
                    </svg>
                    <span class="text-yellow-400 font-semibold">{{ game.averageRating || game.rating || 0 }}</span>
                    <span class="text-xs text-slate-400">({{ game.ratingCount || 0 }})</span>
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex gap-2">
                    <span v-if="game.platforms.includes('windows')" class="text-xs bg-blue-600 text-white px-2 py-1 rounded">Windows</span>
                    <span v-if="game.platforms.includes('android')" class="text-xs bg-green-600 text-white px-2 py-1 rounded">Android</span>
                    <span v-if="game.platforms.includes('playstation')" class="text-xs bg-purple-600 text-white px-2 py-1 rounded">PS</span>
                  </div>
                </td>
                <td class="px-6 py-4 space-x-2">
                  <button
                    @click="editGame(game)"
                    class="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition font-medium"
                  >
                    Edit
                  </button>
                  <button
                    @click="deleteGame(game.id)"
                    class="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm transition font-medium"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Empty State -->
        <div v-else class="p-12 text-center">
          <div class="mb-4 flex justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" class="w-20 h-20 text-slate-400"><path fill="#fff" d="M2 5H1v1h1Zm0 0h7V4H6V2H5v2H2Zm-1 7h2v-1H1Zm-1-1h1V6H0Zm3 0h5v-1H3Zm0-2h1V8h1V7H4V6H3v1H2v1h1Zm5 3h2v-1H8ZM6 8h1V7H6Zm1 1h1V8H7Zm0-2h1V6H7Zm1 1h1V7H8Zm2 3h1V6h-1ZM4 2h1V1H4Zm5 4h1V5H9Zm0 0"/></svg>
          </div>
          <p class="text-slate-400 text-lg mb-4">{{ searchQuery ? 'No games match your search' : 'No games published yet' }}</p>
          <button
            @click="showUploadModal = true"
            class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
          >
            Publish Your First Game
          </button>
        </div>
      </div>

      <!-- Games Card View -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="game in filteredGames" :key="game.id" class="bg-slate-700 rounded-lg overflow-hidden border border-slate-600 hover:border-purple-500 transition shadow-lg hover:shadow-xl">
          <img :src="game.image" :alt="game.title" class="w-full h-40 object-cover">
          <div class="p-4">
            <h3 class="text-lg font-bold text-white">{{ game.title }}</h3>
            <p class="text-sm text-slate-400 mb-3">{{ game.developer }}</p>
            <div class="flex justify-between items-center mb-3">
              <span class="flex items-center gap-2 text-yellow-400 font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .587l3.668 7.568L24 9.748l-6 5.854L19.335 24 12 20.201 4.665 24 6 15.602 0 9.748l8.332-1.593L12 .587z" />
                </svg>
                <span>{{ game.averageRating || game.rating || 0 }} <span class="text-xs">({{ game.ratingCount || 0 }})</span></span>
              </span>
              <span class="text-green-400 font-bold">{{ game.price }}</span>
            </div>
            <div class="flex gap-2 mb-4">
              <span v-if="game.platforms.includes('windows')" class="text-xs bg-blue-600 text-white px-2 py-1 rounded">Windows</span>
              <span v-if="game.platforms.includes('android')" class="text-xs bg-green-600 text-white px-2 py-1 rounded">Android</span>
              <span v-if="game.platforms.includes('playstation')" class="text-xs bg-purple-600 text-white px-2 py-1 rounded">PS</span>
            </div>
            <div class="flex gap-2">
              <button
                @click="editGame(game)"
                class="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm transition font-medium"
              >
                Edit
              </button>
              <button
                @click="deleteGame(game.id)"
                class="flex-1 px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded text-sm transition font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="filteredGames.length === 0" class="col-span-full">
          <div class="text-center py-12">
              <div class="mb-4 flex justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-20 h-20 text-slate-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 8.5C7 7.119 8.119 6 9.5 6S12 7.119 12 8.5 10.881 11 9.5 11 7 9.881 7 8.5zM15.5 6C16.881 6 18 7.119 18 8.5S16.881 11 15.5 11 13 9.881 13 8.5 14.119 6 15.5 6z" />
                  <path d="M21 11.5c0 4.418-3.582 8-8 8-2.171 0-4.144-.876-5.586-2.294L4 21l1.294-3.414C3.876 15.644 3 13.671 3 11.5 3 7.082 6.582 3.5 11 3.5S19 7.082 19 11.5c0 .768-.104 1.51-.298 2.205L21 11.5z" opacity=".2" />
                </svg>
              </div>
              <p class="text-slate-400 text-lg mb-4">{{ searchQuery ? 'No games match your search' : 'No games published yet' }}</p>
            <button
              @click="showUploadModal = true"
              class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
              Publish Your First Game
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Upload/Edit Modal -->
    <div
      v-if="showUploadModal"
      class="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
    >
      <div class="bg-slate-700 rounded-xl max-w-3xl w-full max-h-[95vh] overflow-y-auto shadow-2xl">
        <!-- Modal Header -->
          <div class="sticky top-0 bg-linear-to-r from-blue-600 to-purple-600 border-b border-purple-500 px-6 py-6 flex justify-between items-center">
          <div>
            <h2 class="text-3xl font-bold text-white flex items-center gap-3">
              <template v-if="editingGame">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                </svg>
                <span>Edit Game</span>
              </template>
              <template v-else>
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a5 5 0 015 5v3l3 3v3H4v-3l3-3V7a5 5 0 015-5z" opacity=".9"/>
                </svg>
                <span>Publish New Game</span>
              </template>
            </h2>
            <p class="text-blue-100 text-sm mt-1">Fill in the details below to get started</p>
          </div>
          <button
            @click="closeModal"
            class="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition text-2xl"
          >
            &times;
          </button>
        </div>

        <!-- Modal Content -->
        <form @submit.prevent="submitGame" class="p-8 space-y-6">
          <!-- Basic Info Section -->
          <div class="border-b border-slate-600 pb-6">
            <h3 class="text-lg font-bold text-white mb-4">Game Information</h3>
            
            <!-- Game Title -->
            <div class="mb-4">
              <label class="block text-sm font-semibold text-slate-300 mb-2">Game Title *</label>
              <input
                v-model="gameForm.title"
                type="text"
                required
                maxlength="100"
                placeholder="e.g., Spiritwell Adventures"
                class="w-full px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
            </div>

            <!-- Description -->
            <div>
              <label class="block text-sm font-semibold text-slate-300 mb-2">Description *</label>
              <textarea
                v-model="gameForm.description"
                required
                maxlength="2000"
                placeholder="Describe your game, what makes it unique, and why players should play it..."
                rows="4"
                class="w-full px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition resize-none"
              ></textarea>
              <p class="text-xs text-slate-400 mt-1">{{ gameForm.description.length }}/2000 characters</p>
            </div>
          </div>

          <!-- Pricing & Image Section -->
          <div class="border-b border-slate-600 pb-6">
            <h3 class="text-lg font-bold text-white mb-4">Pricing & Media</h3>
            
            <div class="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label class="block text-sm font-semibold text-slate-300 mb-2">Price *</label>
                <input
                  v-model="gameForm.price"
                  type="text"
                  required
                  maxlength="20"
                  pattern="^(FREE|\$\d+(\.\d{2})?)$"
                  title="Enter 'FREE' or a price like '$9.99'"
                  placeholder="$9.99 or FREE"
                  class="w-full px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                />
              </div>
              <div>
                <label class="block text-sm font-semibold text-slate-300 mb-2">ESRB Rating *</label>
                <select
                  v-model="gameForm.esrb"
                  class="w-full px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                >
                  <option>E (Everyone)</option>
                  <option>T (Teens)</option>
                  <option>M (Mature)</option>
                  <option>AO (Adults Only)</option>
                </select>
              </div>
            </div>

            <!-- Game Image -->
            <div>
              <label class="block text-sm font-semibold text-slate-300 mb-2">Game Image (Cover) *</label>
              <div class="border-2 border-dashed border-slate-500 rounded-lg p-6 text-center hover:border-purple-500 transition cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  @change="handleImageUpload"
                  class="hidden"
                  id="imageInput"
                />
                  <label for="imageInput" class="cursor-pointer block">
                  <img v-if="gameForm.image" :src="gameForm.image" :alt="gameForm.title" class="w-full h-40 object-cover rounded mb-2">
                  <p v-else class="text-slate-400 mb-2 flex items-center justify-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4 7h4l2-3h4l2 3h4v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7zm8 3a3 3 0 100 6 3 3 0 000-6z"/>
                    </svg>
                    <span>Click to upload image</span>
                  </p>
                  <p class="text-xs text-slate-400">Recommended: 1920x1080px (16:9 ratio)</p>
                </label>
              </div>
            </div>

            <!-- Gallery Images -->
            <div>
              <label class="block text-sm font-semibold text-slate-300 mb-2">Gallery Images (up to 3 images, stored as URLs)</label>
              <div class="space-y-3">
                <div class="border-2 border-dashed border-slate-500 rounded-lg p-6 text-center hover:border-purple-500 transition cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    @change="handleGalleryUpload"
                    class="hidden"
                    id="galleryInput"
                  />
                  <label for="galleryInput" class="cursor-pointer block">
                    <p class="text-slate-400 flex items-center justify-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M4 7h4l2-3h4l2 3h4v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7zm8 3a3 3 0 100 6 3 3 0 000-6z"/>
                      </svg>
                      <span>Click to add gallery images</span>
                    </p>
                    <p class="text-xs text-slate-400 mt-1">{{ gameForm.gallery.length }}/3 images added</p>
                  </label>
                </div>
                <div v-if="gameForm.gallery.length > 0" class="grid grid-cols-3 gap-2">
                  <div v-for="(img, idx) in gameForm.gallery" :key="idx" class="relative group">
                    <img :src="img" :alt="`Gallery ${idx + 1}`" class="w-full h-20 object-cover rounded">
                    <button
                      @click="removeGalleryImage(idx)"
                      type="button"
                      class="absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Platforms & Details Section -->
          <div class="border-b border-slate-600 pb-6">
            <h3 class="text-lg font-bold text-white mb-4">Platforms & Details</h3>
            
            <!-- Platforms -->
            <div class="mb-6">
              <label class="block text-sm font-semibold text-slate-300 mb-3">Available Platforms</label>
              <div class="grid grid-cols-3 gap-4">
                <label class="flex items-center gap-3 p-3 bg-slate-600 rounded-lg cursor-pointer hover:bg-slate-500 transition">
                  <input
                    v-model="gameForm.platforms"
                    type="checkbox"
                    value="windows"
                    class="w-4 h-4 rounded"
                  />
                  <span class="text-white font-medium">Windows</span>
                </label>
                <label class="flex items-center gap-3 p-3 bg-slate-600 rounded-lg cursor-pointer hover:bg-slate-500 transition">
                  <input
                    v-model="gameForm.platforms"
                    type="checkbox"
                    value="android"
                    class="w-4 h-4 rounded"
                  />
                  <span class="text-white font-medium">Android</span>
                </label>
                <label class="flex items-center gap-3 p-3 bg-slate-600 rounded-lg cursor-pointer hover:bg-slate-500 transition">
                  <input
                    v-model="gameForm.platforms"
                    type="checkbox"
                    value="playstation"
                    class="w-4 h-4 rounded"
                  />
                  <span class="text-white font-medium">PlayStation</span>
                </label>
              </div>
            </div>

            <!-- Developer Info -->
            <div>
              <label class="block text-sm font-semibold text-slate-300 mb-2">Developer/Studio Name</label>
              <input
                v-model="gameForm.developer"
                type="text"
                required
                maxlength="50"
                placeholder="Your studio name"
                class="w-full px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
            </div>
          </div>

          <!-- Features Section -->
          <div>
            <h3 class="text-lg font-bold text-white mb-4">Key Features</h3>
            <textarea
              v-model="gameForm.featuresText"
              placeholder="Feature 1&#10;Feature 2&#10;Feature 3&#10;Feature 4"
              rows="4"
              class="w-full px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition resize-none font-mono text-sm"
            ></textarea>
            <p class="text-xs text-slate-400 mt-1">One feature per line</p>
          </div>

          <!-- Error Message -->
          <div v-if="errorMessage" class="p-4 bg-red-900 border border-red-700 rounded-lg text-red-200 text-sm flex justify-between items-center">
            <div class="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-red-200" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.72-1.36 3.485 0l5.516 9.82c.75 1.334-.213 2.981-1.742 2.981H4.483c-1.53 0-2.492-1.647-1.742-2.981l5.516-9.82zM11 13a1 1 0 10-2 0 1 1 0 002 0zm-1-6a1 1 0 00-.993.883L9 8v3a1 1 0 001.993.117L11 11V8a1 1 0 00-1-1z" clip-rule="evenodd" />
              </svg>
              <span>{{ errorMessage }}</span>
            </div>
            <button @click="errorMessage = ''" type="button" class="text-red-300 hover:text-red-100">&times;</button>
          </div>

          <!-- Buttons -->
          <div class="flex gap-4 pt-4 bg-slate-800 -mx-8 -mb-8 px-8 py-4 rounded-b-xl">
            <button
              type="submit"
              :disabled="submitting"
              class="flex-1 bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-600 disabled:to-gray-600 text-white font-bold py-3 rounded-lg transition transform hover:scale-105"
            >
              {{ submitting ? 'Publishing...' : (editingGame ? 'Update Game' : 'Publish Game') }}
            </button>
            <button
              type="button"
              @click="closeModal"
              class="flex-1 bg-slate-600 hover:bg-slate-500 text-white font-bold py-3 rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const userGames = ref([]);
const showUploadModal = ref(false);
const editingGame = ref(null);
const submitting = ref(false);
const errorMessage = ref('');
const successMessage = ref('');
const searchQuery = ref('');
const viewMode = ref('table'); // 'table' or 'card'

const gameForm = ref({
  title: '',
  description: '',
  price: '',
  image: '',
  gallery: [],
  platforms: [],
  esrb: 'E (Everyone)',
  featuresText: '',
  developer: ''
});

const filteredGames = computed(() => {
  if (!searchQuery.value) return userGames.value;
  return userGames.value.filter(game =>
    game.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    game.developer.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const totalDownloads = computed(() => {
  return userGames.value.reduce((sum, game) => sum + (game.downloads || 0), 0);
});

const averageRating = computed(() => {
  if (userGames.value.length === 0) return '0.0';
  const sum = userGames.value.reduce((sum, game) => sum + parseFloat(game.averageRating || game.rating || 0), 0);
  return (sum / userGames.value.length).toFixed(1);
});

const topRatedCount = computed(() => {
  return userGames.value.filter(game => parseFloat(game.averageRating || game.rating || 0) >= 4).length;
});

onMounted(() => {
  loadUserGames();
  checkAuth();
});

const checkAuth = () => {
  const user = localStorage.getItem('user');
  if (!user) {
    router.push('/login');
  }
};

const loadUserGames = async () => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    // Use authenticated endpoint so each developer only sees their OWN games
    const response = await fetch(`${apiUrl}/api/developer/games`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    if (response.ok) {
      let games = await response.json();
      games = games.map(game => ({
        ...game,
        id: game.id || game._id
      }));
      userGames.value = games;
    }
  } catch (error) {
    console.error('Error loading games:', error);
  }
};

const handleImageUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      gameForm.value.image = e.target.result;
    };
    reader.readAsDataURL(file);
  }
};

const handleGalleryUpload = (event) => {
  const files = Array.from(event.target.files);
  const remainingSlots = 3 - gameForm.value.gallery.length;
  const filesToProcess = files.slice(0, remainingSlots);
  
  filesToProcess.forEach((file) => {
    if (gameForm.value.gallery.length < 3) {
      const reader = new FileReader();
      reader.onload = (e) => {
        gameForm.value.gallery.push(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  });
};

const removeGalleryImage = (index) => {
  gameForm.value.gallery.splice(index, 1);
};

const editGame = (game) => {
  editingGame.value = game;
  // Ensure we're using the correct ID that matches the endpoint
  if (!game.id && game._id) {
    game.id = game._id;
  }
  gameForm.value = {
    title: game.title,
    description: game.description,
    price: game.price,
    image: game.image,
    gallery: game.gallery ? [...game.gallery] : [],
    platforms: [...game.platforms],
    esrb: game.esrb,
    featuresText: game.features.join('\n'),
    developer: game.developer
  };
  showUploadModal.value = true;
};

const submitGame = async () => {
  if (!gameForm.value.title || !gameForm.value.description) {
    errorMessage.value = 'Title and description are required';
    return;
  }

  submitting.value = true;
  errorMessage.value = '';

  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const endpoint = editingGame.value
      ? `/api/games/${editingGame.value.id}`
      : '/api/games/upload';
    const method = editingGame.value ? 'PUT' : 'POST';

    const response = await fetch(`${apiUrl}${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify({
        title: gameForm.value.title,
        description: gameForm.value.description,
        price: gameForm.value.price,
        image: gameForm.value.image,
        gallery: gameForm.value.gallery,
        platforms: gameForm.value.platforms,
        esrb: gameForm.value.esrb,
        features: gameForm.value.featuresText.split('\n').filter(f => f.trim()),
        developer: gameForm.value.developer
      })
    });

    if (response.ok) {
      successMessage.value = editingGame.value ? 'Game updated successfully!' : 'Game published successfully!';
      setTimeout(() => {
        successMessage.value = '';
      }, 3000);
      closeModal();
      loadUserGames();
    } else {
      const data = await response.json();
      errorMessage.value = data.error || 'Operation failed';
    }
  } catch (error) {
    errorMessage.value = 'An error occurred. Please try again.';
    console.error('Upload error:', error);
  } finally {
    submitting.value = false;
  }
};

const deleteGame = async (gameId) => {
  if (!confirm('Are you sure you want to delete this game?')) return;

  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const response = await fetch(`${apiUrl}/api/games/${gameId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });

    if (response.ok) {
      loadUserGames();
    }
  } catch (error) {
    console.error('Delete error:', error);
  }
};

const closeModal = () => {
  showUploadModal.value = false;
  editingGame.value = null;
  gameForm.value = {
    title: '',
    description: '',
    price: '',
    image: '',
    gallery: [],
    platforms: [],
    esrb: 'E (Everyone)',
    featuresText: '',
    developer: ''
  };
  errorMessage.value = '';
};
</script>

<style scoped>
textarea:focus {
  outline: none;
}
</style>
