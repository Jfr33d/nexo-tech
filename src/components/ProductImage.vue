<script setup>
import {ref,watch,computed} from 'vue'
import {Laptop,Cpu,Mouse,Keyboard,Headphones,Speaker,BatteryCharging,HardDrive,Package,Monitor} from 'lucide-vue-next'
const props=defineProps({producto:{type:Object,required:true}})
const error=ref(false)
watch(()=>props.producto.imagen,()=>error.value=false)
const icono=computed(()=>({laptop:Laptop,gpu:Cpu,placa:Cpu,mouse:Mouse,teclado:Keyboard,audifonos:Headphones,parlante:Speaker,bateria:BatteryCharging,ssd:HardDrive,streaming:Monitor}[props.producto.tipo]||Package))
const src=computed(()=>props.producto.imagen?.startsWith('https://')?props.producto.imagen:import.meta.env.BASE_URL+String(props.producto.imagen||'').replace(/^\//,''))
</script>
<template><div class="product-image"><img v-if="producto.imagen&&!error" :src="src" :alt="producto.nombre" loading="lazy" @error="error=true"><component v-else :is="icono" :size="90" :stroke-width="1.2" aria-hidden="true"/></div></template>
