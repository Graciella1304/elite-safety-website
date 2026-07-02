<template>
  <section class="py-20 md:py-24 bg-brand-navy text-brand-navy-foreground">
    <div class="container-x">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <span class="inline-block px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-semibold tracking-wider uppercase mb-3 border border-brand-orange/40">
          Our Impact
        </span>
        <h2 class="text-3xl md:text-4xl font-bold">Helping Organizations Achieve</h2>
        <div class="w-16 h-1 bg-brand-orange mx-auto mt-4 rounded-full"></div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="item in impacts"
          :key="item.label"
          class="flex items-center gap-4 rounded-xl bg-white/5 border border-white/10 p-5 hover:bg-white/10 transition-colors"
        >
          <div class="w-12 h-12 rounded-lg bg-brand-orange/20 text-brand-orange grid place-items-center shrink-0"
            v-html="item.icon">
          </div>
          <span class="font-semibold">{{ item.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const trendDown = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/></svg>`
const trendUp = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></svg>`
const shield = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`

const impacts = [
  { label: 'Reduced Equipment Downtime', icon: trendDown },
  { label: 'Increased Productivity', icon: trendUp },
  { label: 'Improved Workplace Safety', icon: shield },
  { label: 'Better Equipment Reliability', icon: trendUp },
  { label: 'Lower Maintenance Costs', icon: trendDown },
  { label: 'Higher Operational Performance', icon: trendUp },
]
</script>
