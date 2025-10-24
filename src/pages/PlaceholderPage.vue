<script setup lang="ts">
const props = defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <section class="placeholder">
    <h2 class="placeholder__title">{{ props.title }}</h2>
    <p v-if="props.description" class="placeholder__text">
      {{ props.description }}
    </p>
    <p v-else class="placeholder__text">
      This is a placeholder view for the <strong>{{ props.title }}</strong> page. Replace it with the
      actual content when it becomes available.
    </p>
  </section>
</template>

<style scoped>
.placeholder {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.placeholder__title {
  font-size: 24px;
  font-weight: 700;
}

.placeholder__text {
  font-size: 14px;
  color: rgba(0, 0, 0, 0.7);
}
</style>
