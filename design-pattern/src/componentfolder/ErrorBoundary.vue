<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'

const error = ref<Error | null>(null)
const errorInfo = ref<string>('')

// Capture errors from child components
onErrorCaptured((err, instance, info) => {
  error.value = err
  errorInfo.value = info

  // Log error to console for debugging
  console.error('Error caught by boundary:', err)
  console.error('Component:', instance)
  console.error('Error info:', info)

  // Return false to prevent error from propagating further
  return false
})

const resetError = () => {
  error.value = null
  errorInfo.value = ''
}
</script>

<template>
  <div v-if="error" class="min-h-screen flex items-center justify-center bg-red-50 p-8">
    <div class="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
      <div class="flex items-start gap-4">
        <div class="flex-shrink-0">
          <svg class="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <div class="flex-1">
          <h2 class="text-2xl font-bold text-red-600 mb-2">Oops! Something went wrong</h2>
          <p class="text-gray-700 mb-4">
            This page encountered an error, but the rest of the app is still working.
          </p>
          <details class="mb-4">
            <summary class="cursor-pointer text-sm text-gray-600 hover:text-gray-800 font-medium">
              View error details
            </summary>
            <div class="mt-2 p-4 bg-gray-100 rounded text-sm">
              <p class="font-mono text-red-600 mb-2">{{ error.message }}</p>
              <p class="text-gray-600 text-xs">{{ errorInfo }}</p>
              <pre v-if="error.stack" class="mt-2 text-xs overflow-auto">{{ error.stack }}</pre>
            </div>
          </details>
          <div class="flex gap-3">
            <button
              @click="resetError"
              class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
            <a
              href="/"
              class="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors"
            >
              Go Home
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Render children when no error -->
  <slot v-else />
</template>
