<template>
  <header class="sticky top-0 z-50 bg-brand-navy text-brand-navy-foreground shadow-lg">
    <div class="container-x flex items-center justify-between gap-4 py-3">
      <!-- Logo -->
      <a href="#home" class="flex items-center gap-3">
        <img src="/logo.png" alt="Elite Safety and Maintenance Consulting" class="h-11 w-auto" />
      </a>

      <!-- Desktop Nav -->
      <nav class="hidden lg:flex items-center gap-7">
        <a v-for="link in navLinks" :key="link.href" :href="link.href"
          class="text-sm font-medium hover:text-brand-orange transition-colors">
          {{ link.label }}
        </a>
      </nav>

      <!-- Actions -->
      <div class="flex items-center gap-2">
        <!-- Language -->
        <div class="relative">
          <button class="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wider hover:bg-white/10 transition-colors"
            aria-label="Change language">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
              <path d="M2 12h20"></path>
            </svg>
            en
          </button>
        </div>

        <!-- Dark mode toggle -->
        <button @click="$emit('toggle-dark')"
          class="rounded-md p-2 hover:bg-white/10 transition-colors" aria-label="Toggle theme">
          <svg v-if="!isDark" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"></path>
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
          </svg>
        </button>

        <!-- Mobile menu toggle -->
        <button @click="mobileOpen = !mobileOpen"
          class="lg:hidden rounded-md p-2 hover:bg-white/10 transition-colors" aria-label="Toggle menu">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path v-if="!mobileOpen" d="M4 5h16M4 12h16M4 19h16"></path>
            <path v-else d="M18 6L6 18M6 6l12 12"></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Nav -->
    <div v-if="mobileOpen" class="lg:hidden bg-brand-navy border-t border-white/10 px-4 pb-4">
      <nav class="flex flex-col gap-3 pt-3">
        <a v-for="link in navLinks" :key="link.href" :href="link.href"
          @click="mobileOpen = false"
          class="text-sm font-medium hover:text-brand-orange transition-colors py-1">
          {{ link.label }}
        </a>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

defineProps({ isDark: Boolean })
defineEmits(['toggle-dark'])

const mobileOpen = ref(false)

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#industries', label: 'Industries' },
  { href: '#contact', label: 'Contact' },
]
</script>
