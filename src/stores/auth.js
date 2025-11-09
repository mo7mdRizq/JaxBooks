import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAuthStore = defineStore('auth', () => {
  // حالة المستخدم (بسيطة، مفيش لوجين حقيقي)
  const isAdmin = ref(true); // غيّرها لـ false لو عايز تختبر الـ guard

  // دوال لتغيير الحالة
  const loginAsAdmin = () => { isAdmin.value = true; };
  const logout = () => { isAdmin.value = false; };

  return {
    isAdmin,
    loginAsAdmin,
    logout
  };
});
