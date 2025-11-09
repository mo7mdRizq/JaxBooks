<template>
  <div class="home-modern">
    <!-- 🌌 Hero Section -->
    <section class="hero text-center text-light py-5 fade-up">
      <div class="container">
        <h1 class="display-4 fw-bold mb-3">
          Welcome to <span class="gradient-text">JaxBooks</span>
        </h1>
        <p class="lead text-light-50 mx-auto" style="max-width: 750px;">
          Explore a world of imagination — where stories, authors, and creativity meet.
          Discover your next favorite book today 📚
        </p>
        <RouterLink to="/books" class="btn btn-primary btn-lg mt-4">
          Browse Books
        </RouterLink>
      </div>
    </section>

    <!-- 📖 Latest Books Section -->
    <section class="latest-books py-5 fade-in">
      <div class="container">
        <h2 class="fw-semibold text-light mb-5 text-center">📚 Latest Books</h2>

        <div v-if="booksStore.loading" class="text-center my-5">
          <div class="spinner-border text-light" role="status"></div>
        </div>

        <div v-else-if="booksStore.error" class="alert alert-danger text-center">
          ❌ Failed to load books.
        </div>

        <div v-else-if="latestBooks.length === 0" class="alert alert-warning text-center">
          ⚠️ No books found yet.
        </div>

        <div class="row g-4 justify-content-center">
          <div
            v-for="book in latestBooks"
            :key="book.id"
            class="col-12 col-sm-6 col-md-4 col-lg-3"
          >
            <div class="glass-card p-3 text-start h-100 position-relative">
              <img
                :src="book.coverUrl || 'https://via.placeholder.com/300x400?text=No+Image'"
                :alt="book.title"
                class="book-cover rounded-4 mb-3 shadow-sm"
              />
              <h5 class="fw-bold text-white">{{ book.title }}</h5>
              <p class="small text-light-50 mb-2">
                By {{ getAuthorName(book.authorId) }}
              </p>
              <p class="small text-light-50">{{ book.year }}</p>
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <span
                    v-for="tag in book.tags"
                    :key="tag"
                    class="badge bg-secondary bg-opacity-75 me-1"
                  >
                    {{ tag }}
                  </span>
                </div>
                <RouterLink
                  :to="`/books/${book.id}`"
                  class="stretched-link text-decoration-none"
                >
                  <i class="bi bi-arrow-right-circle text-light fs-5"></i>
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { RouterLink } from "vue-router";
import { useBooksStore } from "@/stores/books";
import { useAuthorsStore } from "@/stores/authors";
import { computed, onMounted } from "vue";

const booksStore = useBooksStore();
const authorsStore = useAuthorsStore();

onMounted(async () => {
  await authorsStore.fetchList();
  await booksStore.fetchList();
});

// 🧠 Latest 4 books
const latestBooks = computed(() =>
  [...booksStore.list].slice(-4).reverse()
);

// 🧩 Helper to get author name
const getAuthorName = (authorId) => {
  if (!authorId) return "Unknown";
  const author = authorsStore.list.find(
    (a) => String(a.id) === String(authorId)
  );
  return author ? author.name : "Unknown";
};
</script>

<style scoped>
.home-modern {
  min-height: 100vh;
  background: radial-gradient(ellipse at top, #0d1117 0%, #000 100%);
  color: white;
  overflow: hidden;
}

/* 🌌 Hero */
.hero {
  position: relative;
  z-index: 2;
}

.gradient-text {
  background: linear-gradient(90deg, #00d4ff, #8a2be2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* 💎 Book Cards */
.glass-card {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.4s ease;
  color: white;
  overflow: hidden;
  position: relative;
}
.glass-card:hover {
  transform: translateY(-6px) scale(1.03);
  background: rgba(255, 255, 255, 0.15);
  box-shadow: 0 0 25px rgba(255, 255, 255, 0.1);
}

.book-cover {
  width: 100%;
  height: 250px;
  object-fit: cover;
}

/* 🌀 Animations */
.fade-up {
  animation: fadeUp 1.3s ease forwards;
}
.fade-in {
  animation: fadeIn 1.3s ease forwards;
}
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(40px);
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
