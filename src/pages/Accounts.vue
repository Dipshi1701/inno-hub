<template>
  <div>
    <div class="mb-6">
      <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">Account Settings</h2>
      <p class="text-sm text-slate-500">Manage your account information and preferences</p>
    </div>

    <div class="grid md:grid-cols-2 gap-6">
      <div class="bg-white rounded-xl border border-slate-200 p-6">
        <h3 class="text-lg font-semibold text-slate-900 mb-4">Profile Information</h3>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
            <input 
              v-model="profile.name"
              type="text"
              class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
            <input 
              v-model="profile.email"
              type="email"
              class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Department</label>
            <input 
              v-model="profile.department"
              type="text"
              class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Role</label>
            <input 
              :value="profile.role"
              type="text"
              disabled
              class="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl outline-none text-slate-500 cursor-not-allowed"
            />
            <p class="text-xs text-slate-500 mt-1">Role cannot be changed. Contact your administrator for role updates.</p>
          </div>
        </div>
        <button
          @click="saveProfile"
          :disabled="saving"
          class="mt-6 w-full px-6 py-3 bg-[#367AFF] text-white font-medium rounded-xl hover:bg-[#367AFF]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <img v-if="saving" :src="SpinnerIcon" alt="" class="animate-spin h-5 w-5" />
          <span>{{ saving ? 'Saving...' : 'Save Changes' }}</span>
        </button>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 p-6">
        <h3 class="text-lg font-semibold text-slate-900 mb-4">Security Settings</h3>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Current Password</label>
            <input 
              v-model="security.currentPassword"
              type="password"
              class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">New Password</label>
            <input 
              v-model="security.newPassword"
              type="password"
              class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all"
            />
            <p class="text-xs text-slate-500 mt-1">Password must be at least 8 characters long</p>
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Confirm New Password</label>
            <input 
              v-model="security.confirmPassword"
              type="password"
              class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all"
            />
          </div>
        </div>
        <button
          @click="changePassword"
          :disabled="changingPassword || !security.currentPassword || !security.newPassword || security.newPassword !== security.confirmPassword"
          class="mt-6 w-full px-6 py-3 bg-[#367AFF] text-white font-medium rounded-xl hover:bg-[#367AFF]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <img v-if="changingPassword" :src="SpinnerIcon" alt="" class="animate-spin h-5 w-5" />
          <span>{{ changingPassword ? 'Updating...' : 'Update Password' }}</span>
        </button>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 p-6">
        <h3 class="text-lg font-semibold text-slate-900 mb-4">Preferences</h3>
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <label class="text-sm font-medium text-slate-700">Email Notifications</label>
              <p class="text-xs text-slate-500 mt-0.5">Receive email notifications for important updates</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input 
                v-model="preferences.emailNotifications"
                type="checkbox"
                class="sr-only peer"
              />
              <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#367AFF] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#367AFF]"></div>
            </label>
          </div>
          <div class="flex items-center justify-between">
            <div>
              <label class="text-sm font-medium text-slate-700">Push Notifications</label>
              <p class="text-xs text-slate-500 mt-0.5">Receive push notifications in your browser</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input 
                v-model="preferences.pushNotifications"
                type="checkbox"
                class="sr-only peer"
              />
              <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#367AFF] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#367AFF]"></div>
            </label>
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Theme</label>
            <select
              v-model="preferences.theme"
              class="w-full px-4 py-2.5 text-sm font-medium bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] cursor-pointer appearance-none pr-10"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System Default</option>
            </select>
          </div>
        </div>
        <button
          @click="savePreferences"
          :disabled="saving"
          class="mt-6 w-full px-6 py-3 bg-[#367AFF] text-white font-medium rounded-xl hover:bg-[#367AFF]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <img v-if="saving" :src="SpinnerIcon" alt="" class="animate-spin h-5 w-5" />
          <span>{{ saving ? 'Saving...' : 'Save Preferences' }}</span>
        </button>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 p-6">
        <h3 class="text-lg font-semibold text-slate-900 mb-4">Account Activity</h3>
        <div class="space-y-3">
          <div class="flex items-center justify-between py-2 border-b border-slate-100">
            <div>
              <p class="text-sm font-medium text-slate-900">Last Login</p>
              <p class="text-xs text-slate-500">{{ formatDate(activity.lastLogin) }}</p>
            </div>
            <img :src="CheckIcon" alt="" class="w-5 h-5 text-green-600" />
          </div>
          <div class="flex items-center justify-between py-2 border-b border-slate-100">
            <div>
              <p class="text-sm font-medium text-slate-900">Account Created</p>
              <p class="text-xs text-slate-500">{{ formatDate(activity.accountCreated) }}</p>
            </div>
          </div>
          <div class="flex items-center justify-between py-2">
            <div>
              <p class="text-sm font-medium text-slate-900">Password Last Changed</p>
              <p class="text-xs text-slate-500">{{ formatDate(activity.passwordChanged) }}</p>
            </div>
          </div>
          <div v-if="canViewAdvancedActivity" class="flex items-center justify-between py-2 border-t border-slate-200 mt-2 pt-2">
            <div>
              <p class="text-sm font-medium text-slate-900">Total Logins</p>
              <p class="text-xs text-slate-500">1,234 sessions</p>
            </div>
          </div>
          <div v-if="canViewAdvancedActivity" class="flex items-center justify-between py-2">
            <div>
              <p class="text-sm font-medium text-slate-900">Last IP Address</p>
              <p class="text-xs text-slate-500">192.168.1.100</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="canManageUsers" class="mt-6 bg-white rounded-xl border border-slate-200 p-6">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-semibold text-slate-900">User Management</h3>
        <button
          @click="managingUsers = !managingUsers"
          class="px-4 py-2 text-sm font-medium text-[#367AFF] hover:bg-[#367AFF]/10 rounded-xl transition-colors"
        >
          {{ managingUsers ? 'Hide' : 'Manage Users' }}
        </button>
      </div>

      <div v-if="managingUsers" class="space-y-4">
        <div class="relative">
          <input 
            v-model="userSearchQuery"
            type="text"
            placeholder="Search users by name, email, role, or department..."
            class="w-full px-4 py-2.5 pl-10 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all"
          />
          <img :src="SearchIcon" alt="" class="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
        </div>

        <div class="border border-slate-200 rounded-xl overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Name</th>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Email</th>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Role</th>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Department</th>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Status</th>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                <tr v-for="user in filteredUsers" :key="user.id" class="hover:bg-slate-50">
                  <td class="px-4 py-3 text-sm text-slate-900">{{ user.name }}</td>
                  <td class="px-4 py-3 text-sm text-slate-600">{{ user.email }}</td>
                  <td class="px-4 py-3 text-sm text-slate-600">{{ user.role }}</td>
                  <td class="px-4 py-3 text-sm text-slate-600">{{ user.department }}</td>
                  <td class="px-4 py-3">
                    <span class="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                      {{ user.status }}
                    </span>
                  </td>
                  <td class="px-4 py-3">
                    <button
                      class="text-sm text-[#367AFF] hover:text-[#367AFF]/80 font-medium"
                      @click="editUser(user)"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-if="filteredUsers.length === 0" class="px-4 py-8 text-center">
            <p class="text-sm text-slate-500">No users found</p>
          </div>
        </div>
      </div>
    </div>

    <div v-if="canViewSystemSettings" class="mt-6 bg-white rounded-xl border border-slate-200 p-6">
      <h3 class="text-lg font-semibold text-slate-900 mb-4">System Settings</h3>
      <div class="space-y-4">
        <div class="p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <div class="flex items-start gap-3">
            <img :src="CheckCircleIcon" alt="" class="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p class="text-sm font-medium text-blue-900 mb-1">System Status</p>
              <p class="text-xs text-blue-700">All systems operational. Last maintenance: {{ formatDate(new Date()) }}</p>
            </div>
          </div>
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="p-4 border border-slate-200 rounded-xl">
            <p class="text-sm font-medium text-slate-900 mb-1">Total Users</p>
            <p class="text-2xl font-bold text-[#367AFF]">{{ allUsers.length }}</p>
          </div>
          <div class="p-4 border border-slate-200 rounded-xl">
            <p class="text-sm font-medium text-slate-900 mb-1">Active Sessions</p>
            <p class="text-2xl font-bold text-green-600">42</p>
          </div>
        </div>
      </div>
    </div>

    <div 
      v-if="showSuccess"
      class="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl"
    >
      <div class="flex items-start gap-3">
        <img :src="CheckCircleIcon" alt="" class="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
        <div>
          <h3 class="font-semibold text-green-900 mb-1">Settings Updated</h3>
          <p class="text-sm text-green-700">Your account settings have been updated successfully.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import store from '@/store/store'
