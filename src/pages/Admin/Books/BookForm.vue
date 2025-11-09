<template>
  <div class="container py-4">
    <h2 class="mb-4">
      {{ isEdit ? "✏️ Edit Book" : "➕ Add New Book" }}
    </h2>

    <!-- Loading -->
    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary"></div>
    </div>

    <!-- No authors found -->
    <div
      v-else-if="!isEdit && authorsStore.list.length === 0"
      class="alert alert-warning text-center"
    >
      ⚠️ No authors found. Please create an author first.
    </div>

    <!-- FORM -->
    <form v-else @submit.prevent="handleSubmit" novalidate>
      <!-- Title -->
      <div class="mb-3">
        <label class="form-label">Title</label>
        <input
          v-model="form.title"
          class="form-control"
          :class="{ 'is-invalid': errors.title }"
        />
        <div class="invalid-feedback">{{ errors.title }}</div>
      </div>

      <!-- Author -->
      <div class="mb-3">
        <label class="form-label">Author</label>
        <select
          v-model="form.authorId"
          class="form-select"
          :class="{ 'is-invalid': errors.authorId }"
        >
          <option :value="null">-- Select Author --</option>
          <option v-for="a in authorsStore.list" :key="a.id" :value="a.id">
            {{ a.name }}
          </option>
        </select>
        <div class="invalid-feedback">{{ errors.authorId }}</div>
      </div>

      <!-- Year -->
      <div class="mb-3">
        <label class="form-label">Year</label>
        <input
          type="number"
          v-model.number="form.year"
          class="form-control"
          :class="{ 'is-invalid': errors.year }"
        />
        <div class="invalid-feedback">{{ errors.year }}</div>
      </div>

      <!-- Tags -->
      <div class="mb-3">
        <label class="form-label">Tags</label>
        <div class="input-group mb-2">
          <input
            v-model="tagInput"
            class="form-control"
            placeholder="Add a tag..."
          />
          <button
            type="button"
            class="btn btn-outline-primary"
            @click="addTag"
            :disabled="tagInput.trim() === ''"
          >
            Add
          </button>
        </div>

        <div>
          <span
            v-for="tag in form.tags"
            :key="tag"
            class="badge bg-secondary me-2 mb-2"
          >
            {{ tag }}
            <button
              type="button"
              class="btn-close btn-close-white btn-sm ms-1"
              @click="removeTag(tag)"
            ></button>
          </span>
        </div>

        <div class="text-danger small" v-if="errors.tags">
          {{ errors.tags }}
        </div>
      </div>

      <!-- Cover URL -->
      <div class="mb-3">
        <label class="form-label">Cover URL</label>
        <input
          v-model="form.coverUrl"
          class="form-control"
          :class="{ 'is-invalid': errors.coverUrl }"
        />
        <div class="invalid-feedback">{{ errors.coverUrl }}</div>
      </div>

      <!-- Description -->
      <div class="mb-3">
        <label class="form-label">Description</label>
        <textarea
          v-model="form.description"
          class="form-control"
          rows="5"
          :class="{ 'is-invalid': errors.description }"
        ></textarea>
        <div class="invalid-feedback">{{ errors.description }}</div>
      </div>

      <!-- Actions -->
      <button class="btn btn-primary" :disabled="submitting">
        {{ isEdit ? "Save Changes" : "Create Book" }}
      </button>

      <RouterLink to="/admin/books" class="btn btn-secondary ms-2">
        Cancel
      </RouterLink>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useBooksStore } from "../../../stores/books";
import { useAuthorsStore } from "../../../stores/authors";
import { useToast } from "../../../composables/useToast";

const booksStore = useBooksStore();
const authorsStore = useAuthorsStore();
const toast = useToast();

const route = useRoute();
const router = useRouter();

const isEdit = computed(() => !!route.params.id);
const bookId = route.params.id || null;

const loading = ref(true);
const submitting = ref(false);
const tagInput = ref("");

// Form model
const form = reactive({
  title: "",
  authorId: null,
  year: new Date().getFullYear(),
  tags: [],
  coverUrl: "",
  description: "",
});

// Validation errors
const errors = reactive({});

// Lifecycle
onMounted(async () => {
  await authorsStore.fetchList();

  // ✅ تأكد إن فيه bookId فعلاً (يعني إحنا في وضع Edit)
  if (bookId) {
    try {
      await booksStore.fetchById(bookId);
      if (booksStore.currentBook) {
        Object.assign(form, booksStore.currentBook);
      }
    } catch (error) {
      console.error("❌ Failed to load book:", error);
    }
  }

  loading.value = false;
});


// ✅ Tag actions
const addTag = () => {
  if (tagInput.value.length < 2 || tagInput.value.length > 20) {
    toast.error("Tag must be 2–20 characters.");
    return;
  }
  if (form.tags.includes(tagInput.value)) return;
  if (form.tags.length >= 8) {
    toast.error("You can add up to 8 tags only.");
    return;
  }
  form.tags.push(tagInput.value);
  tagInput.value = "";
};

const removeTag = (tag) => {
  form.tags = form.tags.filter((t) => t !== tag);
};

// ✅ Validation
const validate = () => {
  form.year = Number(form.year) || new Date().getFullYear();

  errors.title =
    form.title.length < 3 || form.title.length > 100
      ? "Title must be 3–100 characters."
      : "";

  errors.authorId = !form.authorId ? "Author is required." : "";

  const currentYear = new Date().getFullYear();
  errors.year =
    form.year < 1800 || form.year > currentYear
      ? `Year must be between 1800 and ${currentYear}.`
      : "";

  const urlRegex = /^https?:\/\/.+/;
  errors.coverUrl = !urlRegex.test(form.coverUrl)
    ? "Enter a valid URL (http/https)."
    : "";

  errors.description =
    form.description.length > 2000
      ? "Description must be 2000 characters max."
      : "";

  errors.tags = form.tags.length > 8 ? "Maximum 8 tags allowed." : "";

  return Object.values(errors).every((e) => !e);
};

// ✅ Submit handler
const handleSubmit = async () => {
  if (!validate()) {
    toast.error("Please fix the errors.");
    return;
  }

const duplicate = booksStore.list.find(
  (b) =>
    b.title === form.title &&
    String(b.authorId) === String(form.authorId) &&
    (!isEdit.value || String(b.id) !== String(bookId))
);


  if (duplicate) {
    toast.error("This author already has a book with the same title.");
    return;
  }

  submitting.value = true;
  try {
    if (isEdit.value) {
      await booksStore.update(bookId, form);
      toast.success("Book updated successfully!");
    } else {
      await booksStore.create(form);
      toast.success("Book created successfully!");

      // Reset form after creating a new book
      Object.assign(form, {
        title: "",
        authorId: null,
        year: new Date().getFullYear(),
        tags: [],
        coverUrl: "",
        description: "",
      });
    }

    router.push("/admin/books");
  } catch {
    toast.error("Failed to save book.");
  } finally {
    submitting.value = false;
  }
};
</script>
