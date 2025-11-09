<template>
  <div class="author-details-page py-5 text-center fade-in">
    <div class="container">
      <!-- Header -->
      <h1 class="display-5 fw-bold mb-3 text-gradient animate-fade-up">
        👤 Author Profile
      </h1>
      <p class="lead text-light-50 mb-5 animate-fade-up">
        Learn more about this author and their literary journey.
      </p>

      <!-- Loading -->
      <div v-if="authorsStore.loading || booksStore.loading" class="text-center py-5">
        <div class="spinner-border text-light" role="status"></div>
      </div>

      <!-- Error -->
      <div v-else-if="authorsStore.error" class="alert alert-danger glass-card">
        ❌ Failed to load author details. Please try again.
      </div>

      <!-- Author Card -->
      <div
        v-else-if="author"
        class="author-card glass-card p-5 mx-auto animate-fade-up"
      >
        <div class="d-flex flex-column align-items-center">
          <img
            :src="author.avatarUrl || defaultAvatar"
            alt="Author Avatar"
            class="author-avatar rounded-circle shadow mb-3 border border-3 border-light"
          />
          <h2 class="fw-bold text-white mb-2">{{ author.name }}</h2>
          <p class="text-light-50 mb-4 px-md-5">{{ author.bio }}</p>

          <router-link
            to="/authors"
            class="btn btn-outline-light rounded-pill px-4"
          >
            ← Back to Authors
          </router-link>
        </div>

        <!-- Books by the Author -->
        <div
          v-if="author.books && author.books.length"
          class="mt-5 animate-fade-up"
        >
          <h4 class="text-gradient mb-4">📚 Books by {{ author.name }}</h4>
          <div class="row justify-content-center g-4">
            <div
              v-for="book in author.books"
              :key="book.id"
              class="col-sm-6 col-md-4 col-lg-3"
            >
              <div class="glass-card p-3 h-100 d-flex flex-column align-items-center">
                <img
                  :src="book.coverUrl"
                  :alt="book.title"
                  class="book-cover rounded-4 mb-3"
                />
                <h6 class="fw-bold text-white mb-1">{{ book.title }}</h6>
                <p class="text-light-50 small mb-2">{{ book.genre }}</p>
                <router-link
                  :to="{ name: 'BookDetails', params: { id: book.id } }"
                  class="btn btn-outline-light btn-sm rounded-pill mt-auto"
                >
                  View Book →
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- No Books -->
        <div
          v-else
          class="alert alert-info glass-card mt-4 text-center"
        >
          ℹ️ No books found for this author.
        </div>
      </div>

      <!-- Not Found -->
      <div v-else class="alert alert-warning glass-card">
        ⚠️ Author not found.
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, computed } from "vue";
import { useRoute } from "vue-router";
import { useAuthorsStore } from "../../stores/authors";
import { useBooksStore } from "../../stores/books";

const route = useRoute();
const authorsStore = useAuthorsStore();
const booksStore = useBooksStore();
const authorId = route.params.id;
const defaultAvatar = "/assets/images/default-avatar.png";

onMounted(async () => {
  // تحميل البيانات عند الدخول للصفحة
  if (booksStore.list.length === 0) await booksStore.fetchList();
  await authorsStore.fetchById(authorId);
});

// نكوّن بيانات المؤلف + كتبه
const author = computed(() => {
  if (!authorsStore.currentAuthor) return null;
  const authorData = { ...authorsStore.currentAuthor };
  authorData.books = booksStore.list.filter(
    (b) => String(b.authorId) === String(authorId)
  );
  return authorData;
});
</script>

<style scoped>
.author-details-page {
  background: linear-gradient(135deg, #0a0a0f, #1a1a2e);
  min-height: 100vh;
  color: white;
}

/* Gradient title */
.text-gradient {
  background: linear-gradient(90deg, #00b4db, #0083b0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Subtext */
.text-light-50 {
  color: rgba(255, 255, 255, 0.7);
}

/* Glass card effect */
.glass-card {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(14px);
  transition: all 0.3s ease;
}
.glass-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 25px rgba(255, 255, 255, 0.1);
}

/* Avatar */
.author-avatar {
  width: 160px;
  height: 160px;
  object-fit: cover;
  background: rgba(255, 255, 255, 0.1);
}

/* Book Cards */
.book-cover {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 1rem;
}

/* Animations */
.animate-fade-up {
  animation: fadeUp 0.8s ease both;
}
.fade-in {
  animation: fadeIn 1.3s ease forwards;
}
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(25px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
