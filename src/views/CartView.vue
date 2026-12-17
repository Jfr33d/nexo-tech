<script setup>
import {ref,watch} from 'vue'
import {useCarrito} from '../stores/carrito.js'
import {moneda} from '../utils/catalogo.js'
import {ShoppingBag,Trash2,Minus,Plus} from 'lucide-vue-next'
import ProductImage from '../components/ProductImage.vue'
const cart=useCarrito(),confirmado=ref(false)
watch(()=>cart.articulos,()=>confirmado.value=false,{deep:true})
</script>
<template><div><div class="breadcrumbs"><RouterLink to="/">Inicio</RouterLink> / Carrito</div><div class="page-heading"><h1>Tu carrito</h1><p>{{cart.cantidad}} artículo(s) seleccionados</p></div><div class="cart-layout" v-if="cart.articulos.length"><div class="panel"><div class="cart-row" v-for="p in cart.articulos" :key="p.id"><ProductImage :producto="p"/><div><b>{{p.nombre}}</b><p>{{moneda(p.precio)}}</p></div><div class="qty"><button aria-label="Disminuir cantidad" @click="cart.cambiar(p.id,p.cantidad-1)"><Minus size="16"/></button><span>{{p.cantidad}}</span><button aria-label="Aumentar cantidad" :disabled="p.cantidad>=p.stock" @click="cart.cambiar(p.id,p.cantidad+1)"><Plus size="16"/></button></div><strong>{{moneda(p.precio*p.cantidad)}}</strong><button class="icon-btn" aria-label="Eliminar artículo" @click="cart.quitar(p.id)"><Trash2 size="19"/></button></div></div><aside class="panel order"><h2>Resumen</h2><div class="summary-row"><span>Subtotal</span><b>{{moneda(cart.total)}}</b></div><button class="btn" @click="confirmado=true">Simular compra</button><button class="text-btn" @click="cart.vaciar();confirmado=false">Vaciar carrito</button><p class="muted">No se solicita información bancaria ni se efectúan pagos.</p><div v-if="confirmado" class="notice" role="status">Resumen de compra simulado. No se ha generado un pedido real.</div></aside></div><div v-else class="empty"><ShoppingBag :size="48"/><h2>Tu carrito está vacío</h2><RouterLink class="btn" to="/catalogo">Explorar productos</RouterLink></div></div></template>
