<template>
  <div class="space-y-4 sm:space-y-6 overflow-x-hidden max-w-full">
    <div class="grid gap-4 sm:gap-6 lg:grid-cols-2">
      <!-- For Basic Users: Show Trending AI Topics -->
      <div v-if="isBasicUser" class="glass p-4 sm:p-5 overflow-hidden">
        <div class="flex items-start justify-between mb-4 gap-2 sm:gap-4">
          <div class="min-w-0 flex-1">
            <h2 class="text-base sm:text-lg font-semibold">🔥 Trending AI Topics</h2>
            <p class="text-xs sm:text-sm text-gray-500 mt-1">What's hot in AI this week</p>
          </div>
        </div>
        
        <div class="space-y-3 max-h-[400px] overflow-y-auto">
          <div 
            v-for="(topic, index) in trendingTopics" 
            :key="topic.id"
            class="flex items-start gap-3 p-3 bg-white rounded-xl border border-slate-200 hover:border-[#367AFF]/30 hover:shadow-lg transition-all cursor-pointer"
            @click="viewTopic(topic)"
          >
            <div class="flex-shrink-0">
              <div class="w-10 h-10 rounded-full bg-[#367AFF] flex items-center justify-center text-white font-bold text-sm">
                {{ index + 1 }}
              </div>
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="font-semibold text-slate-900 text-sm mb-1">{{ topic.title }}</h3>
              <p class="text-xs text-slate-600 mb-2">{{ topic.description }}</p>
              <div class="flex items-center gap-2 flex-wrap">
                <span 
                  v-for="tag in topic.tags" 
                  :key="tag"
                  class="px-2 py-0.5 text-xs rounded-full bg-[#DDE4F0] text-slate-700"
                >
                  {{ tag }}
                </span>
                <span class="text-xs text-slate-500 ml-auto font-medium text-[#367AFF]">
                  {{ topic.trend }}% ↑
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- For Other Roles: Show Platform Usage -->
      <div v-else class="glass p-4 sm:p-5 overflow-hidden">
        <div class="flex items-start justify-between mb-4 gap-2 sm:gap-4">
          <div class="min-w-0 flex-1">
            <h2 class="text-base sm:text-lg font-semibold">Platform Usage</h2>
            <div class="text-green-600 text-xs sm:text-sm font-medium mt-1">↑ 2.1% vs last week</div>
            <p class="text-xs sm:text-sm text-gray-500 mt-1">New users from 1-8 Dec, 2025</p>
          </div>
          <button class="text-xs sm:text-sm bg-[#DDE4F0] text-[#367AFF] rounded-xl px-2 sm:px-4 py-2 hover:bg-[#DDE4F0]/80 font-medium whitespace-nowrap flex-shrink-0">View Report</button>
        </div>
        
        <div class="mt-6 h-48 sm:h-56">
          <canvas id="userChart"></canvas>
        </div>
        
        <div class="flex items-center gap-4 mt-4 text-xs text-gray-500">
          <div class="flex items-center gap-2">
            <span class="w-3 h-3 rounded-sm bg-primary-color"></span>
            <span>Last 6 days</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="w-3 h-3 rounded-sm bg-gray-300"></span>
            <span>Last Week</span>
          </div>
        </div>
      </div>

      <!-- For Basic Users: Show AI Learning Path -->
      <div v-if="isBasicUser" class="glass p-4 sm:p-5 overflow-hidden">
        <div class="flex items-start justify-between mb-4 gap-2 sm:gap-4">
          <div class="min-w-0 flex-1">
            <h2 class="text-base sm:text-lg font-semibold">📚 Your AI Learning Path</h2>
            <p class="text-xs sm:text-sm text-gray-500 mt-1">Recommended courses for you</p>
          </div>
        </div>
        
        <div class="space-y-3">
          <div 
            v-for="course in recommendedCourses" 
            :key="course.id"
            class="p-3 bg-white rounded-xl border border-slate-200 hover:border-[#367AFF]/30 hover:shadow-sm transition-all cursor-pointer"
            @click="router.push(`/training/course/${course.id}`)"
          >
            <div class="flex items-start justify-between gap-3">
              <div class="flex-1">
                <h3 class="font-medium text-slate-900 text-sm mb-1">{{ course.title }}</h3>
                <p class="text-xs text-slate-600 mb-2">{{ course.description }}</p>
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 text-xs rounded-full bg-[#DDE4F0] text-[#367AFF]">
                    {{ course.level }}
                  </span>
                  <span class="text-xs text-slate-500">{{ course.length }}</span>
                </div>
              </div>
              <div class="flex-shrink-0">
                <div class="w-12 h-12 rounded-lg bg-[#367AFF] flex items-center justify-center text-white text-xs font-bold">
                  {{ course.progress }}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Platform Stats - Hide for Basic Users -->
      <div v-if="!isBasicUser" class="glass p-4 sm:p-5 overflow-hidden">
        <div class="flex items-start justify-between mb-4 gap-2 sm:gap-4">
          <h2 class="text-base sm:text-lg font-semibold min-w-0 flex-1">Platform stats</h2>
          <button class="text-xs sm:text-sm bg-[#DDE4F0] text-[#367AFF] rounded-xl px-2 sm:px-4 py-2 hover:bg-[#DDE4F0]/80 font-medium whitespace-nowrap flex-shrink-0">View Report</button>
        </div>
        
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          <div 
            v-for="stat in platformStats" 
            :key="stat.label"
            v-show="stat.show"
            class="bg-[#f5f5f5] rounded-xl p-3 sm:p-4 text-center"
          >
            <div :class="['text-xl sm:text-2xl font-bold', stat.isRisk ? 'text-red-600' : 'text-slate-900']">
              {{ stat.value }}
            </div>
            <div class="text-xs text-slate-600 mt-1">{{ stat.label }}</div>
            <div v-if="stat.trend" class="mt-2 h-8 flex items-end justify-center gap-0.5">
              <div class="w-1 bg-blue-500 rounded-t" style="height: 30%"></div>
              <div class="w-1 bg-blue-500 rounded-t" style="height: 50%"></div>
              <div class="w-1 bg-blue-500 rounded-t" style="height: 40%"></div>
              <div class="w-1 bg-blue-500 rounded-t" style="height: 60%"></div>
            </div>
          </div>
          <div class="bg-[#f5f5f5] rounded-xl p-3 sm:p-4 text-center">
            <div class="text-xl sm:text-2xl font-bold">+34%</div>
            <div class="text-xs text-slate-600 mt-1">Active Users</div>
           <div class="mt-3 h-10">
    <canvas id="approvedSparkline"></canvas>
  </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions for Basic Users -->
    <div v-if="isBasicUser" class="glass p-4 sm:p-5">
      <h3 class="text-base sm:text-lg font-semibold mb-4">Quick Actions</h3>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button 
          @click="router.push('/tools')"
          class="p-4 bg-white border border-slate-200 rounded-xl hover:border-[#367AFF]/30 hover:shadow-lg transition-all text-left"
        >
          <div class="text-2xl mb-2">🔧</div>
          <div class="font-semibold text-sm text-slate-900">Browse Tools</div>
          <div class="text-xs text-slate-600 mt-1">Find AI tools</div>
        </button>
        <button 
          @click="router.push('/training')"
          class="p-4 bg-white border border-slate-200 rounded-xl hover:border-[#367AFF]/30 hover:shadow-lg transition-all text-left"
        >
          <div class="text-2xl mb-2">📖</div>
          <div class="font-semibold text-sm text-slate-900">Start Learning</div>
          <div class="text-xs text-slate-600 mt-1">Take courses</div>
        </button>
        <button 
          @click="router.push('/access')"
          class="p-4 bg-white border border-slate-200 rounded-xl hover:border-[#367AFF]/30 hover:shadow-lg transition-all text-left"
        >
          <div class="text-2xl mb-2">🔐</div>
          <div class="font-semibold text-sm text-slate-900">Request Access</div>
          <div class="text-xs text-slate-600 mt-1">Get permissions</div>
        </button>
        <button 
          @click="router.push('/help')"
          class="p-4 bg-white border border-slate-200 rounded-xl hover:border-[#367AFF]/30 hover:shadow-lg transition-all text-left"
        >
          <div class="text-2xl mb-2">❓</div>
          <div class="font-semibold text-sm text-slate-900">Get Help</div>
          <div class="text-xs text-slate-600 mt-1">Find answers</div>
        </button>
      </div>
    </div>

    <!-- AI Insights for Basic Users -->
    <div v-if="isBasicUser" class="glass p-4 sm:p-5">
      <div class="flex items-center gap-2 mb-4">
        <span class="text-2xl">💡</span>
        <h3 class="text-base sm:text-lg font-semibold">AI Insights</h3>
      </div>
      <div class="space-y-3">
        <div 
          v-for="insight in aiInsights" 
          :key="insight.id"
          class="p-3 bg-white rounded-xl border-l-4 border-[#367AFF] border border-slate-200"
        >
          <p class="text-sm text-slate-700">
            <strong class="text-[#367AFF]">{{ insight.icon }} {{ insight.type === 'tip' ? 'Tip:' : insight.type === 'info' ? 'Did you know?' : 'Best Practice:' }}</strong> {{ insight.content }}
          </p>
        </div>
      </div>
    </div>

    <div class="grid gap-4 sm:gap-6 lg:grid-cols-3">
      <div v-show="showTeamMembers" class="glass p-4 sm:p-5 overflow-hidden">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-base sm:text-lg font-semibold">Team members</h2>
          <button v-show="isAdmin" class="w-8 h-8 rounded-full bg-[#DDE4F0] text-[#367AFF] flex items-center justify-center hover:bg-[#DDE4F0]/80 flex-shrink-0">
            <component :is="PlusIcon" class="w-5 h-5" />
          </button>
        </div>
        
        <div class="space-y-3">
          <div v-for="member in teamMembers" :key="member.name" class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-[#DDE4F0] flex items-center justify-center">
                <span class="text-sm font-medium text-slate-600">{{ member.initials }}</span>
              </div>
              <div>
                <div class="font-medium text-slate-900 text-sm">{{ member.name }}</div>
                <div class="text-xs text-slate-500">{{ member.role }}</div>
              </div>
            </div>
            <button v-show="isAdmin" class="bg-[#DDE4F0] text-[#367AFF] hover:bg-[#DDE4F0]/80 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
              <component :is="MoreVerticalIcon" class="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div v-show="showTraining" class="glass p-4 sm:p-5 flex flex-col overflow-hidden">
        <div class="flex items-center gap-2 mb-3">
          <component :is="GraduationCapIcon" class="w-5 h-5 text-red-600" />
          <span class="text-xs font-medium text-red-600">New training is available</span>
        </div>
        
        <h3 class="text-base sm:text-lg font-semibold mb-3">What is ChatGPT? And how should I use it?</h3>
        
        <div class="flex items-center gap-4 text-xs sm:text-sm text-slate-600 mb-4">
          <div class="flex items-center gap-1">
            <component :is="ClockIcon" class="w-4 h-4" />
            <span>85 mins</span>
          </div>
          <div class="flex items-center gap-1">
            <component :is="PlayIcon" class="w-4 h-4" />
            <span>Video format</span>
          </div>
        </div>
        
       <div class="flex mb-4">
  <div class="w-8 h-8 rounded-full bg-slate-200 border-2 border-white"></div>
  <div class="w-8 h-8 rounded-full bg-slate-200 border-2 border-white -ml-2"></div>
  <div class="w-8 h-8 rounded-full bg-slate-200 border-2 border-white -ml-2"></div>
  <div class="w-8 h-8 rounded-full bg-slate-200 border-2 border-white -ml-2"></div>
  <div class="w-8 h-8 rounded-full bg-slate-200 border-2 border-white -ml-2"></div>
</div>

        
        <button class="mt-auto w-full bg-[#DDE4F0] text-[#367AFF] rounded-xl px-4 py-2 hover:bg-[#DDE4F0]/80 font-medium">Get Started</button>
      </div>

      <div v-show="showAnnouncements" class="glass p-4 sm:p-5 flex flex-col overflow-hidden">
        <div class="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-4">
          <component :is="NetworkIcon" class="w-6 h-6 text-blue-600" />
        </div>
        
        <h3 class="text-base sm:text-lg font-semibold mb-2">New single sign-on Feature</h3>
        <p class="text-xs sm:text-sm text-slate-600 mb-4">How to use it? Know more</p>
        
        <button class="mt-auto w-full bg-[#DDE4F0] text-[#367AFF] rounded-xl px-4 py-2 hover:bg-[#DDE4F0]/80 font-medium">Contact Team</button>
      </div>

      <div v-show="showRequestAccess" class="glass p-4 sm:p-5 flex flex-col overflow-hidden">
        <h3 class="text-base sm:text-lg font-semibold mb-2">Request Access</h3>
        <p class="text-xs sm:text-sm text-slate-600 mb-4">Need access to a tool or feature?</p>
        <button @click="router.push('/access')" class="mt-auto w-full bg-[#DDE4F0] text-[#367AFF] rounded-xl px-4 py-2 hover:bg-[#DDE4F0]/80 font-medium">Request Access</button>
      </div>

      <div v-show="showComplianceDashboard" class="glass p-4 sm:p-5 flex flex-col overflow-hidden">
        <h3 class="text-base sm:text-lg font-semibold mb-2">Compliance Risk Dashboard</h3>
        <p class="text-xs sm:text-sm text-slate-600 mb-4">View compliance risks and alerts</p>
        <button @click="router.push('/compliance')" class="mt-auto w-full bg-[#DDE4F0] text-[#367AFF] hover:bg-[#DDE4F0]/80 rounded-xl px-4 py-2 font-medium">View Dashboard</button>
      </div>

      <div v-show="showAuditLogs" class="glass p-4 sm:p-5 flex flex-col overflow-hidden">
        <h3 class="text-base sm:text-lg font-semibold mb-2">Audit Logs</h3>
        <p class="text-xs sm:text-sm text-slate-600 mb-4">Track tool usage, identify risks, spot violations, and ensure AI tools are being used safely and legally.</p>
        <button @click="router.push('/compliance/audit')" class="mt-auto w-full bg-[#DDE4F0] text-[#367AFF] hover:bg-[#DDE4F0]/80 rounded-xl px-4 py-2 font-medium">View Logs</button>
      </div>

      <div v-show="showIdeaSubmission" class="glass p-4 sm:p-5 flex flex-col overflow-hidden">
        <h3 class="text-base sm:text-lg font-semibold mb-2">Submit an Idea</h3>
        <p class="text-xs sm:text-sm text-slate-600 mb-4">Share your innovation ideas with the team</p>
        <button @click="router.push('/access')" class="mt-auto w-full bg-[#DDE4F0] text-[#367AFF] hover:bg-[#DDE4F0]/80 rounded-xl px-4 py-2 font-medium">Submit Idea</button>
      </div>

      <div v-show="showAdminShortcuts" class="glass p-4 sm:p-5 flex flex-col overflow-hidden">
        <h3 class="text-base sm:text-lg font-semibold mb-2">Admin Panel</h3>
        <p class="text-xs sm:text-sm text-slate-600 mb-4">Manage users, roles, and system settings</p>
        <button @click="router.push('/admin')" class="mt-auto w-full bg-[#DDE4F0] text-[#367AFF] hover:bg-[#DDE4F0]/80 rounded-xl px-4 py-2 font-medium">Go to Admin</button>
      </div>

      <div v-show="showITOpsDashboard" class="glass p-4 sm:p-5 flex flex-col overflow-hidden">
        <h3 class="text-base sm:text-lg font-semibold mb-2">IT Operations</h3>
        <p class="text-xs sm:text-sm text-slate-600 mb-4">System health, integrations, and licenses</p>
        <button @click="router.push('/it-ops')" class="mt-auto w-full bg-[#DDE4F0] text-[#367AFF] hover:bg-[#DDE4F0]/80 rounded-xl px-4 py-2 font-medium">View Dashboard</button>
      </div>  
    </div>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, h, defineComponent, computed } from 'vue'
import { useRouter } from 'vue-router'
import {Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale} from 'chart.js/auto'
import store from '../store/store'
import { DB } from '../data/db'

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale)

