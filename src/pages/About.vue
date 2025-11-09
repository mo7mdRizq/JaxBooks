<template>
  <div class="about-modern">
    <!-- 🌌 Background Overlay -->
    <!-- <div class="background-animation"></div> -->

    <!-- 🏆 Hero Section -->
    <section class="hero text-center text-light py-5">
      <h1 class="display-4 fw-bold mb-3 fade-up">
        Discover the <span class="gradient-text">JaxBooks</span> Vision
      </h1>
      <p class="lead text-light-50 mx-auto fade-up" style="max-width: 750px;">
        We blend technology and creativity to redefine how books and authors connect.
        Crafted with Vue 3, Pinia, and love 💜
      </p>
    </section>

    <!-- 💫 Mission Section -->
    <section class="mission text-center text-light py-5 fade-in">
      <div class="container">
        <h2 class="fw-semibold mb-4">🚀 Our Mission</h2>
        <p class="text-light-50 mx-auto" style="max-width: 800px;">
          To empower readers, developers, and creators through an elegant and powerful
          digital library experience. We believe books are not just pages — they’re universes.
        </p>
      </div>
    </section>

    <!-- 👨‍💻 Team Section -->
    <section class="team py-5">
      <div class="container text-center">
        <h2 class="fw-semibold text-light mb-5 fade-up">✨ Meet Our Team</h2>

        <div class="row g-4 justify-content-center">
          <div
            class="col-12 col-sm-6 col-md-4 fade-up"
            v-for="member in team"
            :key="member.name"
          >
            <div class="team-card glass-card p-4 text-center position-relative">
              <div class="glow"></div>
              <img
                :src="member.image"
                :alt="member.name"
                class="rounded-circle mb-3 shadow-sm border border-3 border-light"
                width="110"
                height="110"
              />
              <h5 class="fw-bold text-white mb-1">{{ member.name }}</h5>
              <p class="text-light-50 small mb-3">{{ member.role }}</p>
              <div class="d-flex justify-content-center">
                <a
                  v-for="icon in member.social"
                  :key="icon.type"
                  :href="icon.link"
                  target="_blank"
                  class="btn btn-sm me-2"
                  :class="icon.btnClass"
                >
                  <i :class="icon.icon"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ⚙️ Tech Stack Section -->
    <!-- <section class="tech py-5 fade-in">
      <div class="container text-center">
        <h2 class="fw-semibold text-light mb-4">🛠️ Built With</h2>
        <div class="d-flex flex-wrap justify-content-center gap-4">
          <div class="tech-item" v-for="t in tech" :key="t.name">
            <i :class="t.icon"></i>
            <span>{{ t.name }}</span>
          </div>
        </div>
      </div>
    </section> -->



    <!-- TECHNOLOGIES -->
<section class="mb-5 text-center fade-in">
  <h3 class="fw-semibold text-light mb-4">🛠️ Built With</h3>
  <div class="row justify-content-center g-3 mx-5">
    <div
      v-for="tech in technologies"
      :key="tech.name"
      class="col-6 col-md-3"
    >
      <div class="tech-card p-4 rounded-4 shadow-sm h-100 glass-card">
        <img
          :src="tech.icon"
          :alt="tech.name"
          class="mb-3"
          width="60"
          height="60"
        />
        <h6 class="fw-bold text-white">{{ tech.name }}</h6>
      </div>
    </div>
  </div>
</section>

  </div>
</template>

<script setup>
const team = [
  {
    name: "Mohamed Ibrahim",
    role: "Frontend Developer/UI/UX Designer",
    image: new URL("../assets/images/about/leader.jpg", import.meta.url).href,
    social: [
      { type: "github", icon: "bi bi-github", link: "#", btnClass: "btn-outline-light" },
      { type: "linkedin", icon: "bi bi-linkedin", link: "#", btnClass: "btn-outline-info" },
      { type: "email", icon: "bi bi-envelope", link: "#", btnClass: "btn-outline-danger" },
    ],
  },
  {
    name: "Mona Emad",
    role: "Frontend Developer/UI/UX Designer",
    image: new URL("../assets/images/about/mo.jpg", import.meta.url).href,
    social: [
      { type: "github", icon: "bi bi-github", link: "#", btnClass: "btn-outline-light" },
      { type: "linkedin", icon: "bi bi-linkedin", link: "#", btnClass: "btn-outline-info" },
      { type: "email", icon: "bi bi-envelope", link: "#", btnClass: "btn-outline-danger" },
    ],
  },
  {
    name: "Reham Taha",
    role: "Frontend Developer/UI/UX Designer",
    image: new URL("../assets/images/about/es.jpg", import.meta.url).href,
    social: [
      { type: "github", icon: "bi bi-github", link: "#", btnClass: "btn-outline-light" },
      { type: "linkedin", icon: "bi bi-linkedin", link: "#", btnClass: "btn-outline-info" },
      { type: "email", icon: "bi bi-envelope", link: "#", btnClass: "btn-outline-danger" },
    ],
  },
];


// const tech = [
//   { name: "Vue 3", icon: "bi bi-lightning-charge-fill" },
//   { name: "Pinia", icon: "bi bi-diagram-3-fill" },
//   { name: "Bootstrap 5", icon: "bi bi-bootstrap-fill" },
//   { name: "Vite", icon: "bi bi-fire" },
// ];


const technologies = [
  {
    name: "Vue 3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  },
  {
    name: "Pinia",
    icon: "https://pinia.vuejs.org/logo.svg",
  },
  {
    name: "Bootstrap 5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  },
  {
    name: "Vite",
    icon: "https://vitejs.dev/logo.svg",
  },
];




</script>

<style scoped>
.about-modern {
  position: relative;
  min-height: 100vh;
  background: radial-gradient(ellipse at top, #0d1117 0%, #000 100%);
  overflow: hidden;
}

/* 🌌 Moving background particles */
.background-animation::before {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.05) 0,
    rgba(255, 255, 255, 0.05) 1px,
    transparent 1px,
    transparent 20px
  );
  animation: move-bg 20s linear infinite;
  z-index: 0;
}
@keyframes move-bg {
  from {
    background-position: 0 0;
  }
  to {
    background-position: 1000px 1000px;
  }
}

.hero, .mission, .team, .tech {
  position: relative;
  z-index: 2;
}

.gradient-text {
  background: linear-gradient(90deg, #00d4ff, #8a2be2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* 💎 Team Cards */
.glass-card {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.4s ease;
  color: white;
  overflow: hidden;
  position: relative;
}
.glass-card:hover {
  transform: translateY(-6px) scale(1.02);
  background: rgba(255, 255, 255, 0.15);
}
.glow {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.05), transparent 60%);
  animation: rotate 10s linear infinite;
}
@keyframes rotate {
  to {
    transform: rotate(360deg);
  }
}

/* ⚙️ Tech icons */
.tech-item {
  color: white;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.08);
  padding: 0.6rem 1.2rem;
  border-radius: 1rem;
  transition: all 0.3s ease;
}
.tech-item:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-4px);
}



.tech-card {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}
.tech-card:hover {
  transform: translateY(-6px) scale(1.03);
  background: rgba(255, 255, 255, 0.15);
  box-shadow: 0 0 25px rgba(255, 255, 255, 0.1);
}


/* 🌀 Animations */
.fade-up {
  animation: fadeUp 1.3s ease forwards;
}
.fade-in {
  animation: fadeIn 1.3s ease forwards;
}
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
