<script setup lang="ts">
const error = useError()
</script>

<template>
  <UApp>
    <UError :error="error" />
  </UApp>
</template>
