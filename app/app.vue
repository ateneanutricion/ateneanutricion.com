<script setup lang="ts">
import * as locales from '@nuxt/ui/locale'

const colorMode = useColorMode()
const color = computed(() => (colorMode.value === 'dark' ? '#09090b' : 'white'))

const head = useLocaleHead()
useHead({
  htmlAttrs: head.value.htmlAttrs,
  link: head.value.link,
  meta: [...head.value.meta, { name: 'theme-color', content: color.value }],
})

const { t, locale } = useI18n({ useScope: 'local' })

useSeoMeta({
  title: t('title'),
  description: t('description'),
  ogTitle: t('title'),
  ogDescription: t('description'),

  ogType: 'website',
  ogUrl: 'https://ateneanutricion.com',
  ogImage: '/og-images/index.png',
  twitterCard: 'summary_large_image',
  twitterImage: 'https://ateneanutricion.com/og-images/index.png',
})
</script>

<template>
  <UApp
    :locale="locales[locale]"
    :toaster="{
      duration: 3_000,
      progress: false,
      position: 'top-center',
      expand: false,
    }"
  >
    <NuxtRouteAnnouncer />

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<i18n lang="yaml">
es:
  title: 'Atenea Nutrición | Nutrición, deporte y genética'
  description: 'Atenea Nutrición brinda servicios de bienestar y salud, somos expertos en nutrición deportiva & clínica, creamos planes de alimentación individualizados, entrenamientos personalizados & test epigenéticos para una nutrición óptima. Nos encontramos en San Luis Potosí SLP. y Matehuala S.L.P'
en:
  title: 'Atenea Nutrición | Nutrition, sports and genetics'
  description: 'Atenea Nutrición provides wellness and health services, we are experts in sports & clinical nutrition, we create individualized meal plans, personalized training & epigenetic tests for optimal nutrition. We are located in San Luis Potosí SLP. and Matehuala S.L.P'
</i18n>