import CheckCircleIcon from '@/assets/icons/check-circle.svg'
import SpinnerIcon from '@/assets/icons/spinner.svg'
import CheckIcon from '@/assets/icons/check.svg'
import UserIcon from '@/assets/icons/user.svg'
import SearchIcon from '@/assets/icons/search.svg'

const saving = ref(false)
const changingPassword = ref(false)
const showSuccess = ref(false)
const managingUsers = ref(false)
const userSearchQuery = ref('')

const profile = reactive({
  name: '',
  email: '',
  department: '',
  role: ''
})

const security = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const preferences = reactive({
  emailNotifications: true,
  pushNotifications: true,
  theme: 'light'
})

const activity = reactive({
  lastLogin: new Date(),
  accountCreated: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // 90 days ago
  passwordChanged: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // 30 days ago
})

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

const canEditProfile = computed(() => {
  return true
})

const canChangePassword = computed(() => {
  return true
})

const canManageUsers = computed(() => {
  return isAdmin.value || isITOps.value
})

const canViewSystemSettings = computed(() => {
  return isAdmin.value || isITOps.value
})

const canViewAdvancedActivity = computed(() => {
  return isManager.value || isAdmin.value || isComplianceOfficer.value || isITOps.value
})
const allUsers = ref([
  { id: 1, name: 'Employee (Basic)', email: 'employee@company.com', role: 'Basic User', department: 'Operations', status: 'Active' },
  { id: 2, name: 'Sandrina Clemente', email: 'sandrina@company.com', role: 'Manager', department: 'Management', status: 'Active' },
  { id: 3, name: 'Reginald Poloni', email: 'reginald@company.com', role: 'Manager', department: 'Management', status: 'Active' },
  { id: 4, name: 'Joao Santos', email: 'joao@company.com', role: 'Admin', department: 'IT', status: 'Active' },
  { id: 5, name: 'Patricia Ferreira', email: 'patricia@company.com', role: 'Compliance Officer', department: 'Compliance', status: 'Active' },
  { id: 6, name: 'Stephen Mathews', email: 'stephen@company.com', role: 'Trainer', department: 'Training', status: 'Active' },
  { id: 7, name: 'Dipshi Jayaswal', email: 'dipshi@company.com', role: 'R&D / Innovation', department: 'R&D', status: 'Active' },
  { id: 8, name: 'Leon Dias', email: 'leon@company.com', role: 'R&D / Innovation', department: 'R&D', status: 'Active' },
  { id: 9, name: 'IT Operations', email: 'itops@company.com', role: 'IT Operations', department: 'IT', status: 'Active' },
])

