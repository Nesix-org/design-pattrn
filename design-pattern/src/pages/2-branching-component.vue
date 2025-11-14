<!--
Branching Component Patterns:
If we have a component that requires the if-else statement to implement some logic, it is better to split them into 2 components. For example if we need a loading skeleton state and a data display after the skeleton loads, we can split them into the skeleton state holding the if statement while the second component holds the data to be displayed. It helps with scalability and maintainability when the code base grows bigger.
Note: recorded video on the desktop screen. -->


<script setup lang="ts">
import GithubCardBefore from '../componentfolder/GithubCards/GithubCardBefore.vue'
import GithubCardAfter from '../componentfolder/GithubCards/GithubCardAfter.vue'
</script>

<template>
  <div class="relative flex gap-3 p-10 bg-gray-500 items-center justify-center min-h-screen">
    <GithubCardBefore username="mariamALLI" />
    <GithubCardAfter username="mariamALLI" />
  </div>
</template>
