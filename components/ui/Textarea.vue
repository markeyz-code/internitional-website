<template>
  <div class="space-y-1">
    <label v-if="label" :for="id" class="block text-[11px] font-extrabold uppercase tracking-[0.1em] text-navy-600">
      {{ label }} <span v-if="required" class="text-red-500">*</span>
    </label>
    <div class="relative">
      <textarea
        :id="id"
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
        class="block w-full rounded-xl border border-navy-100 bg-[#FBFCFE] px-4 py-3 text-[14px] text-navy-950 placeholder-navy-300 transition-all focus:border-brand focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/10 disabled:opacity-50 disabled:bg-[#F6F8FB] resize-y"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :rows="rows"
        v-bind="$attrs"
      ></textarea>
    </div>
    <p v-if="error" class="text-xs text-red-500 mt-1">{{ error }}</p>
    <p v-else-if="hint" class="text-xs text-navy-400 mt-1">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';

defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
  id: {
    type: String,
    required: true,
  },
  label: String,
  placeholder: String,
  required: Boolean,
  disabled: Boolean,
  rows: {
    type: Number,
    default: 4
  },
  error: String,
  hint: String,
});

defineEmits(['update:modelValue']);
</script>
