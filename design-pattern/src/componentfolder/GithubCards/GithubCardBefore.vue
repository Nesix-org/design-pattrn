<script setup lang="ts">
import { ref } from 'vue'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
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
    <!-- Glowing gradient border -->
    <div class="absolute -inset-0.5 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>

    <!-- Your card (with relative positioning) -->
    <div class="relative card bg-base-100 shadow-xl max-w-sm w-[450px] bg-white rounded-lg">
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

      <!-- loaded state -->
      <div v-else class="p-4 space-y-4">
        <div class="avatar">
          <Avatar class="w-32 h-32 mx-auto">
            <AvatarImage :src="userData?.avatar_url || ''" :alt="userData?.login || ''" />
            <AvatarFallback>{{ props.username.charAt(0).toUpperCase() }}</AvatarFallback>
          </Avatar>
        </div>

        <div class="text-center space-y-2">
          <h2 class="text-2xl font-bold">{{ userData?.name || userData?.login }}</h2>
          <p class="text-sm text-muted-foreground">{{ userData?.bio || 'no bio available' }}</p>
        </div>

        <div class="stats flex justify-around mt-4">
          <div class="stat text-center">
            <div class="stat-value">{{ userData?.public_repos }}</div>
            <div class="stat-label">Repositories</div>
          </div>
          <div class="stat text-center">
            <div class="stat-value">{{ userData?.followers }}</div>
            <div class="stat-label">Followers</div>
          </div>

          <div class="stat text-center">
            <div class="stat-value">{{ userData?.following }}</div>
            <div class="stat-label">Following</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