import PlusIconSrc from '../assets/icons/plus.svg?raw'
import MoreVerticalIconSrc from '../assets/icons/more-vertical.svg?raw'
import GraduationCapIconSrc from '../assets/icons/graduation-cap.svg?raw'
import ClockIconSrc from '../assets/icons/clock.svg?raw'
import PlayIconSrc from '../assets/icons/play.svg?raw'
import NetworkIconSrc from '../assets/icons/network.svg?raw'

const createIconComponent = (svgString) => {
  let baseSvg = svgString.trim()
  if (!baseSvg.includes('width=')) {
    baseSvg = baseSvg.replace('<svg', '<svg width="20" height="20"')
  }
  
  return defineComponent({
    props: {
      class: {
        type: String,
        default: 'w-5 h-5'
      }
    },
    setup(props) {
      return () => {
        let svgHTML = baseSvg
        if (svgHTML.includes('class=')) {
          svgHTML = svgHTML.replace(/class="[^"]*"/, `class="${props.class}"`)
        } else {
          svgHTML = svgHTML.replace('<svg', `<svg class="${props.class}"`)
        }
        return h('span', {
          innerHTML: svgHTML,
          class: 'inline-flex items-center'
        })
      }
    }
  })
}

const PlusIcon = createIconComponent(PlusIconSrc)
const MoreVerticalIcon = createIconComponent(MoreVerticalIconSrc)
const GraduationCapIcon = createIconComponent(GraduationCapIconSrc)
const ClockIcon = createIconComponent(ClockIconSrc)
const PlayIcon = createIconComponent(PlayIconSrc)
const NetworkIcon = createIconComponent(NetworkIconSrc)

