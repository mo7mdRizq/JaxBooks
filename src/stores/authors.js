import { defineStore } from "pinia";
import api from "../api/client";

export const useAuthorsStore = defineStore("authors", {
  state: () => ({
    list: [],
    currentAuthor: null,
    loading: false,
    error: null,
  }),

  actions: {
    // ✅ جلب كل المؤلفين
    async fetchList() {
      try {
        this.loading = true;
        const res = await api.get("/authors");
        this.list = res.data;
        this.error = null;
      } catch (err) {
        console.error("❌ Failed to fetch authors:", err);
        this.error = err;
      } finally {
        this.loading = false;
      }
    },

    // ✅ جلب مؤلف واحد
    async fetchById(id) {
      try {
        this.loading = true;
        const res = await api.get(`/authors/${id}`);
        this.currentAuthor = res.data;
        this.error = null;
      } catch (err) {
        console.error("❌ Failed to fetch author:", err);
        this.error = err;
      } finally {
        this.loading = false;
      }
    },

    // ✅ إنشاء مؤلف
    async create(authorData) {
      try {
        const res = await api.post("/authors", authorData);
        this.list.push(res.data);
        return res.data;
      } catch (err) {
        console.error("❌ Failed to create author:", err);
        throw err;
      }
    },

    // ✅ تعديل مؤلف
    async update(id, authorData) {
      try {
        const res = await api.put(`/authors/${id}`, authorData);
        const index = this.list.findIndex((a) => a.id === id);
        if (index !== -1) this.list[index] = res.data;
        return res.data;
      } catch (err) {
        console.error("❌ Failed to update author:", err);
        throw err;
      }
    },

    // ✅ حذف مؤلف
    async remove(id) {
      try {
        await api.delete(`/authors/${id}`);
        this.list = this.list.filter((a) => a.id !== id);
      } catch (err) {
        console.error("❌ Failed to delete author:", err);
        throw err;
      }
    },
  },
});
