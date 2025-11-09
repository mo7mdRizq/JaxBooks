<template>
  <div class="d-flex">
    <!-- Sidebar -->
    <aside class="bg-dark text-white p-3 vh-100" style="width: 220px;">
      <h4 class="text-center mb-4">📘 Admin</h4>
      <nav class="nav flex-column">
        <RouterLink
          class="nav-link text-white-50"
          active-class="active text-white"
          to="/admin"
        >
          Dashboard
        </RouterLink>
        <RouterLink
          class="nav-link text-white-50"
          active-class="active text-white"
          to="/admin/books"
        >
          Books
        </RouterLink>
        <RouterLink
          class="nav-link text-white-50"
          active-class="active text-white"
          to="/admin/authors"
        >
          Authors
        </RouterLink>
        <RouterLink
          class="nav-link text-white-50"
          active-class="active text-white"
          to="/"
        >
          ← Back to Site
        </RouterLink>
      </nav>
    </aside>

    <!-- Main Content -->
    <div class="flex-fill d-flex flex-column vh-100">
      <!-- Topbar -->
      <header class="bg-light border-bottom py-2 px-4 d-flex justify-content-between align-items-center">
        <h5 class="m-0">Admin Dashboard</h5>
        <button class="btn btn-outline-danger btn-sm" @click="logout">
          Logout
        </button>
      </header>

      <!-- Page Content -->
      <main class="flex-fill p-4 bg-body-tertiary overflow-auto">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const logout = () => {
  authStore.logout();
  router.push('/');
};
</script>

<style scoped>
.nav-link {
  padding: 0.5rem 0.75rem;
  border-radius: 0.375rem;
  transition: background 0.2s;
}
.nav-link:hover {
  background: rgba(255, 255, 255, 0.1);
}
.active {
  font-weight: 600;
}
</style>
