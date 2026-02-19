import type { RouteRecordRaw } from 'vue-router';

// Import more routes
import bookRoutes from './book';
import parchmentRoutes from './parchment';
import reviewRoutes from './review';
import userRoutes from './user';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
    { path: '', component: () => import('pages/IndexPage.vue') },
    ...bookRoutes,
    ...parchmentRoutes,
    ...reviewRoutes,
    ...userRoutes,
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
