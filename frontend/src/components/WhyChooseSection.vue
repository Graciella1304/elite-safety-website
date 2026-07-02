<template>
  <section class="py-20 md:py-24 bg-muted/40">
    <div class="container-x">
      <div class="text-center max-w-3xl mx-auto mb-12">
        <span class="inline-block px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-semibold tracking-wider uppercase mb-3 border border-brand-orange/30">
          Why Choose Elite?
        </span>
        <h2 class="text-3xl md:text-4xl font-bold text-foreground">
          Because Excellence Is Built on Experience
        </h2>
        <div class="w-16 h-1 bg-brand-orange mx-auto mt-4 mb-4 rounded-full"></div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
        <div
          v-for="item in items"
          :key="item"
          class="flex items-start gap-3 rounded-lg bg-card border border-border p-5"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="h-6 w-6 text-brand-orange shrink-0 mt-0.5" aria-hidden="true">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="m9 12 2 2 4-4"></path>
          </svg>
          <span class="font-medium text-foreground">{{ item }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const items = [
  'Practical Engineering Experience',
  'Client-Centered Solutions',
  'International Best Practices',
  'Sustainable Results',
  'Continuous Improvement',
  'Professional Integrity',
  'Long-Term Partnerships',
]
</script>
