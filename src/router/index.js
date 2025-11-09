import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

// Layouts
import PublicLayout from '../layouts/PublicLayout.vue';
import AdminLayout from '../layouts/AdminLayout.vue';

// Pages (Lazy Loading)
const Home = () => import('../pages/Home.vue');
const About = () => import('../pages/About.vue');
const BooksIndex = () => import('../pages/Books/BooksIndex.vue');
const BookDetails = () => import('../pages/Books/BookDetails.vue');
const AuthorsIndex = () => import('../pages/Authors/AuthorsIndex.vue');
const AuthorDetails = () => import('../pages/Authors/AuthorDetails.vue');
const Dashboard = () => import('../pages/Admin/Dashboard.vue');
const AdminBooks = () => import('../pages/Admin/Books/AdminBooks.vue');
const BookForm = () => import('../pages/Admin/Books/BookForm.vue');
const AdminAuthors = () => import('../pages/Admin/Authors/AdminAuthors.vue');

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: PublicLayout,
      children: [
        { path: '', name: 'Home', component: Home },
        { path: 'about', name: 'About', component: About },
        { path: 'books', name: 'BooksIndex', component: BooksIndex },
        { path: 'books/:id', name: 'BookDetails', component: BookDetails, props: true },
        { path: 'authors', name: 'AuthorsIndex', component: AuthorsIndex },
        { path: 'authors/:id', name: 'AuthorDetails', component: AuthorDetails, props: true },
      ],
    },
    {
      path: '/admin',
      component: AdminLayout,
      children: [
        { path: '', name: 'AdminDashboard', component: Dashboard },
        { path: 'books', name: 'AdminBooks', component: AdminBooks },
        { path: 'books/new', name: 'AdminBookNew', component: BookForm },
        { path: 'books/:id/edit', name: 'AdminBookEdit', component: BookForm, props: true },
        { path: 'authors', name: 'AdminAuthors', component: AdminAuthors },
        { path: 'authors/new', name: 'AdminAuthorNew', component: () => import('../pages/Admin/Authors/AuthorForm.vue') },
        { path: 'authors/:id/edit', name: 'AdminAuthorEdit', component: () => import('../pages/Admin/Authors/AuthorForm.vue'), props: true },
      ],
    },

  ],
});

// حماية مسارات الأدمن
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  if (to.path.startsWith('/admin') && !authStore.isAdmin) {
    next('/');
  } else {
    next();
  }
});

export default router;