const router = useRouter()

const userRole = computed(() => {
  return store.state.user?.role || ''
})

const isBasicUser = computed(() => userRole.value === 'Basic User' || userRole.value === 'Basic')
const isManager = computed(() => userRole.value === 'Manager')
const isAdmin = computed(() => userRole.value === 'Admin' || userRole.value === 'Administrator')
const isComplianceOfficer = computed(() => userRole.value === 'Compliance Officer' || userRole.value === 'Compliance')
const isTrainer = computed(() => userRole.value === 'Trainer' || userRole.value === 'Enablement')
const isRND = computed(() => userRole.value === 'R&D' || userRole.value === 'R&D / Innovation' || userRole.value === 'Innovation')
const isITOps = computed(() => userRole.value === 'IT Operations' || userRole.value === 'IT Ops')

const showPlatformUsage = computed(() => !isBasicUser.value)
const showPlatformStats = computed(() => !isBasicUser.value)

const showApprovedTools = computed(() => true)
const showInReviewTools = computed(() => isManager.value || isAdmin.value || isRND.value)
const showInternalTools = computed(() => isAdmin.value || isRND.value)
const showRestrictedTools = computed(() => isAdmin.value)
const showAllTools = computed(() => isAdmin.value || isComplianceOfficer.value || isITOps.value)

