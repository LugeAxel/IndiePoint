import { createRouter, createWebHistory } from 'vue-router';
import Gallery from '../page/gallery.vue';
import Description from '../page/description.vue';
import Login from '../page/login.vue';
import Signup from '../page/signup.vue';
import Developer from '../page/developer.vue';
import Wishlist from '../page/wishlist.vue';
import ProfileSettings from '../page/ProfileSettings.vue';
import EarningsSettings from '../page/EarningsSettings.vue';

const routes = [
  {
    path: '/',
    name: 'Gallery',
    component: Gallery,
    meta: { title: 'IndiePoint - Games Gallery' }
  },
  {
    path: '/description/:id',
    name: 'Description',
    component: Description,
    meta: { title: 'Game Description' }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { title: 'Login - IndiePoint' }
  },
  {
    path: '/signup',
    name: 'Signup',
    component: Signup,
    meta: { title: 'Sign Up - IndiePoint' }
  },
  {
    path: '/developer',
    name: 'Developer',
    component: Developer,
    meta: { title: 'Developer Dashboard - IndiePoint' }
  },
  {
    path: '/wishlist',
    name: 'Wishlist',
    component: Wishlist,
    meta: { title: 'My Wishlist - IndiePoint' }
  },
  {
    path: '/profile',
    name: 'ProfileSettings',
    component: ProfileSettings,
    meta: { title: 'Profile Settings - IndiePoint' }
  },
  {
    path: '/earnings',
    name: 'EarningsSettings',
    component: EarningsSettings,
    meta: { title: 'Earnings & Payouts - IndiePoint' }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// Route guard: Protect developer route and wishlist route
router.beforeEach((to, from, next) => {
  if (to.name === 'Developer') {
    const user = localStorage.getItem('user');
    if (!user) {
      // Not logged in, redirect to login
      next({ name: 'Login' });
      return;
    }
    
    const userData = JSON.parse(user);
    if (userData.role !== 'developer') {
      // Not a developer, redirect to home
      alert('Access Denied: Developer access required. Only developers can access this page.');
      next({ name: 'Gallery' });
      return;
    }
  }

  if (to.name === 'Wishlist') {
    const user = localStorage.getItem('user');
    if (!user) {
      // Not logged in, redirect to login
      next({ name: 'Login' });
      return;
    }
  }

  if (to.name === 'ProfileSettings') {
    const user = localStorage.getItem('user');
    if (!user) {
      // Not logged in, redirect to login
      next({ name: 'Login' });
      return;
    }
  }

  if (to.name === 'EarningsSettings') {
    const user = localStorage.getItem('user');
    if (!user) {
      // Not logged in, redirect to login
      next({ name: 'Login' });
      return;
    }

    const userData = JSON.parse(user);
    if (userData.role !== 'developer') {
      // Not a developer, redirect to home
      alert('Access Denied: Developer access required to view earnings.');
      next({ name: 'Gallery' });
      return;
    }
  }
  
  next();
});

// Update document title
router.afterEach((to) => {
  document.title = to.meta.title || 'IndiePoint';
});

export default router;
