<template>
  <div class="book-details-page py-5 fade-in">
    <!-- Loading -->
    <div v-if="booksStore.loading" class="text-center py-5">
      <div class="spinner-border text-light" role="status"></div>
    </div>

    <!-- Error -->
    <div v-else-if="booksStore.error" class="alert alert-danger glass-card text-center mx-auto w-75 my-5">
      ❌ Failed to load book details.
    </div>

    <!-- Book Not Found -->
    <div v-else-if="!book" class="alert alert-warning glass-card text-center mx-auto w-75 my-5">
      ⚠️ Book not found.
    </div>

    <!-- Book Details -->
    <div v-else class="container">
      <div class="glass-card p-4 p-md-5 rounded-4 shadow-lg text-start animate-fade-up">
        <div class="row g-5 align-items-center">
          <!-- Book Cover -->
          <div class="col-md-5 text-center">
            <img
              :src="book.coverUrl"
              :alt="book.title"
              class="book-cover rounded-4 shadow-lg"
            />
          </div>

          <!-- Book Info -->
          <div class="col-md-7">
            <h1 class="fw-bold text-white mb-3">{{ book.title }}</h1>

            <p class="text-light-50 mb-2">
              👤 Author:
              <router-link
                :to="`/authors/${book.authorId}`"
                class="fw-bold text-gradient text-decoration-none"
              >
                {{ authorName }}
              </router-link>
            </p>

            <p class="text-light-50 mb-4">📅 Year: {{ book.year }}</p>

            <!-- Tags -->
            <div class="mb-4">
              <span
                v-for="tag in book.tags"
                :key="tag"
                class="badge bg-gradient me-2 px-3 py-2"
              >
                {{ tag }}
              </span>
            </div>

            <!-- Description -->
            <p class="lead text-light-70 mb-4">{{ book.description }}</p>

            <!-- Back Button -->
            <router-link
              to="/books"
              class="btn btn-outline-light rounded-pill px-4"
            >
              ← Back to Books
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useBooksStore } from "../../stores/books";
import { useAuthorsStore } from "../../stores/authors";

const route = useRoute();
const booksStore = useBooksStore();
const authorsStore = useAuthorsStore();

const bookId = ref(route.params.id);
const book = computed(() => booksStore.currentBook);

onMounted(async () => {
  booksStore.loading = true;
  try {
    if (!bookId.value) throw new Error("Invalid book ID");
    console.log("📘 Fetching book with ID:", bookId.value);

    await booksStore.fetchById(bookId.value);

    if (authorsStore.list.length === 0) await authorsStore.fetchList();
  } catch (err) {
    console.error("❌ Failed to fetch book:", err);
    booksStore.error = err;
  } finally {
    booksStore.loading = false;
  }
});

const authorName = computed(() => {
  const author = authorsStore.list.find(
    (a) => String(a.id) === String(book.value?.authorId)
  );
  return author ? author.name : "Unknown";
});
</script>

<style scoped>
.book-details-page {
  background: linear-gradient(135deg, #0a0a0f, #1a1a2e);
  min-height: 100vh;
  color: white;
}

.glass-card {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(14px);
  transition: all 0.3s ease;
}

.glass-card:hover {
  box-shadow: 0 0 25px rgba(0, 200, 255, 0.2);
  transform: translateY(-4px);
}

.book-cover {
  width: 100%;
  max-height: 450px;
  object-fit: cover;
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.text-gradient {
  background: linear-gradient(90deg, #00b4db, #0083b0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.text-light-50 {
  color: rgba(255, 255, 255, 0.7);
}

.text-light-70 {
  color: rgba(255, 255, 255, 0.85);
}

.bg-gradient {
  background: linear-gradient(90deg, #00b4db, #0083b0);
  border: none;
  color: white;
}

.animate-fade-up {
  animation: fadeUp 0.8s ease both;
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
</style>
