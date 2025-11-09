<template>
  <div class="container-fluid">
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2 class="m-0">📚 Manage Books</h2>
      <RouterLink to="/admin/books/new" class="btn btn-primary">
        ➕ New Book
      </RouterLink>
    </div>

    <!-- Loading -->
    <div v-if="booksStore.loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status"></div>
    </div>

    <!-- Error -->
    <div v-else-if="booksStore.error" class="alert alert-danger text-center my-5">
      ❌ Failed to load books list.
    </div>

    <!-- Empty State -->
    <div v-else-if="booksStore.list.length === 0" class="alert alert-warning text-center my-5">
      ⚠️ No books found. Try adding one!
    </div>

    <!-- Table -->
    <div v-else class="table-responsive">
      <table class="table table-striped align-middle shadow-sm">
        <thead class="table-light">
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Author</th>
            <th>Year</th>
            <th>Tags</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="book in booksStore.list" :key="book.id">
            <td>{{ book.id }}</td>
            <td>{{ book.title }}</td>
            <td>{{ getAuthorName(book.authorId) }}</td>
            <td>{{ book.year }}</td>
            <td>
              <span
                v-for="tag in book.tags"
                :key="tag"
                class="badge bg-secondary me-1"
              >
                {{ tag }}
              </span>
            </td>
            <td>
              <RouterLink
                :to="`/admin/books/${book.id}/edit`"
                class="btn btn-sm btn-outline-primary me-2"
              >
                ✏️ Edit
              </RouterLink>
              <button
                class="btn btn-sm btn-outline-danger"
                @click="confirmDelete(book)"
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
      title="Delete Book"
      message="Are you sure you want to delete this book?"
      @confirm="deleteBook"
      @cancel="showConfirm = false"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useBooksStore } from '../../../stores/books';
import { useAuthorsStore } from '../../../stores/authors';
import ConfirmModal from '../../../components/admin/ConfirmModal.vue';
import { useToast } from '../../../composables/useToast';

const booksStore = useBooksStore();
const authorsStore = useAuthorsStore();
const toast = useToast();

const showConfirm = ref(false);
const selectedBook = ref(null);

onMounted(async () => {
  console.log("🚀 Fetching authors and books...");
  await authorsStore.fetchList();
  console.log("✅ Authors loaded:", authorsStore.list);

  await booksStore.fetchList();
  console.log("✅ Books loaded:", booksStore.list);
});


// Helpers
const getAuthorName = (authorId) => {
  if (!authorId) return "Unknown";
  const author = authorsStore.list.find(a => String(a.id) === String(authorId));
  return author ? author.name : `Missing (${String(authorId)})`;
};





// Delete Flow
const confirmDelete = (book) => {
  selectedBook.value = book;
  showConfirm.value = true;
};

const deleteBook = async () => {
  if (!selectedBook.value) return;
  try {
    await booksStore.remove(selectedBook.value.id);
    toast.success(`Book "${selectedBook.value.title}" deleted successfully.`);
  } catch (err) {
    toast.error('Failed to delete book.');
  } finally {
    showConfirm.value = false;
  }
};
</script>

<style scoped>
.table th {
  white-space: nowrap;
}
</style>
