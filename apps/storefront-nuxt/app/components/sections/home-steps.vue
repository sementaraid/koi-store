<template>
  <section class="pt-9 md:pt-14">
    <MoleculesSectionHeader
      title="Baru pertama kali ikut lelang?"
      title-short="Baru pertama kali?"
      subtitle="Empat langkah, sekitar 5 menit"
      link-label="Baca panduan lengkap →"
      link-label-short="Panduan"
      :to="ROUTES.guide"
    />

    <ol
      class="divide-y divide-border rounded-2xl border border-border px-4 py-1.5 md:grid md:grid-cols-4 md:gap-5 md:divide-y-0 md:rounded-[18px] md:p-7"
    >
      <AtomsStepItem
        v-for="(step, index) in HOW_TO_STEPS"
        :key="step.title"
        :step="index + 1"
        :title="step.title"
        :body="step.body"
      />
    </ol>
  </section>
</template>
