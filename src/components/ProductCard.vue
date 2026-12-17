<script setup>
import {ShoppingCart,ArrowUpRight} from 'lucide-vue-next'
import {moneda,descuento} from '../utils/catalogo.js'
import {useCarrito} from '../stores/carrito.js'
import ProductImage from './ProductImage.vue'
defineProps({producto:{type:Object,required:true}})
const carrito=useCarrito()
</script>
<template><article class="product-card"><RouterLink class="product-pic" :aria-label="'Ver detalle de '+producto.nombre" :to="'/producto/'+producto.id"><ProductImage :producto="producto"/><span v-if="descuento(producto)" class="discount">-{{descuento(producto)}}%</span><span v-else-if="producto.nuevo" class="new-tag">NUEVO</span></RouterLink><div class="product-info"><span class="brand">{{producto.marca}}</span><RouterLink class="product-name" :to="'/producto/'+producto.id">{{producto.nombre}} <ArrowUpRight :size="15"/></RouterLink><div class="price-line"><strong>{{moneda(producto.precio)}}</strong><del v-if="descuento(producto)">{{moneda(producto.precioAnterior)}}</del></div><button class="btn add" :disabled="producto.stock<=0" @click="carrito.agregar(producto)"><ShoppingCart :size="17"/> {{producto.stock>0?'Agregar':'Agotado'}}</button></div></article></template>
