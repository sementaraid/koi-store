<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@sementaraid/vue/card'
import { Badge } from '@sementaraid/vue/badge'
import { Button } from '@sementaraid/vue/button'
import { Input } from '@sementaraid/vue/input'
import { Label } from '@sementaraid/vue/label'

const renderedAt = useState('rendered-at', () => new Date().toLocaleString('id-ID'))
</script>

<template>
  <div class="min-h-dvh bg-background px-4 py-10">
    <main class="mx-auto flex max-w-xl flex-col gap-6">
      <header class="flex flex-col gap-2">
        <Badge variant="secondary" class="w-fit">Kerangka</Badge>
        <h1 class="text-2xl font-semibold tracking-tight">Koi Store</h1>
        <!-- SSR prints the server's time into the HTML; the mobile SPA prints the device's. -->
        <p class="text-sm text-muted-foreground">
          Dirender pada <span class="font-mono text-xs">{{ renderedAt }}</span>
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Masuk</CardTitle>
          <CardDescription>Contoh formulir dari @sementaraid/vue.</CardDescription>
        </CardHeader>
        <CardContent class="flex flex-col gap-4">
          <div class="flex flex-col gap-2">
            <Label for="phone">Nomor WhatsApp</Label>
            <Input id="phone" type="tel" placeholder="08xx xxxx xxxx" />
          </div>
          <Button class="w-full">Lanjutkan</Button>
        </CardContent>
      </Card>

      <div class="flex flex-wrap gap-2">
        <Button size="sm">Utama</Button>
        <Button size="sm" variant="secondary">Sekunder</Button>
        <Button size="sm" variant="outline">Garis</Button>
        <Button size="sm" variant="destructive">Hapus</Button>
      </div>
    </main>
  </div>
</template>
