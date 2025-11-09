<template>
  <div class="container py-4">
    <h2 class="mb-4">
      {{ isEdit ? "✏️ Edit Author" : "➕ Add New Author" }}
    </h2>

    <!-- Loading -->
    <div v-if="authorsStore.loading" class="text-center py-5">
      <div class="spinner-border text-primary"></div>
    </div>

    <!-- Error -->
    <div v-else-if="authorsStore.error" class="alert alert-danger text-center">
      ❌ Failed to load author data.
    </div>

    <!-- Form -->
    <form v-else @submit.prevent="handleSubmit" class="card p-4 shadow-sm">
      <div class="mb-3">
        <label class="form-label">Author Name</label>
        <input
          v-model.trim="form.name"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': errors.name }"
          placeholder="Enter author name"
          required
        />
        <div class="invalid-feedback">{{ errors.name }}</div>
      </div>

      <div class="mb-3">
        <label class="form-label">Bio</label>
        <textarea
          v-model.trim="form.bio"
          class="form-control"
          :class="{ 'is-invalid': errors.bio }"
          rows="4"
          placeholder="Short biography (max 800 chars)"
        ></textarea>
        <div class="invalid-feedback">{{ errors.bio }}</div>
      </div>

      <div class="mb-3">
        <label class="form-label">Avatar URL</label>
        <input
          v-model.trim="form.avatarUrl"
          type="url"
          class="form-control"
          :class="{ 'is-invalid': errors.avatarUrl }"
          placeholder="https://example.com/avatar.jpg"
        />
        <div class="invalid-feedback">{{ errors.avatarUrl }}</div>
      </div>

      <div class="d-flex justify-content-between mt-4">
        <RouterLink to="/admin/authors" class="btn btn-outline-secondary">
          ← Back
        </RouterLink>
        <button
          type="submit"
          class="btn btn-success"
          :disabled="!isValidForm || authorsStore.loading"
        >
          {{ isEdit ? "💾 Save Changes" : "✅ Create Author" }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthorsStore } from "../../../stores/authors";
import { useToast } from "../../../composables/useToast";

const authorsStore = useAuthorsStore();
const toast = useToast();
const route = useRoute();
const router = useRouter();

const isEdit = computed(() => !!route.params.id);
const form = ref({
  name: "",
  bio: "",
  avatarUrl: "",
});
const errors = ref({});

// ✅ Validation logic
const validate = () => {
  errors.value = {};

  if (!form.value.name || form.value.name.length < 2 || form.value.name.length > 60)
    errors.value.name = "Name must be between 2 and 60 characters.";

  if (form.value.bio && form.value.bio.length > 800)
    errors.value.bio = "Bio cannot exceed 800 characters.";

  if (form.value.avatarUrl && !/^https?:\/\/.+\..+/.test(form.value.avatarUrl))
    errors.value.avatarUrl = "Must be a valid URL.";

  return Object.keys(errors.value).length === 0;
};

const isValidForm = computed(validate);

// ✅ Fetch data if edit mode
onMounted(async () => {
  if (isEdit.value) {
    await authorsStore.fetchById(route.params.id);
    if (authorsStore.currentAuthor) {
      form.value = { ...authorsStore.currentAuthor };
    }
  }
});

// ✅ Handle submit
const handleSubmit = async () => {
  if (!validate()) return;

  try {
    if (isEdit.value) {
      await authorsStore.update(route.params.id, form.value);
      toast.success("Author updated successfully!");
    } else {
      await authorsStore.create(form.value);
      toast.success("Author created successfully!");
    }
    router.push("/admin/authors");
  } catch (err) {
    toast.error("Something went wrong while saving author.");
  }
};
</script>

<style scoped>
.form-label {
  font-weight: 600;
}
</style>
