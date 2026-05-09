<template>
  <div class="min-h-screen bg-slate-900">
    <!-- Header -->
    <div class="bg-slate-700 border border-slate-600 shadow-xl">
      <div class="max-w-7xl mx-auto px-4 py-10">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-4xl font-bold text-white flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
              </svg>
              <span>Earnings & Payouts</span>
            </h1>
            <p class="text-blue-100 mt-2">Manage your developer earnings and cashout methods</p>
          </div>
          <router-link to="/developer" class="bg-slate-600 hover:bg-slate-500 text-white font-semibold py-2 px-4 rounded-lg transition">
            ← Dashboard
          </router-link>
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
    <div class="max-w-4xl mx-auto px-4 py-8">
      <!-- Earnings Overview -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-slate-700 rounded-lg p-6 border border-slate-600 shadow-lg">
          <p class="text-slate-400 text-sm font-semibold uppercase tracking-wider">Current Balance</p>
          <p class="text-4xl font-bold text-green-400 mt-3">${{ earnings.earnings.toFixed(2) }}</p>
          <p class="text-slate-400 text-xs mt-2">Available for cashout</p>
        </div>

        <div class="bg-slate-700 rounded-lg p-6 border border-slate-600 shadow-lg">
          <p class="text-slate-400 text-sm font-semibold uppercase tracking-wider">Total Earned</p>
          <p class="text-4xl font-bold text-blue-400 mt-3">${{ earnings.totalEarnings.toFixed(2) }}</p>
          <p class="text-slate-400 text-xs mt-2">All time earnings</p>
        </div>

        <div class="bg-slate-700 rounded-lg p-6 border border-slate-600 shadow-lg">
          <p class="text-slate-400 text-sm font-semibold uppercase tracking-wider">Min. Cashout</p>
          <p class="text-4xl font-bold text-green-400 mt-3">${{ earnings.cashoutSettings.minimumCashout.toFixed(2) }}</p>
          <p class="text-slate-400 text-xs mt-2">Required to withdraw</p>
        </div>
      </div>

      <!-- Cashout Settings -->
      <div class="bg-slate-700 rounded-lg overflow-hidden border border-slate-600 shadow-xl mb-6">
        <div class="p-6 border-b border-slate-600 bg-slate-800">
          <h2 class="text-xl font-bold text-white">Cashout Method</h2>
          <p class="text-slate-400 text-sm mt-1">Choose how you want to receive your earnings</p>
        </div>

        <form @submit.prevent="saveCashoutSettings" class="p-8 space-y-6">
          <!-- Payment Method Selection -->
          <div class="space-y-3">
            <label class="flex items-start gap-3 p-4 bg-slate-600 rounded-lg cursor-pointer hover:bg-slate-500 transition border-2" :class="cashoutMethod === 'none' ? 'border-green-500' : 'border-transparent'">
              <input
                v-model="cashoutMethod"
                type="radio"
                value="none"
                class="w-4 h-4 rounded mt-1"
              />
              <div>
                <p class="text-white font-medium">Not Set Up</p>
                <p class="text-xs text-slate-400 mt-1">You can't receive payments yet</p>
              </div>
            </label>

            <label class="flex items-start gap-3 p-4 bg-slate-600 rounded-lg cursor-pointer hover:bg-slate-500 transition border-2" :class="cashoutMethod === 'paypal' ? 'border-green-500' : 'border-transparent'">
              <input
                v-model="cashoutMethod"
                type="radio"
                value="paypal"
                class="w-4 h-4 rounded mt-1"
              />
              <div class="flex-1">
                <p class="text-white font-medium">PayPal</p>
                <p class="text-xs text-slate-400 mt-1">Receive payments via PayPal</p>
                <input
                  v-if="cashoutMethod === 'paypal'"
                  v-model="formData.paypalEmail"
                  type="email"
                  required
                  placeholder="your-email@paypal.com"
                  class="w-full mt-2 px-3 py-2 rounded-lg bg-slate-700 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition text-sm"
                />
              </div>
            </label>

            <label class="flex items-start gap-3 p-4 bg-slate-600 rounded-lg cursor-pointer hover:bg-slate-500 transition border-2" :class="cashoutMethod === 'bank' ? 'border-green-500' : 'border-transparent'">
              <input
                v-model="cashoutMethod"
                type="radio"
                value="bank"
                class="w-4 h-4 rounded mt-1"
              />
              <div class="flex-1">
                <p class="text-white font-medium">Bank Transfer</p>
                <p class="text-xs text-slate-400 mt-1">Receive payments via direct bank transfer</p>
                <div v-if="cashoutMethod === 'bank'" class="mt-2 space-y-2">
                  <input
                    v-model="formData.bankName"
                    type="text"
                    placeholder="Bank Name"
                    class="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition text-sm"
                  />
                  <input
                    v-model="formData.bankAccount"
                    type="text"
                    placeholder="Account Number"
                    class="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition text-sm"
                  />
                  <input
                    v-model="formData.bankRoutingNumber"
                    type="text"
                    placeholder="Routing Number"
                    class="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition text-sm"
                  />
                </div>
              </div>
            </label>

            <label class="flex items-start gap-3 p-4 bg-slate-600 rounded-lg cursor-pointer hover:bg-slate-500 transition border-2" :class="cashoutMethod === 'crypto' ? 'border-green-500' : 'border-transparent'">
              <input
                v-model="cashoutMethod"
                type="radio"
                value="crypto"
                class="w-4 h-4 rounded mt-1"
              />
              <div class="flex-1">
                <p class="text-white font-medium">Cryptocurrency</p>
                <p class="text-xs text-slate-400 mt-1">Receive payments via Bitcoin or Ethereum</p>
                <input
                  v-if="cashoutMethod === 'crypto'"
                  v-model="formData.cryptoAddress"
                  type="text"
                  placeholder="Your wallet address (Bitcoin/Ethereum)"
                  class="w-full mt-2 px-3 py-2 rounded-lg bg-slate-700 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition text-sm"
                />
              </div>
            </label>
          </div>

          <!-- Tax Information -->
          <div class="border-t border-slate-600 pt-6">
            <h3 class="text-lg font-bold text-white mb-4">Tax Information</h3>
            <div>
              <label class="block text-sm font-semibold text-slate-300 mb-2">Tax ID / SSN (Optional)</label>
              <input
                v-model="formData.taxId"
                type="password"
                placeholder="For tax purposes - securely stored"
                class="w-full px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              />
              <p class="text-xs text-slate-400 mt-1">We'll use this for tax reporting purposes</p>
            </div>
          </div>

          <!-- Minimum Cashout -->
          <div class="border-t border-slate-600 pt-6">
            <h3 class="text-lg font-bold text-white mb-4">Minimum Cashout Amount</h3>
            <div>
              <label class="block text-sm font-semibold text-slate-300 mb-2">Minimum Amount ($)</label>
              <input
                v-model.number="formData.minimumCashout"
                type="number"
                min="1"
                step="0.01"
                class="w-full px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              />
              <p class="text-xs text-slate-400 mt-1">Minimum amount before you can cashout (default: $50)</p>
            </div>
          </div>

          <!-- Save Button -->
          <div class="flex gap-4 pt-4 bg-slate-800 -mx-8 -mb-8 px-8 py-4 rounded-b-lg">
            <button
              type="submit"
              :disabled="savingSettings"
              class="flex-1 bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 disabled:from-gray-600 disabled:to-gray-600 text-white font-bold py-3 rounded-lg transition transform hover:scale-105"
            >
              {{ savingSettings ? 'Saving...' : 'Save Settings' }}
            </button>
          </div>
        </form>
      </div>

      <!-- Cashout History -->
      <div class="bg-slate-700 rounded-lg overflow-hidden border border-slate-600 shadow-xl">
        <div class="p-6 border-b border-slate-600 bg-slate-800">
          <h2 class="text-xl font-bold text-white">Cashout History</h2>
          <p class="text-slate-400 text-sm mt-1">Your recent withdrawal transactions</p>
        </div>

        <div v-if="earnings.cashoutHistory && earnings.cashoutHistory.length > 0" class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-slate-800 border-b border-slate-600">
                <th class="px-6 py-4 text-left text-sm font-semibold text-slate-300">Date</th>
                <th class="px-6 py-4 text-left text-sm font-semibold text-slate-300">Amount</th>
                <th class="px-6 py-4 text-left text-sm font-semibold text-slate-300">Method</th>
                <th class="px-6 py-4 text-left text-sm font-semibold text-slate-300">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(cashout, idx) in earnings.cashoutHistory" :key="idx" class="border-b border-slate-600 hover:bg-slate-800 transition">
                <td class="px-6 py-4 text-slate-300">{{ new Date(cashout.date).toLocaleDateString() }}</td>
                <td class="px-6 py-4 text-green-400 font-semibold">${{ cashout.amount.toFixed(2) }}</td>
                <td class="px-6 py-4 text-slate-300 capitalize">{{ cashout.method }}</td>
                <td class="px-6 py-4">
                  <span :class="[
                    'px-3 py-1 rounded-full text-xs font-semibold',
                    cashout.status === 'completed' ? 'bg-green-900 text-green-200' :
                    cashout.status === 'pending' ? 'bg-yellow-900 text-yellow-200' :
                    'bg-red-900 text-red-200'
                  ]">
                    {{ cashout.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-else class="p-12 text-center">
          <p class="text-slate-400 text-lg">No cashout history yet</p>
        </div>
      </div>

      <!-- Featured Game Advertising -->
      <div class="bg-slate-700 rounded-lg overflow-hidden border border-slate-600 shadow-xl mt-8">
        <div class="p-6 border-b border-slate-600 bg-slate-800 flex justify-between items-center">
          <div>
            <h2 class="text-xl font-bold text-white">Featured Game Advertising</h2>
            <p class="text-slate-400 text-sm mt-1">Boost your game's visibility by featuring it in the main gallery banners.</p>
          </div>
          <div class="bg-green-500/20 text-green-400 border border-green-500/50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            Premium Ad Space
          </div>
        </div>

        <div class="p-8 space-y-6">
          <div v-if="userGames.length === 0" class="text-center py-6 text-slate-400">
            You have no published games to feature.
          </div>
          <div v-else class="space-y-6">
            <div>
              <label class="block text-sm font-semibold text-slate-300 mb-2">Select Game to Feature</label>
              <select 
                v-model="adCampaign.selectedGame" 
                class="w-full px-4 py-3 rounded-lg bg-slate-600 border border-slate-500 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              >
                <option value="" disabled>Choose a game...</option>
                <option v-for="game in userGames" :key="game.id" :value="game.id">
                  {{ game.title }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-300 mb-3">Select Campaign Duration</label>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label 
                  v-for="plan in adPlans" 
                  :key="plan.days"
                  class="flex flex-col p-4 bg-slate-600 rounded-lg cursor-pointer hover:bg-slate-500 transition border-2 text-center" 
                  :class="adCampaign.duration === plan.days ? 'border-green-500 bg-slate-500' : 'border-slate-500'"
                >
                  <input type="radio" v-model="adCampaign.duration" :value="plan.days" class="hidden">
                  <span class="text-white font-bold text-lg">{{ plan.days }} Days</span>
                  <span class="text-green-400 font-semibold text-xl mt-2">${{ plan.price }}</span>
                  <span class="text-xs text-slate-400 mt-1">Featured Banner placement</span>
                </label>
              </div>
            </div>

            <div class="bg-slate-800/50 p-6 rounded-lg border border-slate-600">
              <h4 class="text-white font-semibold mb-4">Payment Method</h4>
              <div class="flex gap-4">
                <div class="bg-slate-700 p-3 rounded border border-slate-500 hover:border-blue-500 transition cursor-pointer flex-1 text-center">
                  <span class="text-white font-medium">PayPal</span>
                </div>
                <div class="bg-slate-700 p-3 rounded border border-slate-500 hover:border-green-500 transition cursor-pointer flex-1 text-center">
                  <span class="text-white font-medium">Credit Card</span>
                </div>
                <div class="bg-slate-700 p-3 rounded border border-slate-500 hover:border-green-500 transition cursor-pointer flex-1 text-center">
                  <span class="text-white font-medium">Use Balance (${{ earnings.earnings.toFixed(2) }})</span>
                </div>
              </div>
            </div>
            
            <button 
              @click="purchaseAdCampaign"
              :disabled="!adCampaign.selectedGame || purchasingAd"
              class="w-full bg-linear-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-slate-600 disabled:to-slate-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-95 flex justify-center items-center gap-2"
            >
              <svg v-if="!purchasingAd" xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 11V9a2 2 0 00-2-2m2 4v4a2 2 0 104 0v-1m-4-3H9m2 0h4m6 1a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>{{ purchasingAd ? 'Processing...' : 'Purchase Campaign' }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const savingSettings = ref(false);
const purchasingAd = ref(false);
const successMessage = ref('');
const cashoutMethod = ref('none');
const userGames = ref([]);

const adPlans = [
  { days: 7, price: 19.99 },
  { days: 14, price: 34.99 },
  { days: 30, price: 59.99 }
];

const adCampaign = ref({
  selectedGame: '',
  duration: 7
});

const earnings = ref({
  earnings: 0,
  totalEarnings: 0,
  cashoutSettings: {
    method: 'none',
    paypalEmail: '',
    bankAccount: '',
    bankRoutingNumber: '',
    bankName: '',
    taxId: '',
    minimumCashout: 50
  },
  cashoutHistory: []
});

const formData = ref({
  method: 'none',
  paypalEmail: '',
  bankAccount: '',
  bankRoutingNumber: '',
  bankName: '',
  taxId: '',
  minimumCashout: 50,
  cryptoAddress: ''
});

onMounted(async () => {
  await loadEarnings();
  await loadUserGames();
});

const loadUserGames = async () => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const response = await fetch(`${apiUrl}/api/developer/games`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    if (response.ok) {
      let games = await response.json();
      userGames.value = games.map(game => ({
        ...game,
        id: game.id || game._id
      }));
    }
  } catch (error) {
    console.error('Error loading games:', error);
  }
};

const loadEarnings = async () => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const response = await fetch(`${apiUrl}/api/developer/earnings`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });

    if (response.ok) {
      earnings.value = await response.json();
      cashoutMethod.value = earnings.value.cashoutSettings.method;
      formData.value = { ...earnings.value.cashoutSettings };
    } else if (response.status === 401) {
      router.push('/login');
    }
  } catch (error) {
    console.error('Error loading earnings:', error);
  }
};

