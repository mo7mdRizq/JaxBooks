<template>
  <div class="books-page py-5 text-center fade-in">
    <div class="container">
      <h1 class="display-5 fw-bold mb-3 text-gradient">📚 Our Library</h1>
      <p class="lead text-light-50 mb-5">
        Discover amazing books and explore stories from talented authors.
      </p>

      <!-- Search & Filter -->
      <div class="row justify-content-center mb-5 g-3">
        <div class="col-md-5">
          <input
            type="text"
            v-model="searchTerm"
            class="form-control glass-input"
            placeholder="🔍 Search by title..."
          />
        </div>
        <div class="col-md-4">
          <select v-model="selectedAuthor" class="form-select glass-input">
            <option :value="0">All Authors</option>
            <option
              v-for="a in authorsStore.list"
              :key="a.id"
              :value="a.id"
            >
              {{ a.name }}
            </option>
          </select>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="booksStore.loading" class="text-center py-5">
        <div class="spinner-border text-light" role="status"></div>
      </div>

      <!-- Error -->
      <div v-else-if="booksStore.error" class="alert alert-danger glass-card">
        ❌ Error loading books. Please try again.
      </div>

      <!-- Empty -->
      <div
        v-else-if="filteredBooks.length === 0"
        class="alert alert-warning glass-card"
      >
        No books found.
      </div>

      <!-- Books Grid -->
      <div v-else class="row justify-content-center g-4">
        <div
          class="col-sm-6 col-md-4 col-lg-3"
          v-for="book in filteredBooks"
          :key="book.id"
        >
          <div class="book-card glass-card p-3 h-100 d-flex flex-column align-items-center animate-fade-up">
            <img
              :src="book.coverUrl"
              :alt="book.title"
              class="book-cover rounded-4 mb-3"
            />
            <h5 class="fw-bold text-white mb-1">{{ book.title }}</h5>
            <p class="small text-light-50 mb-2">{{ getAuthorName(book.authorId) }}</p>
            <p class="text-light-50 small">{{ book.year }}</p>
            <router-link
              class="btn btn-outline-light btn-sm mt-auto rounded-pill"
              :to="`/books/${book.id}`"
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
import { ref, computed, onMounted } from "vue";
import { useBooksStore } from "../../stores/books";
import { useAuthorsStore } from "../../stores/authors";

const booksStore = useBooksStore();
const authorsStore = useAuthorsStore();

const searchTerm = ref("");
const selectedAuthor = ref(0);

onMounted(async () => {
  if (booksStore.list.length === 0) await booksStore.fetchList();
  if (authorsStore.list.length === 0) await authorsStore.fetchList();
});

const filteredBooks = computed(() => {
  let books = booksStore.list;
  if (searchTerm.value.trim()) {
    const term = searchTerm.value.toLowerCase();
    books = books.filter((b) => b.title.toLowerCase().includes(term));
  }
  if (selectedAuthor.value) {
    books = books.filter((b) => b.authorId === selectedAuthor.value);
  }
  return books;
});

const getAuthorName = (authorId) => {
  if (!authorId) return "Unknown";
  const author = authorsStore.list.find(
    (a) => String(a.id) === String(authorId)
  );
  return author ? author.name : `Missing (${String(authorId)})`;
};
</script>

<style scoped>
.books-page {
  background: linear-gradient(135deg, #0a0a0f, #1a1a2e);
  color: white;
  min-height: 100vh;
}

.text-gradient {
  background: linear-gradient(90deg, #00b4db, #0083b0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.text-light-50 {
  color: rgba(255, 255, 255, 0.7);
}

.glass-input {
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  padding: 10px 15px;
  border-radius: 12px;
  backdrop-filter: blur(10px);
}

.glass-input::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

.glass-card {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(12px);
  transition: all 0.3s ease;
}

.glass-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 20px rgba(0, 200, 255, 0.2);
}

.book-cover {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 12px;
}

.animate-fade-up {
  animation: fadeUp 0.8s ease both;
}

select option {
  color: darkgray;
}

@keyframes fadeUp {
  0% {
    opacity: 0;
    transform: translateY(25px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
