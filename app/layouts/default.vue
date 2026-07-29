<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'
import { motion, type VariantType } from 'motion-v'

const { t } = useI18n({ useScope: 'local' })

const variants: Record<string, VariantType | ((custom: unknown) => VariantType)> = {
  normal: {
    rotate: 0,
    y: 0,
    opacity: 1,
  },
  close: (custom: unknown) => {
    const c = custom as number
    return {
      rotate: c === 1 ? 45 : c === 3 ? -45 : 0,
      y: c === 1 ? 6 : c === 3 ? -6 : 0,
      opacity: c === 2 ? 0 : 1,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 20,
      },
    }
  },
}
</script>

<template>
  <UHeader>
    <template #left>
      <NuxtLink to="/">
        <AppLogo class="size-6 shrink-0" />
      </NuxtLink>
      <UColorModeButton />
    </template>

    <UNavigationMenu
      variant="link"
      color="neutral"
      :items="[
        { label: t('navigation.nutrition'), to: '/nutricion' },
        // { label: t('navigation.epigenetics'), to: '/epigenetica' },
        // { label: t('navigation.team'), to: '/nosotros' },
      ]"
    />

    <template #toggle="{ open, toggle, ui }">
      <UButton
        size="sm"
        variant="ghost"
        color="neutral"
        square
        :aria-label="open ? 'Close navigation' : 'Open navigation'"
        :aria-expanded="open"
        :class="ui.toggle({ toggleSide: 'right' })"
        @click="toggle"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <motion.line
            x1="4"
            y1="6"
            x2="20"
            y2="6"
            :variants="variants"
            :animate="open ? 'close' : 'normal'"
            :custom="1"
            class="outline-none"
          />
          <motion.line
            x1="4"
            y1="12"
            x2="20"
            y2="12"
            :variants="variants"
            :animate="open ? 'close' : 'normal'"
            :custom="2"
            class="outline-none"
          />
          <motion.line
            x1="4"
            y1="18"
            x2="20"
            y2="18"
            :variants="variants"
            :animate="open ? 'close' : 'normal'"
            :custom="3"
            class="outline-none"
          />
        </svg>
      </UButton>
    </template>

    <template #body>
      <UNavigationMenu
        variant="link"
        color="neutral"
        :items="[
          { label: t('navigation.nutrition'), to: '/nutricion' },
          // { label: t('navigation.epigenetics'), to: '/epigenetica' },
          // { label: t('navigation.team'), to: '/nosotros' },
        ]"
        orientation="vertical"
      />
    </template>
  </UHeader>

  <UMain>
    <slot />
  </UMain>

  <UFooter
    :ui="{
      container: 'border-t border-default lg:py-8',
      right: 'gap-x-0 flex-wrap',
    }"
  >
    <template #left>
      <AppLogo />
      <p class="text-dimmed text-sm">
        © {{ new Date().getFullYear() }}. Atenea Nutrición. Matehuala, San Luis Potosí
      </p>
    </template>

    <template #right>
      <UButton
        v-for="link in [
          { label: t('navigation.nutrition'), to: '/nutricion' },
          // { label: t('navigation.epigenetics'), to: '/epigenetica' },
          // { label: t('navigation.team'), to: '/nosotros' },
          {
            label: 'Instagram',
            to: 'https://www.instagram.com/ateneanutricion/',
            target: '_blank',
          },
        ] satisfies ButtonProps[]"
        :key="link.label"
        :label="link.label"
        :to="link.to"
        :target="link.target"
        :external="!!link.target"
        color="neutral"
        variant="link"
        class="font-light"
        size="sm"
      />
    </template>
  </UFooter>
</template>

<i18n lang="yaml">
es:
  navigation:
    nutrition: 'Nutrición'
    epigenetics: 'Epigenética'
    team: 'Nosotros'
en:
  navigation:
    nutrition: 'Nutrition'
    epigenetics: 'Epigenetics'
    team: 'Our Team'
</i18n>
