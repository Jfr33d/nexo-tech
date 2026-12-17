<script setup>
import {onMounted,watch,ref} from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import {useProductos} from './stores/productos.js'
import {useCarrito} from './stores/carrito.js'
const productos=useProductos(),carrito=useCarrito(),aviso=ref('')
let timer
onMounted(()=>productos.cargar())
watch(()=>carrito.mensaje,m=>{if(!m)return;aviso.value=m;clearTimeout(timer);timer=setTimeout(()=>aviso.value='',3000);carrito.mensaje=''})
</script>
<template><a class="skip" href="#main-content">Saltar al contenido</a><SiteHeader/><main id="main-content" class="shell main"><div v-if="productos.cargando" class="notice loading" role="status">Cargando catálogo…</div><div v-if="productos.error" class="notice error" role="alert">{{productos.error}} <button class="btn small" @click="productos.cargar">Reintentar</button></div><RouterView v-slot="{Component}"><Transition name="page" mode="out-in"><component :is="Component"/></Transition></RouterView></main><SiteFooter/><Transition name="page"><div role="status" v-if="aviso" class="toast">{{aviso}}</div></Transition></template>
