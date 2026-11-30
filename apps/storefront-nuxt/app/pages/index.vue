<script setup lang="ts">
useSeoMeta({ title: SITE_NAME })
</script>

<template>
  <div :class="CONTAINER">
    <SectionsHomeHero />
    <SectionsHomeClosingSoon />
    <SectionsHomeUpcoming />
    <SectionsHomeSteps />
    <SectionsHomePartners />
  </div>
</template>