const showTeamMembers = computed(() => {
  if (isComplianceOfficer.value) return false
  if (isRND.value) return true
  return true
})
const showTraining = computed(() => {
  if (isComplianceOfficer.value) return false
  if (isITOps.value) return false
  return true
})
const showAnnouncements = computed(() => true)
const showRequestAccess = computed(() => isBasicUser.value || isManager.value || isAdmin.value)
const showComplianceDashboard = computed(() => isComplianceOfficer.value || isAdmin.value)
const showAuditLogs = computed(() => isComplianceOfficer.value)
const showIdeaSubmission = computed(() => isRND.value)
const showAdminShortcuts = computed(() => isAdmin.value)
const showITOpsDashboard = computed(() => isITOps.value || isAdmin.value)
const showLicenseUsage = computed(() => isITOps.value || isAdmin.value)

const platformStats = computed(() => {
  const stats = []
  
  if (showApprovedTools.value) {
    stats.push({ label: 'Approved AI Tools', value: '23', show: true })
  }
  
  if (showInReviewTools.value) {
    stats.push({ label: 'In-Review Tools', value: '8', show: true })
  }
  
  if (showInternalTools.value) {
    stats.push({ label: 'Internal Tools', value: '5', show: true })
  }
  
  if (showRestrictedTools.value) {
    stats.push({ label: 'Restricted Tools', value: '2', show: true })
  }
  
  if (showTraining.value) {
    stats.push({ label: 'AI Training Courses', value: '33', show: true })
  }
  
  if (isBasicUser.value || isManager.value || isTrainer.value || isRND.value) {
    stats.push({ label: 'Demos', value: '21', show: true })
  }
  
  if (isComplianceOfficer.value || isAdmin.value) {
    stats.push({ label: 'Compliance Documents', value: '122', show: true })
  }
  
  if (isAdmin.value || isComplianceOfficer.value) {
    stats.push({ label: 'Compliance Risk', value: '3', show: true, isRisk: true })
  }
  
  if (isAdmin.value || isITOps.value) {
    stats.push({ label: 'License Usage', value: '78%', show: true })
  }
  
  return stats
})

