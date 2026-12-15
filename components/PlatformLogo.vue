<template>
  <img
    :src="variant === 'white' ? '/interntional-logo-white.png' : '/interntional-logo.png'"
    alt="InternTional"
    class="w-auto shrink-0 object-contain select-none"
    draggable="false"
    decoding="async"
  />
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'brand' | 'white';
  }>(),
  { variant: 'brand' },
);
</script>
