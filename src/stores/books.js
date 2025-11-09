import { defineStore } from "pinia";
import api from "../api/client";

export const useBooksStore = defineStore("books", {
  state: () => ({
    list: [],
    currentBook: null,
    loading: false,
    error: null,
  }),

  actions: {
    // ✅ جلب كل الكتب
    async fetchList() {
      try {
        this.loading = true;
        const res = await api.get("/books");
        this.list = res.data;
        this.error = null;
      } catch (err) {
        console.error("❌ Failed to fetch books:", err);
        this.error = err;
      } finally {
        this.loading = false;
      }
    },

    // ✅ جلب كتاب واحد
    async fetchById(id) {
      try {
        this.loading = true;
        const res = await api.get(`/books/${id}`);
        this.currentBook = res.data;
        this.error = null;
      } catch (err) {
        console.error("❌ Failed to fetch book:", err);
        this.error = err;
      } finally {
        this.loading = false;
      }
    },

    // ✅ إنشاء كتاب جديد
    async create(bookData) {
      try {
        const res = await api.post("/books", bookData);
        this.list.push(res.data);
        return res.data;
      } catch (err) {
        console.error("❌ Failed to create book:", err);
        throw err;
      }
    },

    // ✅ تحديث كتاب
    async update(id, bookData) {
      try {
        const res = await api.put(`/books/${id}`, bookData);
        const index = this.list.findIndex((b) => b.id === id);
        if (index !== -1) this.list[index] = res.data;
        return res.data;
      } catch (err) {
        console.error("❌ Failed to update book:", err);
        throw err;
      }
    },

    // ✅ حذف كتاب
    async remove(id) {
      try {
        await api.delete(`/books/${id}`);
        this.list = this.list.filter((b) => b.id !== id);
      } catch (err) {
        console.error("❌ Failed to delete book:", err);
        throw err;
      }
    },
  },
});