const teamMembers = [
  { name: 'Sandrina Clemente', role: 'Senior Manager', initials: 'SC' },
  { name: 'Reginald Poloni', role: 'Administrator', initials: 'RP' },
  { name: 'Joao Santos', role: 'Administrator', initials: 'JS' },
]

const trendingTopics = computed(() => {
  return DB.trendingTopics || []
})

const recommendedCourses = computed(() => {
  // Get courses from DB and add progress
  if (!DB.courses || DB.courses.length === 0) return []
  
  return DB.courses.slice(0, 3).map(course => ({
    ...course,
    description: `Learn the fundamentals of ${course.title.toLowerCase()}`,
    progress: Math.floor(Math.random() * 30) + 10 // 10-40% progress
  }))
})

const aiInsights = computed(() => {
  return DB.aiInsights || []
})

const viewTopic = (topic) => {
  // Navigate to tools page with search
  router.push(`/tools?search=${encodeURIComponent(topic.title)}`)
}

let chart = null

onMounted(() => {
  // Only initialize charts if not a basic user
  if (isBasicUser.value) return
  
  const ctx = document.getElementById('userChart')
  const ctx2 = document.getElementById('approvedSparkline')
  if (!ctx || !ctx2) return

  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['01', '02', '03', '04', '05', '06', '07', '08'],
      datasets: [
        {
          label: 'Last 6 days',
          data: [6, 9, 7, 12, 10, 13, 11, 14],
          backgroundColor: '#367AFF',
          borderRadius: 0,
        },
        {
          label: 'Last Week',
          data: [5, 7, 6, 8, 7, 9, 8, 10],
          backgroundColor: '#E5E7EB',
          borderRadius: 0,
        }
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { mode: 'index', intersect: false },
      },
      
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#6B7280', font: { size: 12 } },
          barPercentage: 0.35,       
          categoryPercentage: 0.7,
        },
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(107,114,128,0.15)', borderDash: [3, 3] },
          ticks: { color: '#9CA3AF', precision: 0, font: { size: 12 } },
        },
      },
    },
  })

 

  if (ctx2) {
    new Chart(ctx2, {
      type: 'line',
      data: {
        labels: ['1', '2', '3', '4', '5', '6', '7'],
        datasets: [
          {
            data: [5, 7, 6, 9, 11, 13, 12],
            borderWidth: 2,
            pointRadius: 0,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false },
        },
        scales: {
          x: { display: false },
          y: { display: false },
        },
      },
    })
  }
})
  

onBeforeUnmount(() => {
  if (chart) {
    chart.destroy()
  }
})
</script>

