<script lang="ts" setup>
const { t } = useI18n({ useScope: 'local' })

function scrollMotion(delay: number = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    inViewOptions: { once: true, amount: 1 },
    transition: { delay, duration: 0.6 },
  }
}
</script>

<template>
  <UPageCTA
    variant="solid"
    :ui="{
      header: 'text-center',
    }"
  >
    <template #header>
      <Motion
        as="span"
        class="font-mono text-xs tracking-[0.2em] text-neutral-500 uppercase"
        v-bind="scrollMotion()"
      >
        {{ t('eyebrow') }}
      </Motion>

      <Motion
        as="h2"
        class="mt-4 text-4xl font-black tracking-tighter text-white sm:text-5xl"
        v-bind="scrollMotion(0.1)"
      >
        {{ t('title') }}
      </Motion>

      <Motion
        class="mx-auto mt-4 max-w-[50ch] text-sm leading-relaxed text-neutral-400"
        as="p"
        v-bind="scrollMotion(0.2)"
      >
        {{ t('description') }}
      </Motion>
    </template>

    <template #links>
      <UButton
        :label="t('cta_primary')"
        icon="i-simple-icons:whatsapp"
        size="xl"
        color="primary"
        target="_blank"
        to="https://api.whatsapp.com/send?phone=5214443159190&text=Hola%2C%20me%20gustaría%20agendar%20una%20cita%20nutricional."
      />
    </template>
  </UPageCTA>
</template>

<i18n lang="yaml">
es:
  eyebrow: Contacto
  title: Comienza tu transformación
  description: Agenda una cita y descubre cómo podemos ayudarte a alcanzar tus objetivos de salud y bienestar con un plan hecho a tu medida.
  cta_primary: Agendar cita
  cta_secondary: Saber más
en:
  eyebrow: Contact
  title: Start your transformation
  description: Book an appointment and discover how we can help you achieve your health and wellness goals with a plan tailored to you.
  cta_primary: Book appointment
  cta_secondary: Learn more
</i18n>
