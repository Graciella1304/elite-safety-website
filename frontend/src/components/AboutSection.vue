<template>
  <section id="about" class="py-20 md:py-24 bg-muted/40">
    <div class="container-x grid gap-12 lg:grid-cols-2 items-center">
      <!-- Image -->
      <div class="relative order-2 lg:order-1">
        <img
          src="https://images.unsplash.com/photo-1565118531796-763e5082d113?w=800&q=80&auto=format&fit=crop"
          alt="Engineering consultants at work"
          class="rounded-2xl shadow-2xl w-full h-auto"
          loading="lazy"
        />
        <div class="absolute -bottom-6 -right-6 hidden md:block bg-brand-orange text-brand-orange-foreground rounded-xl p-5 shadow-xl max-w-[240px]">
          <div class="text-3xl font-bold">10+</div>
          <div class="text-sm opacity-90">Years of engineering expertise</div>
        </div>
      </div>

      <!-- Text -->
      <div class="order-1 lg:order-2">
        <span class="inline-block px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-semibold tracking-wider uppercase mb-3 border border-brand-orange/30">
          Who We Are
        </span>
        <h2 class="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Engineering Solutions That Drive Industrial Performance
        </h2>
        <div class="w-16 h-1 bg-brand-orange mb-6 rounded-full"></div>
        <p class="text-muted-foreground leading-relaxed mb-4">
          At ELITE SAFETY AND MAINTENANCE CONSULTING LTD, we believe that every organization deserves a workplace where people are safe, equipment performs reliably, and operations run efficiently.
        </p>
        <p class="text-muted-foreground leading-relaxed mb-4">
          Our expertise combines Safety Management, Maintenance Engineering, Reliability Engineering, Asset Management, and Operational Excellence to help organizations reduce downtime, improve productivity, minimize risks, and maximize asset performance.
        </p>
        <p class="text-muted-foreground leading-relaxed">
          Whether supporting a manufacturing plant, healthcare facility, construction project, hospitality business, or public institution, our mission remains the same — to deliver practical engineering solutions that create measurable and sustainable results.
        </p>
      </div>
    </div>
  </section>
</template>
