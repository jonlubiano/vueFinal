import { createRouter, createWebHistory } from 'vue-router';
import TaskManager from '../views/TaskManager.vue';

import About from '../views/AbouT.vue';

const routes = [
  { path: '/', name: 'Tasks', component: TaskManager },
  { path: '/about', name: 'About', component: About },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
