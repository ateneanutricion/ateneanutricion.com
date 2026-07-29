<script lang="ts" setup>
const { t } = useI18n({ useScope: 'local' })
</script>

<template>
  <LandingSection
    :headline="t('eyebrow')"
    :title="t('title')"
    :description="t('description')"
    #default="{ scrollMotion }"
  >
    <Motion
      class="border-2 p-8"
      v-bind="scrollMotion(0.4)"
    >
      <div class="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span class="font-mono text-xs tracking-[0.15em] text-neutral-500 uppercase">
            {{ t('cta_label') }}
          </span>
          <p
            class="mt-2 max-w-[50ch] text-sm leading-relaxed text-neutral-600 dark:text-neutral-400"
          >
            {{ t('cta_desc') }}
          </p>
        </div>

        <UButton
          to="/nosotros"
          :label="t('cta')"
          color="primary"
          size="lg"
          trailing-icon="i-lucide:arrow-right"
        />
      </div>
    </Motion>
  </LandingSection>
</template>

<i18n lang="yaml">
es:
  eyebrow: Equipo
  title: Expertos en salud
  description: Especialistas con amplia experiencia en áreas clínica, deportiva y de alto rendimiento, comprometidos con tu bienestar.
  cta_label: Conócenos
  cta_desc: Detrás de Atenea Nutrición hay un equipo de profesionales apasionados por transformar vidas a través de la nutrición.
  cta: Conoce al equipo
en:
  eyebrow: Team
  title: Health experts
  description: Specialists with extensive experience in clinical, sports, and high-performance areas, committed to your wellbeing.
  cta_label: Meet us
  cta_desc: Behind Atenea Nutrición there is a team of professionals passionate about transforming lives through nutrition.
  cta: Meet the team
</i18n>
