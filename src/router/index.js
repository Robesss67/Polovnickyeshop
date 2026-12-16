import { createRouter, createWebHashHistory } from 'vue-router'
import DomovView from '../views/DomovView.vue'
import KatalogView from '../views/KatalogView.vue'
import OProjekteView from '../views/OProjekteView.vue'
import KontaktView from '../views/KontaktView.vue'
import KosikView from '../views/KosikView.vue'
const router = createRouter({ history: createWebHashHistory(), routes: [{ path: '/', name: 'domov', component: DomovView }, { path: '/katalog', name: 'katalog', component: KatalogView }, { path: '/o-projekte', name: 'o-projekte', component: OProjekteView }, { path: '/kontakt', name: 'kontakt', component: KontaktView }, { path: '/kosik', name: 'kosik', component: KosikView }], scrollBehavior() { return { top: 0 } } })
export default router
