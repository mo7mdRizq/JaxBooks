<template>
  <!-- Loading -->
  <div v-if="authorsStore.loading" class="text-center py-5">
    <div class="spinner-border text-primary" role="status"></div>
  </div>

  <!-- Error -->
  <div v-else-if="authorsStore.error" class="alert alert-danger text-center my-5">
    ❌ Failed to load author details.
  </div>

  <!-- Not Found -->
  <div v-else-if="!author" class="alert alert-warning text-center my-5">
    ⚠️ Author not found.
  </div>

  <!-- Author Details -->
  <div v-else class="container py-5">
    <div class="row g-4 align-items-center">
      <!-- Avatar -->
      <div class="col-md-4 text-center">
        <img
          :src="author.avatarUrl"
          :alt="author.name"
          class="rounded-circle shadow-sm"
          style="width: 200px; height: 200px; object-fit: cover;"
        />
      </div>

      <!-- Info -->
      <div class="col-md-8">
        <h1 class="mb-3">{{ author.name }}</h1>
        <p class="lead">{{ author.bio }}</p>

        <router-link to="/authors" class="btn btn-outline-secondary mt-3">
          ← Back to Authors
        </router-link>
      </div>
    </div>

    <!-- Books by Author -->
    <hr class="my-5" />
    <h3 class="mb-4 text-center">📚 Books by {{ author.name }}</h3>

    <div v-if="authorBooks.length === 0" class="alert alert-warning text-center">
      No books found for this author.
    </div>

    <div v-else class="row g-4">
      <div
        v-for="book in authorBooks"
        :key="book.id"
        class="col-sm-6 col-md-4 col-lg-3"
      >
        <div class="card h-100 shadow-sm">
          <img
            :src="book.coverUrl"
            :alt="book.title"
            class="card-img-top"
            style="height: 200px; object-fit: cover;"
          />
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">{{ book.title }}</h5>
            <p class="text-muted small mb-3">{{ book.year }}</p>

            <router-link
              :to="`/books/${book.id}`"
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
import { computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthorsStore } from '../../stores/authors';
import { useBooksStore } from '../../stores/books';

const route = useRoute();
const authorsStore = useAuthorsStore();
const booksStore = useBooksStore();

// 👇 لا تحوّلها لـ Number
const authorId = route.params.id;
const author = computed(() => authorsStore.currentAuthor);

onMounted(async () => {
  authorsStore.loading = true;
  try {
    await authorsStore.fetchById(authorId);
    if (booksStore.list.length === 0) await booksStore.fetchList();
  } catch (err) {
    console.error("❌ Failed to fetch author:", err);
    authorsStore.error = err;
  } finally {
    authorsStore.loading = false;
  }
});

// ✅ الكتب الخاصة بالمؤلف
const authorBooks = computed(() => {
  return booksStore.list.filter(
    book => String(book.authorId) === String(authorId)
  );
});
</script>
