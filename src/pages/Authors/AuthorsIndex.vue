<template>
  <div class="authors-page py-5 text-center fade-in">
    <div class="container">
      <!-- Header -->
      <h1 class="display-5 fw-bold mb-3 text-gradient animate-fade-up">
        👨‍💼 Meet Our Authors
      </h1>
      <p class="lead text-light-50 mb-5 animate-fade-up">
        Discover the brilliant minds behind our books and stories.
      </p>

      <!-- Search -->
      <div class="row justify-content-center mb-5 g-3">
        <div class="col-md-6">
          <input
            type="text"
            v-model="searchTerm"
            class="form-control glass-input"
            placeholder="🔍 Search by author name..."
          />
        </div>
      </div>

      <!-- Loading -->
      <div v-if="authorsStore.loading" class="text-center py-5">
        <div class="spinner-border text-light" role="status"></div>
      </div>

      <!-- Error -->
      <div
        v-else-if="authorsStore.error"
        class="alert alert-danger glass-card text-center mx-auto w-75"
      >
        ❌ Failed to load authors. Please try again.
      </div>

      <!-- Empty -->
      <div
        v-else-if="filteredAuthors.length === 0"
        class="alert alert-warning glass-card text-center mx-auto w-75"
      >
        ⚠️ No authors found.
      </div>

      <!-- Authors Grid -->
      <div v-else class="row justify-content-center g-4">
        <div
          class="col-sm-6 col-md-4 col-lg-3"
          v-for="author in filteredAuthors"
          :key="author.id"
        >
          <div
            class="author-card glass-card p-4 h-100 d-flex flex-column align-items-center animate-fade-up"
          >
            <img
              :src="author.avatarUrl || defaultAvatar"
              :alt="author.name"
              class="author-avatar rounded-circle mb-3 border border-3 border-light shadow"
            />
            <h5 class="fw-bold text-white mb-1">{{ author.name }}</h5>
            <p class="text-light-50 small mb-3">{{ truncateBio(author.bio) }}</p>

            <router-link
              :to="{ name: 'AuthorDetails', params: { id: author.id } }"
              class="btn btn-outline-light btn-sm rounded-pill mt-auto"
            >
              View Details →
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useAuthorsStore } from "../../stores/authors";

const authorsStore = useAuthorsStore();
const searchTerm = ref("");
const defaultAvatar = "/assets/images/default-avatar.png";

onMounted(async () => {
  if (authorsStore.list.length === 0) {
    await authorsStore.fetchList();
  }
});

const filteredAuthors = computed(() => {
  if (!searchTerm.value.trim()) return authorsStore.list;
  const term = searchTerm.value.toLowerCase();
  return authorsStore.list.filter((a) =>
    a.name.toLowerCase().includes(term)
  );
});

const truncateBio = (bio) => {
  if (!bio) return "";
  return bio.length > 80 ? bio.substring(0, 80) + "..." : bio;
};
</script>

<style scoped>
.authors-page {
  background: linear-gradient(135deg, #0a0a0f, #1a1a2e);
  color: white;
  min-height: 100vh;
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

/* Glass Input */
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

/* Glass Card */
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

/* Author Avatar */
.author-avatar {
  width: 110px;
  height: 110px;
  object-fit: cover;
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
