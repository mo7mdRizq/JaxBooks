<template>
  <div class="container-fluid">
    <h2 class="mb-4">📊 Dashboard Overview</h2>

    <!-- Loading -->
    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status"></div>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="alert alert-danger text-center my-5">
      ❌ Failed to load dashboard data.
    </div>

    <!-- Stats -->
    <div v-else class="row g-4">
      <div class="col-md-6 col-lg-4">
        <div class="card shadow-sm border-0">
          <div class="card-body text-center">
            <h5 class="card-title text-muted">Total Books</h5>
            <h2 class="text-primary fw-bold">{{ booksCount }}</h2>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4">
        <div class="card shadow-sm border-0">
          <div class="card-body text-center">
            <h5 class="card-title text-muted">Total Authors</h5>
            <h2 class="text-success fw-bold">{{ authorsCount }}</h2>
          </div>
        </div>
      </div>

      <!-- Example Placeholder for Expansion -->
      <div class="col-md-6 col-lg-4">
        <div class="card shadow-sm border-0">
          <div class="card-body text-center">
            <h5 class="card-title text-muted">Next Feature</h5>
            <p class="text-secondary mb-0">Charts or Stats coming soon!</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useBooksStore } from '../../stores/books';
import { useAuthorsStore } from '../../stores/authors';

const booksStore = useBooksStore();
const authorsStore = useAuthorsStore();

const loading = ref(true);
const error = ref(false);

const booksCount = ref(0);
const authorsCount = ref(0);

onMounted(async () => {
  try {
    loading.value = true;
    error.value = false;

    // Fetch data
    await Promise.all([booksStore.fetchList(), authorsStore.fetchList()]);

    booksCount.value = booksStore.list.length;
    authorsCount.value = authorsStore.list.length;
  } catch (err) {
    console.error(err);
    error.value = true;
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
}
</style>
