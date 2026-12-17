<script setup>
import {computed} from 'vue'
import {useRoute} from 'vue-router'
import {useProductos} from '../stores/productos.js'
import {useCarrito} from '../stores/carrito.js'
import {moneda,descuento} from '../utils/catalogo.js'
import ProductImage from '../components/ProductImage.vue'
import {ShoppingCart,CheckCircle2} from 'lucide-vue-next'
const route=useRoute(),store=useProductos(),cart=useCarrito()
const producto=computed(()=>store.lista.find(p=>String(p.id)===route.params.id))
</script>
<template><div><div class="breadcrumbs"><RouterLink to="/">Inicio</RouterLink> / <RouterLink to="/catalogo">Catálogo</RouterLink> / Detalle</div><div v-if="producto" class="detail"><div class="detail-photo"><ProductImage :producto="producto"/></div><div class="detail-info"><span class="overline">{{producto.marca}}</span><h1>{{producto.nombre}}</h1><p>{{producto.descripcion}}</p><div class="price-line detail-price"><strong>{{moneda(producto.precio)}}</strong><del v-if="descuento(producto)">{{moneda(producto.precioAnterior)}}</del></div><p class="stock"><CheckCircle2 :size="18"/> {{producto.stock>0?producto.stock+' unidades en stock':'Agotado'}} (demostración)</p><button class="btn" :disabled="producto.stock<=0" @click="cart.agregar(producto)"><ShoppingCart/> Agregar al carrito</button><p class="muted">Precios de referencia. No se realizarán transacciones.</p><a v-if="producto.fuente" :href="producto.fuente" target="_blank" rel="noopener noreferrer">Consultar fuente de referencia</a></div></div><div class="empty" v-else-if="!store.cargando"><h2>Producto no encontrado</h2><RouterLink class="btn" to="/catalogo">Ir al catálogo</RouterLink></div></div></template>
