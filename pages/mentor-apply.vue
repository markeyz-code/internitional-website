<template>
  <div class="min-h-screen bg-[#F7FAFC] lg:grid lg:grid-cols-[.86fr_1.14fr] lg:h-screen lg:overflow-hidden">
    <aside class="hidden lg:flex relative overflow-hidden bg-navy-950 p-10 xl:p-12 flex-col justify-between lg:h-screen">
      <img src="https://images.unsplash.com/photo-1579154204601-52ee6c23b202?q=80&w=2000&auto=format&fit=crop" alt="Laboratory mentors" class="absolute inset-0 h-full w-full object-cover opacity-15" />
      <div class="absolute inset-0 navy-mesh"></div>
      <div class="absolute inset-0 brand-grid-light opacity-[0.10]"></div>
      <div class="relative z-10 flex items-center justify-between">
        <NuxtLink to="/" class="flex items-center gap-3">
          <BrandLogo variant="white" class="h-12" />
          <PlatformLogo variant="white" class="h-6" />
        </NuxtLink>
        <span class="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/75">Mentor application</span>
      </div>
      <div class="relative z-10 max-w-md">
        <p class="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/70">Become a mentor</p>
        <h2 class="mt-3 font-display text-4xl xl:text-5xl font-bold leading-[1.03] text-white">Share what you know. Guide what comes next.</h2>
        <p class="mt-4 text-sm leading-relaxed text-white/70">Join InternTional as a verified mentor and help Medical Laboratory Science interns and professionals move from practice to leadership.</p>
        <div class="mt-8 space-y-3.5">
          <div class="flex items-center gap-3 text-sm text-white/80"><span class="flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-white/10"><ShieldCheck class="h-4 w-4" /></span> Manual credential review</div>
          <div class="flex items-center gap-3 text-sm text-white/80"><span class="flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-white/10"><Users class="h-4 w-4" /></span> Matched to students by specialty</div>
          <div class="flex items-center gap-3 text-sm text-white/80"><span class="flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-white/10"><CheckCircle2 class="h-4 w-4" /></span> No subscription payment to mentor</div>
        </div>
      </div>
      <div class="relative z-10 rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
        <p class="text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/70">A practical commitment</p>
        <p class="mt-1.5 text-sm leading-relaxed text-white/80">Share your experience, review a profile and mentor with clarity. We review every application before it goes live.</p>
      </div>
    </aside>

    <main class="relative flex justify-center p-5 sm:p-8 lg:p-10 lg:h-screen lg:overflow-y-auto">
      <div class="absolute inset-0 brand-grid opacity-50 lg:hidden"></div>
      <div class="relative w-full max-w-3xl my-auto py-4">
        <div class="mb-5 flex items-center justify-center lg:hidden">
          <NuxtLink to="/" class="flex items-center gap-2.5">
            <BrandLogo variant="brand" class="h-9" />
            <PlatformLogo class="h-5" />
          </NuxtLink>
        </div>

        <div class="rounded-[2rem] border border-navy-100 bg-white p-6 shadow-soft sm:p-8">
          <div v-if="success" class="py-8 text-center">
            <div class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-500">
              <CheckCircle2 class="h-8 w-8" />
            </div>
            <p class="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand">Mentor application received</p>
            <h2 class="mt-2 font-display text-3xl font-bold text-navy-950">Thank you for stepping forward.</h2>
            <p class="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-navy-500">Our team will review your credentials manually. Once approved, your mentor profile goes live and you can sign in to your Mentor Hub.</p>
            <div class="mt-7 flex flex-wrap justify-center gap-3">
              <NuxtLink to="/login" class="btn-primary">Sign in</NuxtLink>
              <NuxtLink to="/" class="btn-soft">Return home</NuxtLink>
            </div>
          </div>

          <div v-else>
            <p class="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand">Mentor application</p>
            <h2 class="mt-2 font-display text-3xl font-bold text-navy-950">Become an InternTional mentor</h2>
            <p class="mt-1.5 text-sm text-navy-500">Tell us about your practice and the students you want to guide.</p>

            <form class="mt-7 space-y-5" @submit.prevent="submit">
              <div class="grid gap-5 sm:grid-cols-2">
                <UiInput id="mentor-firstName" v-model="form.firstName" label="First name" required placeholder="Adaeze" />
                <UiInput id="mentor-lastName" v-model="form.lastName" label="Last name" required placeholder="Okafor" />
              </div>
              <div class="grid gap-5 sm:grid-cols-2">
                <UiInput id="mentor-email" v-model="form.email" label="Email address" type="email" required placeholder="you@example.com" />
                <UiInput id="mentor-password" v-model="form.password" label="Password" type="password" required minlength="8" placeholder="Minimum 8 characters" />
              </div>
              <div class="grid gap-5 sm:grid-cols-2">
                <UiInput id="mentor-title" v-model="form.professionalTitle" label="Professional title" required placeholder="Senior Medical Laboratory Scientist" />
                <UiInput id="mentor-organization" v-model="form.organization" label="Hospital / institution" placeholder="Lagos University Teaching Hospital" />
              </div>
              <div class="grid gap-5 sm:grid-cols-2">
                <UiSelect id="mentor-area" v-model="form.areaOfInterest" label="Area of expertise" required placeholder="Select your specialty" :options="areaOptions" />
                <UiInput id="mentor-years" v-model="form.yearsExperience" label="Years of experience" type="number" min="0" placeholder="6" />
              </div>
              <div class="grid gap-5 sm:grid-cols-2">
                <UiInput id="mentor-country" v-model="form.country" label="Country" placeholder="Nigeria" />
                <UiInput id="mentor-phone" v-model="form.phoneNumber" label="Phone number" type="tel" placeholder="+234 800 000 0000" />
              </div>
              <UiInput id="mentor-linkedin" v-model="form.linkedin" label="LinkedIn profile (optional)" type="url" placeholder="https://linkedin.com/in/..." />
              <UiTextarea id="mentor-bio" v-model="form.bio" label="Short biography" :rows="4" placeholder="Share your clinical background, areas of strength and how you like to support students." />

              <div class="rounded-2xl border border-navy-100 bg-[#F7FAFC] p-4">
                <p class="text-[11px] font-extrabold uppercase tracking-[0.12em] text-navy-600">Credential verification</p>
                <div class="mt-3 grid gap-4 sm:grid-cols-2">
                  <UiSelect id="mentor-doc-type" v-model="form.verificationDocumentType" label="Document type" required placeholder="Select a document" :options="documentTypes" />
                  <UiFileInput v-model="form.file" label="Upload document" required accept="image/*,.pdf" placeholder="Upload licence, degree or employment letter" hint="PDF, JPG or PNG (max 5MB)" :icon="UploadCloud" :successIcon="CheckCircle2" />
                </div>
                <p class="mt-2 text-xs leading-relaxed text-navy-400">Your document is reviewed manually and is not shown publicly.</p>
              </div>

              <div v-if="error" class="rounded-xl border border-red-100 bg-red-50 p-3.5 text-sm text-red-700">{{ error }}</div>

              <div class="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p class="text-xs text-navy-400">Already have an account? <NuxtLink to="/login" class="font-bold text-brand">Sign in</NuxtLink></p>
                <UiButton type="submit" :loading="loading" class="w-full sm:w-auto !px-8 !py-3.5">Submit mentor application</UiButton>
              </div>
            </form>

            <p class="mt-6 text-center text-xs text-navy-400">Applying as a mentee instead? <NuxtLink to="/register" class="font-bold text-brand">Student application</NuxtLink></p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { CheckCircle2, ShieldCheck, UploadCloud, Users } from 'lucide-vue-next';
