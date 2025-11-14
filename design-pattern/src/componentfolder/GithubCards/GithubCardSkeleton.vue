<script setup lang="ts">
import { ref } from 'vue'
import { Skeleton } from '@/components/ui/skeleton'

const loading = ref(true)
</script>

<template>
  <!-- loading state -->
  <div v-if="loading" class="p-4 space-y-4">
    <Skeleton class="w-32 h-32 rounded-full mx-auto" />

    <div class="space-y-3">
      <Skeleton class="h-6 w-3/4 mx-auto" />
      <Skeleton class="h-4 w-full" />
    </div>

    <div class="stats flex justify-around mt-4">
      <Skeleton class="h-6 w-16" />
      <Skeleton class="h-6 w-16" />
      <Skeleton class="h-6 w-16" />
    </div>
  </div>
</template>
