import { ref } from 'vue';

const toasts = ref([]);

export function useToast() {
  // إضافة toast جديد
  const show = (message, type = 'info') => {
    const id = Date.now();
    toasts.value.push({ id, message, type });

    // إزالة بعد 3 ثواني
    setTimeout(() => {
      toasts.value = toasts.value.filter(t => t.id !== id);
    }, 3000);
  };

  return {
    toasts,
    show,
    success: (msg) => show(msg, 'success'),
    error: (msg) => show(msg, 'error'),
    info: (msg) => show(msg, 'info'),
  };
}