const filteredUsers = computed(() => {
  if (!userSearchQuery.value) return allUsers.value
  const query = userSearchQuery.value.toLowerCase()
  return allUsers.value.filter(user => 
    user.name.toLowerCase().includes(query) ||
    user.email.toLowerCase().includes(query) ||
    user.role.toLowerCase().includes(query) ||
    user.department.toLowerCase().includes(query)
  )
})

onMounted(() => {
  if (store.state.user) {
    profile.name = store.state.user.name || ''
    profile.email = store.state.user.email || ''
    profile.department = store.state.user.department || ''
    profile.role = store.state.user.role || ''
  }
})

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const saveProfile = async () => {
  saving.value = true
  await new Promise(resolve => setTimeout(resolve, 1000))
  saving.value = false
  showSuccess.value = true
  setTimeout(() => { showSuccess.value = false }, 3000)
}

const changePassword = async () => {
  changingPassword.value = true
  await new Promise(resolve => setTimeout(resolve, 1000))
  changingPassword.value = false
  security.currentPassword = ''
  security.newPassword = ''
  security.confirmPassword = ''
  showSuccess.value = true
  setTimeout(() => { showSuccess.value = false }, 3000)
}

const savePreferences = async () => {
  saving.value = true
  await new Promise(resolve => setTimeout(resolve, 1000))
  saving.value = false
  showSuccess.value = true
  setTimeout(() => { showSuccess.value = false }, 3000)
}

const editUser = (user) => {
  alert(`Edit user: ${user.name}`)
}
</script>

