<script setup>
import {computed,ref,watch} from 'vue'
import {useRoute,useRouter} from 'vue-router'
import {Search,SlidersHorizontal} from 'lucide-vue-next'
import {useProductos} from '../stores/productos.js'
import {filtrarProductos} from '../utils/catalogo.js'
import ProductCard from '../components/ProductCard.vue'
const store=useProductos(),route=useRoute(),router=useRouter()
const buscar=ref(''),categoria=ref(''),marca=ref(''),modo=ref(''),orden=ref(''),max=ref(0)
watch(()=>route.query,q=>{buscar.value=String(q.q||'');categoria.value=String(q.categoria||'');modo.value=String(q.modo||'');marca.value='';orden.value='';max.value=0},{immediate:true})
const marcas=computed(()=>[...new Set(store.lista.map(p=>p.marca))].sort())
const resultados=computed(()=>filtrarProductos(store.lista,{buscar:buscar.value,categoria:categoria.value,marca:marca.value,modo:modo.value,orden:orden.value,max:max.value}))
const titulo=computed(()=>({ofertas:'Ofertas',populares:'Más populares',novedades:'Novedades'}[modo.value]||'Catálogo de tecnología'))
function limpiar(){buscar.value='';categoria.value='';marca.value='';modo.value='';orden.value='';max.value=0;router.replace({path:'/catalogo'})}
</script>
<template><div><div class="breadcrumbs"><RouterLink to="/">Inicio</RouterLink> / Catálogo</div><div class="page-heading"><span class="overline">NEXO CATALOGO</span><h1>{{titulo}}</h1><p>Encuentra tecnología que se adapte a tus necesidades.</p></div><div class="catalog-layout"><aside class="filter-panel"><div class="filter-head"><h2><SlidersHorizontal :size="20"/> Filtros</h2><button @click="limpiar" class="text-btn">Limpiar</button></div><label>Buscar<input v-model="buscar" placeholder="Nombre o marca"></label><label>Categoría<select v-model="categoria"><option value="">Todas</option><option v-for="c in store.categorias" :key="c.id" :value="String(c.id)">{{c.nombre}}</option></select></label><label>Marca<select v-model="marca"><option value="">Todas</option><option v-for="m in marcas" :key="m">{{m}}</option></select></label><label>Selección<select v-model="modo"><option value="">Todos</option><option value="ofertas">Ofertas</option><option value="populares">Más populares</option><option value="novedades">Novedades</option></select></label><label>Precio máximo (Bs)<input type="number" min="0" v-model.number="max" placeholder="Sin límite"></label></aside><section class="catalog-results"><div class="results-bar"><strong>{{resultados.length}} productos</strong><label>Ordenar por <select v-model="orden"><option value="">Relevancia</option><option value="menor">Menor precio</option><option value="mayor">Mayor precio</option><option value="nombre">Nombre A-Z</option></select></label></div><div class="product-grid catalog-grid" v-if="resultados.length"><ProductCard v-for="p in resultados" :key="p.id" :producto="p"/></div><div class="empty" v-else><Search :size="40"/><h2>Sin resultados</h2><p>Modifica los filtros para ver otros productos.</p><button class="btn" @click="limpiar">Limpiar filtros</button></div></section></div></div></template>
