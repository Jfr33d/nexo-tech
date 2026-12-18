<script setup>
import {computed,onMounted,onBeforeUnmount} from 'vue'
import {ArrowRight,Zap,Laptop,Cpu,Keyboard,Headphones,Cable,CheckCircle2,SlidersHorizontal,ShoppingBag} from 'lucide-vue-next'
import {Swiper,SwiperSlide} from 'swiper/vue'
import {Navigation,Pagination} from 'swiper/modules'
import 'swiper/css';import 'swiper/css/navigation';import 'swiper/css/pagination'
import {useProductos} from '../stores/productos.js'
import {filtrarProductos} from '../utils/catalogo.js'
import ProductCard from '../components/ProductCard.vue'
import ProductImage from '../components/ProductImage.vue'
const store=useProductos()
const ofertas=computed(()=>store.lista.filter(p=>p.precioAnterior>p.precio).slice(0,4))
const populares=computed(()=>store.lista.filter(p=>p.popular).slice(0,4))
const novedades=computed(()=>filtrarProductos(store.lista,{modo:'novedades'}).slice(0,4))
const hero=computed(()=>store.lista.find(p=>p.id===16)||store.lista[0])
const heroAudio=computed(()=>store.lista.find(p=>p.id===5)||store.lista[0])
const icons={laptop:Laptop,cpu:Cpu,keyboard:Keyboard,headphones:Headphones,cable:Cable}
let observer
onMounted(()=>{
 if('IntersectionObserver' in window){
  observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12})
  document.querySelectorAll('.reveal').forEach(e=>{e.classList.add('observe');observer.observe(e)})
 }
})
onBeforeUnmount(()=>observer?.disconnect())
</script>
<template><div class="home"><section class="hero"><Swiper :modules="[Navigation,Pagination]" navigation :pagination="{clickable:true}" :space-between="0"><SwiperSlide><div class="hero-inner"><div class="hero-copy"><div class="eyebrow"><span></span> TEMPORADA TECH</div><h1>Eleva tu<br><em>rendimiento.</em></h1><p>Descubre hardware, periféricos y tecnología para crear un espacio que vaya contigo.</p><RouterLink class="btn hero-btn" to="/catalogo">Explorar catálogo <ArrowRight :size="20"/></RouterLink></div><div class="hero-visual"><div class="glow"></div><div class="hero-product" v-if="hero"><ProductImage :producto="hero"/><span>{{hero.marca}}</span><b>{{hero.nombre}}</b></div><div class="hero-mini" v-if="heroAudio"><ProductImage :producto="heroAudio"/><span>SONIDO GAMER</span></div></div></div></SwiperSlide><SwiperSlide><div class="hero-inner hero-alt"><div class="hero-copy"><div class="eyebrow"><span></span> SETUP A TU MEDIDA</div><h1>Tu espacio.<br><em>Tu presupuesto.</em></h1><p>Elige un perfil y encuentra productos para estudiar, jugar o trabajar.</p><RouterLink class="btn hero-btn" to="/setup">Crear mi setup <ArrowRight :size="20"/></RouterLink></div><div class="hero-icon"><SlidersHorizontal :size="150" :stroke-width="1.1"/></div></div></SwiperSlide></Swiper></section>
<div class="benefits"><div><CheckCircle2/> Catálogo conectado a API</div><div><ShoppingBag/> Carrito sin pagos reales</div><div><SlidersHorizontal/> Setup personalizado</div></div>
<section class="section reveal"><div class="section-head"><div><span class="overline">EXPLORA</span><h2>Encuentra lo que necesitas</h2></div></div><div class="categories"><RouterLink v-for="c in store.categorias" :key="c.id" :to="{path:'/catalogo',query:{categoria:c.id}}" class="category"><component :is="icons[c.icono]||Cpu" :size="30"/><b>{{c.nombre}}</b><ArrowRight :size="17"/></RouterLink></div></section>
<section class="section reveal"><div class="section-head"><div><span class="overline orange">AHORRA MÁS</span><h2>Ofertas destacadas</h2></div><RouterLink :to="{path:'/catalogo',query:{modo:'ofertas'}}">Ver ofertas <ArrowRight :size="18"/></RouterLink></div><div class="product-grid"><ProductCard v-for="p in ofertas" :key="p.id" :producto="p"/></div></section>
<section class="setup-banner reveal"><div><span class="overline">NEXO LAB</span><h2>Un setup que encaja contigo.</h2><p>Personaliza tu espacio y controla el presupuesto en tiempo real.</p></div><RouterLink to="/setup" class="btn"><Zap :size="20"/> Crea tu setup <ArrowRight :size="18"/></RouterLink></section>
<section class="section reveal"><div class="section-head"><div><span class="overline">SELECCIÓN DEL CATÁLOGO</span><h2>Más populares</h2></div><RouterLink :to="{path:'/catalogo',query:{modo:'populares'}}">Ver todos <ArrowRight :size="18"/></RouterLink></div><div class="product-grid"><ProductCard v-for="p in populares" :key="p.id" :producto="p"/></div></section>
<section class="section reveal"><div class="section-head"><div><span class="overline">NUEVOS INGRESOS</span><h2>Novedades</h2></div><RouterLink :to="{path:'/catalogo',query:{modo:'novedades'}}">Ver todos <ArrowRight :size="18"/></RouterLink></div><div class="product-grid"><ProductCard v-for="p in novedades" :key="p.id" :producto="p"/></div></section></div></template>
