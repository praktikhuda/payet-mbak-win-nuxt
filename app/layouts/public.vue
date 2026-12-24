<template>
  <div class="min-h-screen bg-base-200 text-base-content flex flex-col selection:bg-primary selection:text-primary-content">
    <a href="#konten" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 btn btn-primary btn-sm">Lewati ke konten</a>
    <NavbarPublic />
    <main id="konten" class="flex-1">
      <slot />
    </main>
    <FooterPublic />
  </div>
</template>
