<template>
  <footer class="bg-brand-navy text-brand-navy-foreground">
    <div class="container-x py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
      <!-- Brand -->
      <div>
        <img src="/logo.png" alt="Elite Safety" class="h-14 w-auto mb-4" />
        <p class="text-sm text-white/70 leading-relaxed">
          Engineering excellence for safer, smarter and more reliable industries across Africa.
        </p>
        <div class="mt-5 flex gap-3">
          <a v-for="social in socials" :key="social.label"
            href="#"
            class="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange grid place-items-center transition-colors"
            :aria-label="social.label"
            v-html="social.icon">
          </a>
        </div>
      </div>

      <!-- Services -->
      <div>
        <h4 class="text-base font-semibold mb-4 text-brand-orange">Services</h4>
        <ul class="space-y-2 text-sm text-white/70">
          <li>Safety Management</li>
          <li>Maintenance Engineering</li>
          <li>Reliability Engineering</li>
          <li>Technical Training</li>
          <li>Digital Solutions</li>
        </ul>
      </div>

      <!-- Company -->
      <div>
        <h4 class="text-base font-semibold mb-4 text-brand-orange">Company</h4>
        <ul class="space-y-2 text-sm text-white/70">
          <li><a href="#about" class="hover:text-brand-orange">About</a></li>
          <li><a href="#industries" class="hover:text-brand-orange">Industries</a></li>
          <li><a href="#contact" class="hover:text-brand-orange">Contact</a></li>
        </ul>
      </div>

      <!-- Contact -->
      <div>
        <h4 class="text-base font-semibold mb-4 text-brand-orange">Contact</h4>
        <ul class="space-y-3 text-sm text-white/70">
          <li class="flex items-start gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="mt-0.5 shrink-0" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            KK 15 Ave, Kigali, Rwanda
          </li>
          <li class="flex items-start gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="mt-0.5 shrink-0" aria-hidden="true">
              <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>
            </svg>
            +250 788 862 826
          </li>
          <li class="flex items-start gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
              class="mt-0.5 shrink-0" aria-hidden="true">
              <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/>
              <rect x="2" y="4" width="20" height="16" rx="2"/>
            </svg>
            info@elitesafety.rw
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="container-x py-5 text-center text-xs text-white/60">
        © {{ new Date().getFullYear() }} Elite Safety and Maintenance Consulting Ltd. All rights reserved.
      </div>
    </div>
  </footer>
</template>

<script setup>
const socials = [
  {
    label: 'Facebook',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
  },
  {
    label: 'Twitter',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>`,
  },
  {
    label: 'LinkedIn',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
  },
  {
    label: 'Instagram',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
  },
]
</script>
