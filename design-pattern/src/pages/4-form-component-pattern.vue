<!-- Form Component Pattern
defineModel() it allows us to capture what the parent component passes on to the v-model, which helps to hold the initial object of the model value.
The modelValue variable that was created will now be cloned and used to set it to the local state value of a form variable that is created. It is important when you’re passing objects as props that we clone the v-model before using it within the child component bcoz objects are passed by reference and not by values.
Which means if it isn’t cloned, every time the form is updated it also update the initial value at the same time which isn’t ideal.
The easier way to clone the object is by creating the function to JSON.parse and the JSON.stringify them.
function clone(obj){
  if (!obj) return null
	return JSON.parse(JSON.stringify(obj))
} -->

<script setup lang="ts">
import UseForm from '@/componentfolder/FormComponent/UseForm.vue'
import UseFormWithZod from '@/componentfolder/FormComponent/UseFormWithZod.vue'

import { ref } from 'vue'
const user = ref(undefined)
</script>

<template>
  <div class="p-10 bg-gray-200 min-h-screen">
    <h1 class="text-4xl font-bold">Form Component Pattern Page</h1>
    <UseForm v-model="user" />
    <pre class="mt-6 p-4 bg-gray-100 rounded">
    {{ user }}
  </pre
    >

    <UseFormWithZod v-model="user" />
    <pre class="mt-6 p-4 bg-gray-100 rounded">
    {{ user }}
  </pre
    >
  </div>
</template>