const saveCashoutSettings = async () => {
  if (cashoutMethod.value === 'paypal' && !formData.value.paypalEmail) {
    alert('Please enter your PayPal email');
    return;
  }

  if (cashoutMethod.value === 'bank' && (!formData.value.bankAccount || !formData.value.bankRoutingNumber)) {
    alert('Please enter your bank account details');
    return;
  }

  if (cashoutMethod.value === 'crypto' && !formData.value.cryptoAddress) {
    alert('Please enter your crypto wallet address');
    return;
  }

  savingSettings.value = true;

  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const response = await fetch(`${apiUrl}/api/developer/earnings`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify({
        cashoutSettings: {
          ...formData.value,
          method: cashoutMethod.value
        }
      })
    });

    if (response.ok) {
      successMessage.value = 'Cashout settings updated successfully!';
      setTimeout(() => {
        successMessage.value = '';
      }, 3000);
      await loadEarnings();
    } else {
      alert('Failed to save settings');
    }
  } catch (error) {
    console.error('Error saving cashout settings:', error);
    alert('An error occurred while saving your settings');
  } finally {
    savingSettings.value = false;
  }
};

const purchaseAdCampaign = async () => {
  purchasingAd.value = true;
  
  // Simulate payment processing and backend API call
  setTimeout(() => {
    purchasingAd.value = false;
    successMessage.value = `Successfully purchased ${adCampaign.value.duration}-day featured campaign!`;
    adCampaign.value.selectedGame = '';
    
    setTimeout(() => {
      successMessage.value = '';
    }, 5000);
  }, 1500);
};
</script>

<style scoped>
</style>
