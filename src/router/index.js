import Login from '../components/LoginForm.vue'
import Shell from '../shell/Shell.vue'
import Dashboard from '../pages/Dashboard.vue'
import Tools from '../pages/Tools.vue'
import Demos from '../pages/Demos.vue'
import Compliance from '../pages/Compliance.vue'
import ComplianceReport from '../pages/ComplianceReport.vue'
import Training from '../pages/Training.vue'
import CourseDetail from '../pages/CourseDetail.vue'
import Access from '../pages/Access.vue'
import Accounts from '../pages/Accounts.vue'
import Help from '../pages/Help.vue'
import store from '../store/store'
import Home from '../pages/Home.vue'

const routes = [
  { path: '/', name: 'Login', component: Login, meta: { public: true } },
  {
    path: '/',
    component: Shell,
    children: [
      { path: '/dashboard', name: 'Dashboard', component: Home },
      { path: '/tools', name: 'Tools', component: Tools },
      { path: '/demos', name: 'Demos', component: Demos },
      { path: '/compliance', name: 'Compliance', component: Compliance },
      { path: '/compliance/report', name: 'ComplianceReport', component: ComplianceReport },
      { path: '/training', name: 'Training', component: Training },
      { path: '/training/course/:id', name: 'CourseDetail', component: CourseDetail },
      { path: '/access', name: 'Access', component: Access },
      { path: '/accounts', name: 'Accounts', component: Accounts },
      { path: '/help', name: 'Help', component: Help },
    ]
  }
]

export default routes

export function applyGuards(router){
  router.beforeEach((to, from, next) => {
    const user = store.state.user
    if (to.meta.public) return next()
    if (!user) return next('/')
    
    if (to.name === 'CourseDetail') {
      if (store.canAccess('Training')) {
        return next()
      } else {
        return next('/dashboard')
      }
    }
    
    if (to.name === 'ComplianceReport') {
      return next()
    }
    
    if (to.name === 'Accounts' || to.name === 'Help') {
      return next()
    }
    
    if (!store.canAccess(to.name)) return next('/dashboard')
    next()
  })
}
