<template>
  <section id="home" class="relative min-h-[600px] md:min-h-[88vh] overflow-hidden">
    <!-- Slides -->
    <div
      v-for="(slide, i) in slides"
      :key="i"
      class="absolute inset-0 transition-opacity duration-1000"
      :style="{ opacity: currentSlide === i ? 1 : 0 }"
    >
      <img :src="slide.image" alt="" class="h-full w-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/70 to-brand-navy/30"></div>
    </div>

    <!-- Content -->
    <div class="relative container-x min-h-[600px] md:min-h-[88vh] flex items-center py-20 md:py-24">
      <div class="max-w-2xl text-white">
        <span class="inline-block px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-[10px] sm:text-xs font-semibold tracking-wider uppercase mb-4 sm:mb-5 border border-brand-orange/40">
          Elite Safety &amp; Maintenance Consulting
        </span>
        <h1 class="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight animate-in">
          Engineering Excellence for Safer, Smarter &amp; More Reliable Industries
        </h1>
        <p class="mt-5 text-base sm:text-lg md:text-xl text-white/85 leading-relaxed animate-in">
          We help organizations improve safety, optimize maintenance, enhance equipment reliability, and achieve operational excellence through expert consulting, technical training, engineering solutions, and innovative digital technologies.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#services"
            class="inline-flex items-center rounded-md bg-brand-orange px-6 py-3 text-brand-orange-foreground font-semibold hover:bg-brand-orange/90 transition-colors shadow-lg">
            Request Consultation
          </a>
          <a href="#contact"
            class="inline-flex items-center rounded-md bg-white/10 backdrop-blur border border-white/30 px-6 py-3 text-white font-semibold hover:bg-white/20 transition-colors">
            Explore Our Services
          </a>
        </div>

        <!-- Slide indicators -->
        <div class="mt-10 flex gap-2">
          <button
            v-for="(_, i) in slides"
            :key="i"
            @click="currentSlide = i"
            :aria-label="`Slide ${i + 1}`"
            class="h-1.5 rounded-full transition-all"
            :class="currentSlide === i ? 'w-10 bg-brand-orange' : 'w-5 bg-white/40'"
          ></button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const slides = [
  { image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80&auto=format&fit=crop' },
  { image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1600&q=80&auto=format&fit=crop' },
  { image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80&auto=format&fit=crop' },
]

const currentSlide = ref(0)
let timer = null

onMounted(() => {
  timer = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % slides.length
  }, 5000)
})

onUnmounted(() => clearInterval(timer))
</script>
