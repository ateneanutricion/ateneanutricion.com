<script setup lang="ts">
const { t } = useI18n({ useScope: 'local' })
</script>

<template>
  <div class="bg-white font-sans text-neutral-700 dark:bg-neutral-950 dark:text-neutral-200">
    <UHeader>
      <template #left>
        <NuxtLink to="/">
          <AppLogo class="size-6 shrink-0" />
        </NuxtLink>
      </template>

      <UNavigationMenu
        variant="link"
        color="neutral"
        :items="[
          { label: t('navigation.nutrition'), to: '/nutricion' },
          { label: t('navigation.epigenetics'), to: '/epigenetica' },
          { label: t('navigation.team'), to: '/nosotros' },
        ]"
      />
    </UHeader>

    <UMain>
      <slot />
    </UMain>

    <UFooter :ui="{ container: 'border-t border-default lg:py-8', right: 'gap-x-0 flex-wrap' }">
      <template #left>
        <AppLogo />
        <p class="text-dimmed text-sm">
          © {{ new Date().getFullYear() }} Atenea Nutrición. Matehuala, San Luis Potosí
        </p>
      </template>

      <template #right>
        <UButton
          v-for="link in [
            { label: t('navigation.nutrition'), to: '/nutricion' },
            { label: t('navigation.epigenetics'), to: '/epigenetica' },
            { label: t('navigation.team'), to: '/nosotros' },
            {
              label: 'Instagram',
              to: 'https://www.instagram.com/ateneanutricion/',
              target: '_blank',
            },
          ]"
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
  </div>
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
