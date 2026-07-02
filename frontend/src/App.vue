<template>
  <div class="min-h-screen flex flex-col" :class="{ dark: isDark }">
    <TheHeader :is-dark="isDark" @toggle-dark="isDark = !isDark" />
    <main class="flex-1">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseSection />
      <ImpactSection />
      <IndustriesSection />
      <VisionSection />
      <DigitalPlatformSection />
      <KnowledgeHubSection />
      <CTABannerSection />
      <ContactSection />
    </main>
    <TheFooter />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import TheHeader from './components/TheHeader.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import WhyChooseSection from './components/WhyChooseSection.vue'
import ImpactSection from './components/ImpactSection.vue'
import IndustriesSection from './components/IndustriesSection.vue'
import VisionSection from './components/VisionSection.vue'
import DigitalPlatformSection from './components/DigitalPlatformSection.vue'
import KnowledgeHubSection from './components/KnowledgeHubSection.vue'
import CTABannerSection from './components/CTABannerSection.vue'
import ContactSection from './components/ContactSection.vue'
import TheFooter from './components/TheFooter.vue'

const isDark = ref(false)
</script>
