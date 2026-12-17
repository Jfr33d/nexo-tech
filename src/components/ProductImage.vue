<script setup>
import { ref, watch, computed } from 'vue'
import { Laptop, Cpu, Mouse, Keyboard, Headphones, Speaker, BatteryCharging, HardDrive, Package, Monitor } from 'lucide-vue-next'

const props = defineProps({ producto: { type: Object, required: true } })
const error = ref(false)

// Imágenes locales para los registros anteriores de la API que no tenían fotografía.
const imagenesPorModelo = {
  'Redragon Draconic': 'images/producto-3.webp',
  'Sony WH-CH520': 'images/producto-7.webp',
  'Sony WH-CH720N': 'images/producto-8.webp',
  'KingSpec SSD 512 GB': 'images/producto-13.webp',
  'DeepCool Reverse 530': 'images/producto-14.webp',
  'ASRock Phantom 750W': 'images/producto-18.webp'
}

const imagen = computed(() => String(props.producto.imagen || imagenesPorModelo[props.producto.nombre] || ''))
watch(imagen, () => error.value = false)

const icono = computed(() => ({
  laptop: Laptop, gpu: Cpu, placa: Cpu, mouse: Mouse, teclado: Keyboard,
  audifonos: Headphones, parlante: Speaker, bateria: BatteryCharging,
  ssd: HardDrive, streaming: Monitor
}[props.producto.tipo] || Package))

const src = computed(() => imagen.value.startsWith('https://')
  ? imagen.value
  : import.meta.env.BASE_URL + imagen.value.replace(/^\//, ''))
</script>

<template>
  <div class="product-image">
    <img v-if="imagen && !error" :src="src" :alt="producto.nombre" loading="lazy" @error="error = true">
    <component v-else :is="icono" :size="90" :stroke-width="1.2" aria-hidden="true"/>
  </div>
</template>
