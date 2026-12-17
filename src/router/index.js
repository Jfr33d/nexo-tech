import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CatalogView from '../views/CatalogView.vue'
import ProductView from '../views/ProductView.vue'
import SetupView from '../views/SetupView.vue'
import CartView from '../views/CartView.vue'
import AdminView from '../views/AdminView.vue'
export default createRouter({
  history:createWebHashHistory(),
  scrollBehavior:(to,from)=>to.path!==from.path?{top:0}:null,
  routes:[
    {path:'/',component:HomeView},
    {path:'/catalogo',component:CatalogView},
    {path:'/producto/:id',component:ProductView},
    {path:'/setup',component:SetupView},
    {path:'/carrito',component:CartView},
    {path:'/administracion',component:AdminView},
    {path:'/:pathMatch(.*)*',redirect:'/'}
  ]
})
