<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import * as z from 'zod'

import AppButton from '../AppButton/AppButton.vue'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'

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

// Define validation schema for all 4 fields
const formSchema = toTypedSchema(
  z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').max(50),
    email: z.string().email('Please enter a valid email'),
    status: z.string().min(2, 'Status is required'),
    generation: z.string().min(2, 'Generation is required'),
  }),
)

// Initialize form with vee-validate
const { handleSubmit } = useForm({
  validationSchema: formSchema,
  initialValues: clone(modelValue.value) || {
    name: '',
    email: '',
    status: '',
    generation: '',
  },
})

// Submit handler
const onSubmit = handleSubmit((formValues) => {
  // Update the parent component's model value
  modelValue.value = clone(formValues)
})
</script>

<template>
  <div class="flex flex-col items-center mt-10 bg-gray-600 p-8">
    <form class="w-2/3 space-y-6 bg-gray-100 p-6 rounded-lg" @submit.prevent="onSubmit">
      <!-- Name Field -->
      <FormField v-slot="{ componentField }" name="name">
        <FormItem>
          <FormLabel>Name</FormLabel>
          <FormControl>
            <Input type="text" placeholder="Enter your name" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <!-- Email Field -->
      <FormField v-slot="{ componentField }" name="email">
        <FormItem>
          <FormLabel>Email</FormLabel>
          <FormControl>
            <Input type="email" placeholder="Enter your email" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <!-- Status Field -->
      <FormField v-slot="{ componentField }" name="status">
        <FormItem>
          <FormLabel>Status</FormLabel>
          <FormControl>
            <Input type="text" placeholder="e.g., married, single" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <!-- Generation Field -->
      <FormField v-slot="{ componentField }" name="generation">
        <FormItem>
          <FormLabel>Generation</FormLabel>
          <FormControl>
            <Input type="text" placeholder="e.g., millennial, gen-z" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <AppButton type="submit"> {{ modelValue ? 'Edit' : 'Create' }} User </AppButton>
    </form>
  </div>
</template>
