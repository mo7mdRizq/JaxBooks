<template>
  <div class="d-flex flex-column min-vh-100">
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top">
      <div class="container">
        <RouterLink class="navbar-brand fw-bold text-primary" to="/">JaxBooks</RouterLink>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <RouterLink class="nav-link" to="/">Home</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/about">About</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/books">Books</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/authors">Authors</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link text-danger fw-semibold" to="/admin">
                Admin
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="flex-fill">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="bg-light text-center py-3 mt-auto border-top">
      <div class="container">
        <small class="text-muted">
          © 2025 JaxBooks Website — Built with Vue 3 & Bootstrap
        </small>
      </div>
    </footer>
  </div>
</template>

<script setup>
// مش محتاج سكريبت حالياً
</script>

<style scoped>
.nav-link.active {
  font-weight: 600;
  color: var(--bs-primary) !important;
}
</style>
