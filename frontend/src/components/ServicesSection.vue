<template>
  <section id="services" class="py-20 md:py-24 bg-background">
    <div class="container-x">
      <div class="text-center max-w-3xl mx-auto mb-12">
        <span class="inline-block px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-semibold tracking-wider uppercase mb-3 border border-brand-orange/30">
          What We Do
        </span>
        <h2 class="text-3xl md:text-4xl font-bold text-foreground">
          Comprehensive Engineering &amp; Industrial Consulting Services
        </h2>
        <div class="w-16 h-1 bg-brand-orange mx-auto mt-4 mb-4 rounded-full"></div>
        <p class="text-muted-foreground leading-relaxed">
          We partner with organizations to strengthen their operational performance through specialized consulting services designed to improve safety, maintenance effectiveness, equipment reliability, and overall business performance.
        </p>
      </div>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="service in services"
          :key="service.title"
          class="group rounded-xl border border-border bg-card p-6 sm:p-8 hover:border-brand-orange hover:shadow-xl transition-all"
        >
          <div class="w-14 h-14 rounded-lg bg-brand-orange/10 text-brand-orange grid place-items-center mb-5 group-hover:bg-brand-orange group-hover:text-brand-orange-foreground transition-colors"
            v-html="service.icon">
          </div>
          <h3 class="text-xl font-bold mb-3 text-foreground">{{ service.title }}</h3>
          <p class="text-muted-foreground leading-relaxed">{{ service.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const services = [
  {
    title: 'Safety Management',
    description: 'Building safer workplaces through risk assessments, compliance audits, safety inspections, accident prevention strategies, and safety management systems.',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M14 6a6 6 0 0 1 6 6v3"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><rect x="2" y="15" width="20" height="4" rx="1"/></svg>`,
  },
  {
    title: 'Maintenance Engineering',
    description: 'Developing preventive maintenance programs, planning systems, work order management processes, and maintenance performance improvement strategies.',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/></svg>`,
  },
  {
    title: 'Reliability Engineering',
    description: 'Applying engineering principles to increase equipment availability, reduce failures, improve asset life, and optimize maintenance decision-making.',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 10.27 7 3.34"/><path d="m11 13.73-4 6.93"/><path d="M12 22v-2"/><path d="M12 2v2"/><path d="M14 12h8"/><path d="m17 20.66-1-1.73"/><path d="m17 3.34-1 1.73"/><path d="M2 12h2"/><path d="m20.66 17-1.73-1"/><path d="m20.66 7-1.73 1"/><path d="m3.34 17 1.73-1"/><path d="m3.34 7 1.73 1"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="8"/></svg>`,
  },
  {
    title: 'Technical Training',
    description: 'Delivering practical industrial training that develops competent technicians, supervisors, engineers, and managers.',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>`,
  },
  {
    title: 'Digital Solutions',
    description: 'Developing intelligent software that simplifies maintenance management, safety compliance, asset tracking, KPI monitoring, and reporting.',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>`,
  },
]
</script>
