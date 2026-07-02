<template>
  <section id="contact" class="py-20 md:py-24 bg-background">
    <div class="container-x">
      <div class="text-center max-w-3xl mx-auto mb-12">
        <h2 class="text-3xl md:text-4xl font-bold text-foreground">Contact Us</h2>
        <div class="w-16 h-1 bg-brand-orange mx-auto mt-4 mb-4 rounded-full"></div>
        <p class="text-muted-foreground leading-relaxed">
          Reach out and our team will respond within one business day.
        </p>
      </div>

      <div class="grid gap-10 lg:grid-cols-2">
        <!-- Contact Form -->
        <form @submit.prevent="submitForm" class="rounded-xl bg-card border border-border p-6 sm:p-8 space-y-4">
          <div class="grid gap-4 md:grid-cols-2">
            <div>
              <label class="block text-sm font-medium mb-1.5 text-foreground">Full Name</label>
              <input
                v-model="form.name"
                type="text"
                required
                class="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-brand-orange"
                name="name"
              />
            </div>
            <div>
              <label class="block text-sm font-medium mb-1.5 text-foreground">Email</label>
              <input
                v-model="form.email"
                type="email"
                required
                class="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-brand-orange"
                name="email"
              />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1.5 text-foreground">Phone</label>
            <input
              v-model="form.phone"
              type="tel"
              class="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-brand-orange"
              name="phone"
            />
          </div>
          <div>
            <label class="block text-sm font-medium mb-1.5 text-foreground">Message</label>
            <textarea
              v-model="form.message"
              name="message"
              rows="5"
              required
              class="w-full rounded-md border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-brand-orange"
            ></textarea>
          </div>
          <div v-if="status.message"
            class="rounded-md px-4 py-3 text-sm font-medium"
            :class="status.success ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'">
            {{ status.message }}
          </div>
          <button
            type="submit"
            :disabled="loading"
            class="w-full inline-flex items-center justify-center gap-2 rounded-md bg-brand-orange text-brand-orange-foreground px-6 py-3 font-semibold hover:bg-brand-orange/90 transition-colors disabled:opacity-70"
          >
            <svg v-if="loading" class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
            {{ loading ? 'Sending…' : 'Send Message' }}
          </button>
        </form>

        <!-- Contact Info -->
        <div class="space-y-6">
          <h3 class="text-2xl font-bold text-foreground">Our Location</h3>
          <div class="space-y-4">
            <div class="flex items-start gap-4">
              <div class="w-11 h-11 shrink-0 rounded-lg bg-brand-orange/10 text-brand-orange grid place-items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div class="pt-2 text-foreground">Kigali, Rwanda</div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-11 h-11 shrink-0 rounded-lg bg-brand-orange/10 text-brand-orange grid place-items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>
                </svg>
              </div>
              <div class="pt-2 text-foreground">+250 788 862 826</div>
            </div>

            <div class="flex items-start gap-4">
              <div class="w-11 h-11 shrink-0 rounded-lg bg-brand-orange/10 text-brand-orange grid place-items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/>
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                </svg>
              </div>
              <div class="pt-2 text-foreground">info@elitesafety.rw</div>
            </div>
          </div>

          <!-- Map — Kigali, Rwanda -->
          <div class="rounded-xl overflow-hidden border border-border h-56 sm:h-64">
            <iframe
              title="Kigali, Rwanda map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=30.0469%2C-1.9706%2C30.1469%2C-1.9106&layer=mapnik&marker=-1.9441%2C30.0619"
              class="w-full h-full"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'

const form = reactive({ name: '', email: '', phone: '', message: '' })
const loading = ref(false)
const status = reactive({ message: '', success: false })

async function submitForm() {
  loading.value = true
  status.message = ''
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const data = await res.json()
    if (res.ok) {
      status.success = true
      status.message = data.message || 'Thank you! We will get back to you within one business day.'
      form.name = ''
      form.email = ''
      form.phone = ''
      form.message = ''
    } else {
      status.success = false
      status.message = data.error || 'Something went wrong. Please try again.'
    }
  } catch {
    status.success = false
    status.message = 'Network error. Please check your connection and try again.'
  } finally {
    loading.value = false
  }
}
</script>
