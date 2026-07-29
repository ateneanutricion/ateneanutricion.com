<script setup lang="ts">
defineProps<{
  inverted?: boolean
  title?: string
  headline?: string
  description?: string
}>()

function scrollMotion(delay: number = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    inViewOptions: { once: true, amount: 1 },
    transition: { delay, duration: 0.6 },
  }
}
function staggerMotion(index: number = 0, inViewAmount: number = 1) {
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    inViewOptions: { once: true, amount: inViewAmount },
    transition: { duration: 0.6, delay: index * 0.08 },
  }
}
</script>

<template>
  <UPageSection
    :ui="{
      headline: 'font-mono text-xs tracking-[0.2em] uppercase text-muted',
      title: 'font-black tracking-tighter text-start text-default',
      description: 'text-sm leading-relaxed text-toned text-start',
      container: 'w-full max-w-5xl mx-auto px-6 lg:px-8',
      header: 'w-full max-w-(--ui-container)',
    }"
  >
    <template #headline>
      <Motion v-bind="scrollMotion()">
        <slot
          name="headline"
          tag="p"
        >
          {{ headline }}
        </slot>
      </Motion>
    </template>

    <template #title>
      <Motion v-bind="scrollMotion(0.1)">
        <slot
          name="title"
          tag="h2"
        >
          {{ title }}
        </slot>
      </Motion>
    </template>

    <template
      #description
      v-if="description || $slots.description"
    >
      <Motion v-bind="scrollMotion(0.2)">
        <slot name="description">
          {{ description }}
        </slot>
      </Motion>
    </template>

    <template
      #links
      v-if="$slots.links"
    >
      <Motion v-bind="scrollMotion(0.3)">
        <slot name="links" />
      </Motion>
    </template>

    <slot v-bind="{ scrollMotion, staggerMotion }" />
  </UPageSection>
</template>
