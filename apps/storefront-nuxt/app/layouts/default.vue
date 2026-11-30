<template>
  <div
    class="min-h-dvh bg-background pb-[calc(78px+env(safe-area-inset-bottom))] text-foreground antialiased md:pb-0"
  >
    <OrganismsSiteHeader />
    <main class="min-h-dvh">
      <slot />
    </main>
    <OrganismsSiteFooter />
    <OrganismsTabBar />
  </div>
</template>
