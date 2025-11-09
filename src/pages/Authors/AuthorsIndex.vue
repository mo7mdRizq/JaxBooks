<template>
  <div class="container py-5">
    <h1 class="text-center mb-4">👨‍💼 Authors</h1>

    <!-- Search -->
    <div class="row justify-content-center mb-4">
      <div class="col-md-6">
        <input
          type="text"
          v-model="searchTerm"
          class="form-control"
          placeholder="Search by author name..."
        />
      </div>
    </div>

    <!-- Loading -->
    <div v-if="authorsStore.loading" class="text-center py-5">
      <div class="spinner-border text-primary" role="status"></div>
    </div>

    <!-- Error -->
    <div v-else-if="authorsStore.error" class="alert alert-danger text-center">
      ❌ Failed to load authors. Please try again.
    </div>

    <!-- Empty -->
    <div v-else-if="filteredAuthors.length === 0" class="alert alert-warning text-center">
      ⚠️ No authors found.
    </div>

    <!-- Authors List -->
    <div v-else class="row g-4">
      <div
        v-for="author in filteredAuthors"
        :key="author.id"
        class="col-sm-6 col-md-4 col-lg-3"
      >
        <div class="card text-center h-100 shadow-sm">
          <img
            :src="author.avatarUrl"
            :alt="author.name"
            class="card-img-top rounded-circle mx-auto mt-3"
            style="width: 100px; height: 100px; object-fit: cover;"
          />
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">{{ author.name }}</h5>
            <p class="text-muted small">{{ truncateBio(author.bio) }}</p>

            <router-link
              :to="`/authors/${author.id}`"
              class="btn btn-outline-primary mt-auto"
            >
              View Details
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useAuthorsStore } from '../../stores/authors';

const authorsStore = useAuthorsStore();
const searchTerm = ref('');

onMounted(async () => {
  if (authorsStore.list.length === 0) {
    await authorsStore.fetchList();
  }
});

const filteredAuthors = computed(() => {
  if (searchTerm.value.trim() === '') return authorsStore.list;
  const term = searchTerm.value.toLowerCase();
  return authorsStore.list.filter(a => a.name.toLowerCase().includes(term));
});

const truncateBio = (bio) => {
  if (!bio) return '';
  return bio.length > 80 ? bio.substring(0, 80) + '...' : bio;
};
</script>
