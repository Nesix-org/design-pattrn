<script setup lang="ts">
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'

const props = defineProps<{
  userData: {
    login: string
    avatar_url: string
    name: string
    bio: string
    public_repos: number
    followers: number
    following: number
  } | null
  username: string
}>()
</script>

<template>
  <!-- loaded state -->

  <div class="relative card bg-gray-700 shadow-xl max-w-sm w-[450px]"></div>
  <div class="p-4 space-y-4">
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
</template>
