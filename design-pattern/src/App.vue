<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from './componentfolder/NavBar.vue'
import ErrorBoundary from './componentfolder/ErrorBoundary.vue'
</script>

<template>
  <div>
    <NavBar />
    <ErrorBoundary>
      <RouterView />
    </ErrorBoundary>
  </div>
</template>

<style scoped></style>
