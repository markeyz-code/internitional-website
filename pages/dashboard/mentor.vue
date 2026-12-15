<template>
  <div class="space-y-6 pb-10">
    <section class="relative overflow-hidden rounded-2xl bg-brand text-white shadow-card">
      <div class="absolute inset-0 brand-grid-light opacity-20"></div>
      <div class="relative z-10 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8">
        <div>
          <p class="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/70">Mentor Hub</p>
          <h1 class="mt-2 font-display text-2xl font-bold sm:text-3xl">Your experience, in service of the next generation.</h1>
          <p class="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">This is your mentor profile. Interns, professionals and coordinators use it to match you with the right conversations.</p>
        </div>
        <div class="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-2xl font-bold">
          {{ initials }}
        </div>
      </div>
    </section>

    <div v-if="loading" class="rounded-2xl border border-navy-100 bg-white p-10 text-center text-sm text-navy-400">Loading your mentor profile…</div>

    <div v-else-if="!profile" class="rounded-2xl border border-navy-100 bg-white p-8 text-center">
      <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand"><UserCheck class="h-7 w-7" /></div>
      <h2 class="font-display text-xl font-bold text-navy-950">No mentor profile found</h2>
      <p class="mx-auto mt-2 max-w-md text-sm text-navy-500">If you applied to become a mentor, contact support so we can reconnect your application.</p>
      <NuxtLink to="/mentor-apply" class="btn-primary mt-5">Apply to mentor</NuxtLink>
    </div>

    <template v-else>
      <div class="flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between" :class="profile.status === 'approved' ? 'border-teal-200 bg-teal-50' : profile.status === 'rejected' ? 'border-red-100 bg-red-50' : 'border-amber-200 bg-amber-50'">
        <div class="flex items-start gap-3">
          <component :is="profile.status === 'approved' ? CheckCircle2 : Clock" class="mt-0.5 h-5 w-5 shrink-0" :class="profile.status === 'approved' ? 'text-teal-600' : profile.status === 'rejected' ? 'text-red-500' : 'text-amber-600'" />
          <div>
            <p class="text-sm font-bold text-navy-950">{{ profile.status === 'approved' ? 'Your mentor profile is live' : profile.status === 'rejected' ? 'Application needs attention' : 'Application under review' }}</p>
            <p class="mt-0.5 text-xs text-navy-600">{{ profile.status === 'approved' ? 'You are visible to mentees and can be matched to mentorship requests.' : profile.status === 'rejected' ? 'Please contact support if you would like to resubmit your credentials.' : 'Our team is reviewing your credentials. You will receive an email when a decision is made.' }}</p>
          </div>
        </div>
        <NuxtLink to="/mentorship" class="btn-soft shrink-0">View mentorship page</NuxtLink>
      </div>

      <div class="grid gap-6 lg:grid-cols-3">
        <section class="rounded-2xl border border-navy-100 bg-white p-6 lg:col-span-2">
          <p class="section-label">Profile</p>
          <h2 class="mt-2 font-display text-2xl font-bold text-navy-950">{{ profile.name }}</h2>
          <p class="mt-1 text-sm text-navy-500">{{ profile.title || 'Mentor' }}<span v-if="profile.organization"> · {{ profile.organization }}</span></p>
          <div class="mt-5 flex flex-wrap gap-2">
            <span class="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand">{{ profile.areaOfInterest }}</span>
            <span v-if="profile.yearsExperience" class="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-600">{{ profile.yearsExperience }} years experience</span>
          </div>
          <p class="mt-5 whitespace-pre-line text-sm leading-relaxed text-navy-600">{{ profile.bio || 'No biography has been added yet.' }}</p>
        </section>

        <aside class="rounded-2xl border border-navy-100 bg-white p-6">
          <p class="section-label">Mentor details</p>
          <ul class="mt-4 space-y-3 text-sm text-navy-600">
            <li class="flex items-start gap-2.5"><Mail class="mt-0.5 h-4 w-4 text-brand" /><span class="break-all">{{ profile.email }}</span></li>
            <li v-if="profile.phoneNumber" class="flex items-start gap-2.5"><Building2 class="mt-0.5 h-4 w-4 text-brand" /><span>{{ profile.phoneNumber }}</span></li>
            <li v-if="profile.linkedin" class="flex items-start gap-2.5"><ExternalLink class="mt-0.5 h-4 w-4 text-brand" /><a :href="profile.linkedin" target="_blank" rel="noopener" class="font-semibold text-brand hover:underline">LinkedIn profile</a></li>
          </ul>
          <p class="mt-5 text-xs leading-relaxed text-navy-400">Need to update your profile or credentials? Contact <a href="mailto:support@medlabconvo.com" class="font-semibold text-brand">support@medlabconvo.com</a>.</p>
        </aside>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { CheckCircle2, Clock, ExternalLink, Mail, Building2, UserCheck } from 'lucide-vue-next';
import { mentorsApi } from '@/api_factory/modules/mentors';

definePageMeta({ layout: 'dashboard' });

const loading = ref(true);
const profile = ref<any>(null);

const initials = computed(() => String(profile.value?.name || 'M').split(' ').map((p: string) => p[0]).slice(0, 2).join('').toUpperCase());

onMounted(async () => {
  try {
    const res = await mentorsApi.getMyProfile();
    profile.value = res?.data ?? res ?? null;
  } catch (e) {
    console.error('Failed to load mentor profile', e);
  } finally {
    loading.value = false;
  }
});
</script>
