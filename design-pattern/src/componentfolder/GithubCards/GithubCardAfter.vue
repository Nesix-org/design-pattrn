<!-- GithubProfile .vue -->
<script setup lang="ts">
import { ref } from 'vue'
import GithubCardSkeleton from '../GithubCards/GithubCardSkeleton.vue'
import GithubCardContent from '../GithubCards/GithubCardContent.vue'
interface GithubUser {
  login: string
  avatar_url: string
  name: string
  bio: string
  public_repos: number
  followers: number
  following: number
}

const props = defineProps({
  username: {
    type: String,
    required: true,
  },
})

const loading = ref(true)
const userData = ref(null as null | GithubUser)

const githubApiUrl = `https://api.github.com/users/${props.username}`

fetch(githubApiUrl)
  .then((response) => response.json())
  .then((data) => {
    userData.value = data
  })
  .catch((error) => {
    console.error('Error fetching GitHub user data:', error)
  })
  .finally(() => {
    loading.value = false
  })
</script>

<template>
  <div class="relative group">
    <!-- glowing gradient border -->
    <div
      class="absolute -inset-0.5 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"
    ></div>

    <!-- your card (with relative positioning) -->
    <div class="relative card bg-base-100 shadow-xl max-w-sm w-[450px] bg-white rounded-lg">
      <GithubCardSkeleton v-if="loading" />
      <GithubCardContent v-else :userData="userData" :username="props.username" />
    </div>
  </div>
</template>
