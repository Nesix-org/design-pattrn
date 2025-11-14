<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'

defineProps({
  // state props
  loading: { type: Boolean, default: false },

  // configuration props
  // other examples could be size, color, etc.
  //  size: { type: String, default: 'medium' },
  //  color: { type: String, default: 'blue' },
  outline: { type: Boolean, default: false },

  // template props
  label: { type: String },
})
</script>

<template>
  <Button class="flex items-center btn cursor-pointer" variant="outline">
    <Spinner v-if="loading" />
    <!-- {{ label }} -->
    <slot></slot>
  </Button>
</template>
