<script setup lang="ts">
const router = useRouter()
const isReady = ref(false)

onMounted(() => { isReady.value = true })

function go() {
  router.push('/target')
  // Stands in for the user pressing F5 / typing a URL while /target's chunk is still loading
  setTimeout(() => { window.location.href = '/other' }, 50)
}
</script>

<template>
  <h1>index</h1>
  <button @click="go">
    Go
  </button>
  <p v-if="isReady">
    ready
  </p>
</template>
