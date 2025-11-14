<!--  Slot and Template Props Pattern
We can use props to pass reactive state (state props) ,
configurative state (configuration props), and template props.
The template props allows us to pass slot into the template,
where by the imported component can be converted to an opening and closing tag to help implement the slot . -->

<script setup lang="ts">
import { ref, watch } from 'vue'
import AppButton from '../componentfolder/AppButton/AppButton.vue'

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const loading = ref(false)

watch(loading, async () => {
  if (loading.value) {
    await sleep(3000) // Simulate a 3-second loading time which allows us to see the spinner
    loading.value = false
  }
})
</script>

<template>
  <div class="flex flex-col items-center gap-6 mt-10 bg-gray-700 min-h-screen py-10">
    <AppButton :loading="loading" label="Click Me" :outline="true" @click="() => (loading = true)">
      Click Me
    </AppButton>
    <AppButton :loading="loading" label="Submit" :outline="true" @click="() => (loading = true)">
      Open Slot
    </AppButton>
  </div>
</template>
