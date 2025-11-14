<script setup lang="ts">
import { ref } from 'vue'
import AppButton from '../AppButton/AppButton.vue'

interface FormData {
  name: string
  email: string
  status: string
  generation: string
}

const modelValue = defineModel<FormData>()

const clone = (value: unknown) => {
  if (!value) return null
  return JSON.parse(JSON.stringify(value))
}

const form = ref(
  clone(modelValue.value) || {
    name: '',
    email: '',
    status: '',
    generation: '',
  },
)

function handleSubmit() {
  modelValue.value = clone(form.value)
}
</script>

<template>
  <div class="flex flex-col items-center mt-10 bg-gray-600">
    <form class="w-2/3 space-y-6 bg-gray-400" @submit.prevent="handleSubmit">
      <p>
        <label>Name</label>
        <input type="text" placeholder="name" v-model="modelValue" required aria-label="username" />
      </p>

      <p>
        <label>Email</label>
        <input
          type="text"
          placeholder="email"
          v-model="form.email"
          required
          aria-label="useremail"
        />
      </p>

      <p>
        <label>Status</label>
        <input type="text" placeholder="status" v-model="form.status" required />
      </p>

      <p>
        <label>Generation</label>
        <input type="text" placeholder="generation" v-model="form.generation" required />
      </p>

      <AppButton>{{ modelValue ? 'Edit' : 'Create' }} User</AppButton>
    </form>
  </div>
</template>