import { useSeoMeta } from '#imports';
import { useRegister } from '@/composables/modules/auth/useRegister';
import { mentorsApi } from '@/api_factory/modules/mentors';
import UiInput from '@/components/ui/Input.vue';
import UiSelect from '@/components/ui/Select.vue';
import UiTextarea from '@/components/ui/Textarea.vue';
import UiFileInput from '@/components/ui/FileInput.vue';
import UiButton from '@/components/ui/Button.vue';

definePageMeta({ layout: 'empty' });

useSeoMeta({
  title: 'Become a Mentor - InternTional',
  description: 'Apply to become a verified InternTional mentor and guide Medical Laboratory Science interns and professionals.',
});

const { loading, error, registerMentor } = useRegister();
const success = ref(false);
const categoryNames = ref<string[]>([]);

const fallbackAreas = ['Clinical Chemistry', 'Hematology', 'Medical Microbiology', 'Histopathology', 'Medical Virology', 'Laboratory Management', 'Research & Academia'];
const areaOptions = computed(() => (categoryNames.value.length ? categoryNames.value : fallbackAreas).map((name) => ({ label: name, value: name })));

const documentTypes = [
  { label: 'Professional licence / registration', value: 'PROFESSIONAL_LICENSE' },
  { label: 'Degree or attestation certificate', value: 'DEGREE_CERTIFICATE' },
  { label: 'Employment / appointment letter', value: 'EMPLOYMENT_LETTER' },
  { label: 'Hospital / laboratory ID', value: 'HOSPITAL_ID' },
  { label: 'Current student ID', value: 'STUDENT_ID' },
  { label: 'Other professional document', value: 'OTHER_PROFESSIONAL' },
];

const form = reactive({
  firstName: '', lastName: '', email: '', password: '',
  areaOfInterest: '', professionalTitle: '', organization: '', yearsExperience: '',
  linkedin: '', bio: '', country: '', phoneNumber: '',
  verificationDocumentType: '', file: null as File | null,
});

onMounted(async () => {
  try {
    const res = await mentorsApi.getCategories();
    const data = res?.data ?? res;
    if (Array.isArray(data)) categoryNames.value = data.map((c: any) => String(c.name || '')).filter(Boolean);
  } catch {
    // fallback list above
  }
});

const submit = async () => {
  error.value = null;
  if (!form.areaOfInterest) {
    error.value = 'Please select your area of expertise.';
    return;
  }
  if (!form.file) {
    error.value = 'Please upload a credential document.';
    return;
  }
  const result = await registerMentor({
    ...form,
    yearsExperience: form.yearsExperience,
    file: form.file,
    application: 'interntional',
  });
  if (result) success.value = true;
};
</script>
