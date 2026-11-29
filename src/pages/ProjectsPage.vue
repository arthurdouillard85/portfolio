<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHeader from '@/components/layout/PageHeader.vue'
import CtaBlock from '@/components/sections/CtaBlock.vue'
import ProjectCard from '@/components/sections/ProjectCard.vue'
import { PROJECTS } from '@/content/projects'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()
useSeo('projects')
</script>

<template>
  <div class="flex flex-col gap-12">
    <PageHeader :title="t('projects.title')" :intro="t('projects.intro')" />
    <ul class="mx-auto grid w-full max-w-page gap-6 px-6 md:grid-cols-2">
      <li v-for="project in PROJECTS" :key="project.id" class="flex">
        <ProjectCard :project="project" heading-level="h2" class="w-full" />
      </li>
    </ul>
    <CtaBlock />
  </div>
</template>
