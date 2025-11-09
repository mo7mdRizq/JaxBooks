<template>
  <div class="container py-4">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>👩‍💼 Authors Management</h2>
      <RouterLink to="/admin/authors/new" class="btn btn-primary">
        ➕ Add Author
      </RouterLink>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary"></div>
    </div>

    <!-- No authors -->
    <div v-else-if="authorsStore.list.length === 0" class="alert alert-warning">
      No authors found. Please add one.
    </div>

    <!-- Table -->
    <div v-else class="table-responsive">
      <table class="table table-striped align-middle">
        <thead>
          <tr>
            <th>#</th>
            <th>Avatar</th>
            <th>Name</th>
            <!-- <th>Birth Year</th> -->
            <!-- <th>Nationality</th> -->
            <th>Books</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="author in authorsStore.list" :key="author.id">
            <td>{{ author.id }}</td>
            <td>
              <img
                :src="author.avatarUrl || 'https://via.placeholder.com/50'"
                alt="avatar"
                class="rounded-circle"
                width="50"
                height="50"
              />
            </td>
            <td>{{ author.name }}</td>
            <!-- <td>{{ author.birthYear }}</td> -->
            <!-- <td>{{ author.nationality }}</td> -->
            <td>
              <RouterLink
                :to="`/admin/books?author=${author.id}`"
                class="btn btn-outline-secondary btn-sm"
              >
                View Books
              </RouterLink>
            </td>
            <td>
              <RouterLink
                :to="`/admin/authors/${author.id}/edit`"
                class="btn btn-sm btn-warning me-2"
              >
                ✏️ Edit
              </RouterLink>
              <button
                @click="confirmDelete(author)"
                class="btn btn-sm btn-danger"
              >
                🗑 Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Confirm Delete Modal -->
    <ConfirmModal
      v-if="showConfirm"
      title="Delete Author"
      message="Are you sure you want to delete this author?"
      @confirm="deleteAuthor"
      @cancel="showConfirm = false"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";
import { useAuthorsStore } from "../../../stores/authors";
import { useBooksStore } from "../../../stores/books";
import ConfirmModal from "../../../components/admin/ConfirmModal.vue";
import { useToast } from "../../../composables/useToast";

const authorsStore = useAuthorsStore();
const booksStore = useBooksStore();
const toast = useToast();

const loading = ref(true);
const showConfirm = ref(false);
const authorToDelete = ref(null);

onMounted(async () => {
  await authorsStore.fetchList();
  await booksStore.fetchList();
  loading.value = false;
});

const confirmDelete = (author) => {
  authorToDelete.value = author;
  showConfirm.value = true;
};

const deleteAuthor = async () => {
  if (!authorToDelete.value) return;

  try {
    await authorsStore.remove(authorToDelete.value.id);
    toast.success(`Deleted author: ${authorToDelete.value.name}`);
  } catch {
    toast.error("Failed to delete author.");
  } finally {
    showConfirm.value = false;
  }
};
</script>
