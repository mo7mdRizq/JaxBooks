<template>
  <div class="container py-4">
    <h2 class="mb-4">
      {{ isEdit ? "✏️ Edit Author" : "➕ Add New Author" }}
    </h2>

    <!-- Loading -->
    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary"></div>
    </div>

    <!-- FORM -->
    <form v-else @submit.prevent="handleSubmit" novalidate>
      <!-- Name -->
      <div class="mb-3">
        <label class="form-label">Name</label>
        <input
          v-model="form.name"
          class="form-control"
          :class="{ 'is-invalid': errors.name }"
        />
        <div class="invalid-feedback">{{ errors.name }}</div>
      </div>

      <!-- Birth Year -->
      <div class="mb-3">
        <label class="form-label">Birth Year</label>
        <input
          type="number"
          v-model.number="form.birthYear"
          class="form-control"
          :class="{ 'is-invalid': errors.birthYear }"
        />
        <div class="invalid-feedback">{{ errors.birthYear }}</div>
      </div>

      <!-- Nationality -->
      <div class="mb-3">
        <label class="form-label">Nationality</label>
        <input
          v-model="form.nationality"
          class="form-control"
          :class="{ 'is-invalid': errors.nationality }"
        />
        <div class="invalid-feedback">{{ errors.nationality }}</div>
      </div>

      <!-- Bio -->
      <div class="mb-3">
        <label class="form-label">Biography</label>
        <textarea
          v-model="form.bio"
          class="form-control"
          rows="4"
          :class="{ 'is-invalid': errors.bio }"
        ></textarea>
        <div class="invalid-feedback">{{ errors.bio }}</div>
      </div>

      <!-- Avatar -->
      <div class="mb-3">
        <label class="form-label">Avatar URL (optional)</label>
        <input
          v-model="form.avatarUrl"
          class="form-control"
          placeholder="https://example.com/photo.jpg"
          :class="{ 'is-invalid': errors.avatarUrl }"
        />
        <div class="invalid-feedback">{{ errors.avatarUrl }}</div>
      </div>

      <!-- Actions -->
      <button class="btn btn-primary" :disabled="submitting">
        {{ isEdit ? "Save Changes" : "Create Author" }}
      </button>

      <RouterLink to="/admin/authors" class="btn btn-secondary ms-2">
        Cancel
      </RouterLink>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthorsStore } from "../../../stores/authors";
import { useToast } from "../../../composables/useToast";

const authorsStore = useAuthorsStore();
const toast = useToast();

const route = useRoute();
const router = useRouter();

const isEdit = computed(() => !!route.params.id);
const authorId = Number(route.params.id);

const loading = ref(true);
const submitting = ref(false);

const form = reactive({
  name: "",
  birthYear: "",
  nationality: "",
  bio: "",
  avatarUrl: "",
});

const errors = reactive({});

onMounted(async () => {
  if (isEdit.value) {
    await authorsStore.fetchById(authorId);
    if (authorsStore.currentAuthor) {
      Object.assign(form, authorsStore.currentAuthor);
    }
  }
  loading.value = false;
});

// ✅ Validation
const validate = () => {
  const currentYear = new Date().getFullYear();
  errors.name =
    form.name.length < 3 ? "Name must be at least 3 characters." : "";

  errors.birthYear =
    !form.birthYear || form.birthYear < 1800 || form.birthYear > currentYear
      ? `Birth year must be between 1800 and ${currentYear}.`
      : "";

  errors.nationality =
    form.nationality.length < 2
      ? "Nationality must be at least 2 characters."
      : "";

  errors.bio =
    form.bio.length > 2000 ? "Bio must be under 2000 characters." : "";

  const urlRegex = /^https?:\/\/.+/;
  errors.avatarUrl =
    form.avatarUrl && !urlRegex.test(form.avatarUrl)
      ? "Invalid avatar URL."
      : "";

  return Object.values(errors).every((e) => !e);
};

// ✅ Submit handler
const handleSubmit = async () => {
  if (!validate()) {
    toast.error("Please fix validation errors.");
    return;
  }

  submitting.value = true;
  try {
    if (isEdit.value) {
      await authorsStore.update(authorId, form);
      toast.success("Author updated successfully!");
    } else {
      await authorsStore.create(form);
      toast.success("Author created successfully!");
      Object.assign(form, {
        name: "",
        birthYear: "",
        nationality: "",
        bio: "",
        avatarUrl: "",
      });
    }
    router.push("/admin/authors");
  } catch {
    toast.error("Failed to save author.");
  } finally {
    submitting.value = false;
  }
};
</script>
