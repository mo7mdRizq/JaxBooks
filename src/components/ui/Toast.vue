<template>
  <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 2000">
    <div
      v-for="t in toasts"
      :key="t.id"
      class="toast align-items-center text-white border-0 show mb-2"
      :class="toastClass(t.type)"
    >
      <div class="d-flex">
        <div class="toast-body">
          {{ t.message }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useToast } from '../../composables/useToast';
const { toasts } = useToast();

const toastClass = (type) => {
  switch (type) {
    case 'success': return 'bg-success';
    case 'error': return 'bg-danger';
    case 'info': return 'bg-primary';
    default: return 'bg-secondary';
  }
};
</script>

<style scoped>
.toast {
  opacity: 0.95;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
</style>
