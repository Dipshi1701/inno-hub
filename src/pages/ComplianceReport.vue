<template>
  <div>
    
    <div class="mb-6">
      <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Report Compliance Issue</h2>
      <p class="text-sm text-slate-500">Report any compliance concerns, violations, or potential risks you've identified</p>
    </div>

    <div 
      v-if="submitted" 
      class="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl"
    >
      <div class="flex items-start gap-3">
        <img :src="CheckCircleIcon" alt="" class="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
        <div>
          <h3 class="font-semibold text-green-900 mb-1">Report Submitted Successfully</h3>
          <p class="text-sm text-green-700">Your compliance issue has been reported. Reference ID: <span class="font-mono font-semibold">{{ reportId }}</span></p>
          <p class="text-sm text-green-600 mt-2">The compliance team will review your report and follow up if needed.</p>
        </div>
      </div>
    </div>

    <form v-else @submit.prevent="submitReport" class="max-w-3xl">
      <div class="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
        <div>
          <h3 class="text-lg font-semibold text-slate-900 mb-4">Reporter Information</h3>
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">Name</label>
              <input 
                v-model="form.name"
                type="text" 
                required
                class="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] outline-none transition-all"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">Email</label>
              <input 
                v-model="form.email"
                type="email" 
                required
                class="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] outline-none transition-all"
                placeholder="your.email@company.com"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">Department</label>
              <input 
                v-model="form.department"
                type="text" 
                class="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] outline-none transition-all"
                placeholder="Your department"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">Date of Incident</label>
              <input 
                v-model="form.incidentDate"
                type="date" 
                required
                class="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] outline-none transition-all"
              />
            </div>
          </div>
        </div>

        <div class="border-t border-slate-200 pt-6">
          <div class="mb-6">
            <h3 class="text-lg font-semibold text-slate-900 mb-4">Issue Details</h3>
            
            <div class="mb-4">
              <label class="block text-sm font-medium text-slate-700 mb-2">Issue Type <span class="text-red-500">*</span></label>
              <select 
                v-model="form.issueType"
                required
                class="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] outline-none transition-all bg-white"
              >
                <option value="">Select issue type</option>
                <option value="Data Privacy">Data Privacy Violation</option>
                <option value="PHI/PII Exposure">PHI/PII Exposure</option>
                <option value="Unauthorized Access">Unauthorized Access</option>
                <option value="Policy Violation">Policy Violation</option>
                <option value="Tool Misuse">Tool Misuse</option>
                <option value="Security Breach">Security Breach</option>
                <option value="Regulatory Compliance">Regulatory Compliance Issue</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div class="mb-4">
              <label class="block text-sm font-medium text-slate-700 mb-2">Severity <span class="text-red-500">*</span></label>
              <div class="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  @click="form.severity = 'Low'"
                  :class="[
                    'px-4 py-3 rounded-lg border-2 transition-all',
                    form.severity === 'Low'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                  ]"
                >
                  <div class="font-medium">Low</div>
                  <div class="text-xs mt-1">Minor concern</div>
                </button>
                <button
                  type="button"
                  @click="form.severity = 'Medium'"
                  :class="[
                    'px-4 py-3 rounded-lg border-2 transition-all',
                    form.severity === 'Medium'
                      ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                  ]"
                >
                  <div class="font-medium">Medium</div>
                  <div class="text-xs mt-1">Moderate risk</div>
                </button>
                <button
                  type="button"
                  @click="form.severity = 'High'"
                  :class="[
                    'px-4 py-3 rounded-lg border-2 transition-all',
                    form.severity === 'High'
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                  ]"
                >
                  <div class="font-medium">High</div>
                  <div class="text-xs mt-1">Urgent issue</div>
                </button>
              </div>
            </div>

            <div class="mb-4">
              <label class="block text-sm font-medium text-slate-700 mb-2">Tool/System Involved</label>
              <input 
                v-model="form.toolInvolved"
                type="text" 
                class="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] outline-none transition-all"
                placeholder="e.g., GPT-4o Mini, Alpha RAG Search, etc."
              />
            </div>

            <div class="mb-4">
              <label class="block text-sm font-medium text-slate-700 mb-2">Description <span class="text-red-500">*</span></label>
              <textarea 
                v-model="form.description"
                required
                rows="5"
                class="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] outline-none transition-all resize-none"
                placeholder="Provide a detailed description of the compliance issue..."
              ></textarea>
              <p class="text-xs text-slate-500 mt-1">Include as much detail as possible: what happened, when, who was involved, and any relevant context.</p>
            </div>

            <div class="mb-4">
              <label class="block text-sm font-medium text-slate-700 mb-2">Impact</label>
              <textarea 
                v-model="form.impact"
                rows="3"
                class="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] outline-none transition-all resize-none"
                placeholder="Describe the potential or actual impact of this issue..."
              ></textarea>
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">Additional Information</label>
              <textarea 
                v-model="form.additionalInfo"
                rows="3"
                class="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] outline-none transition-all resize-none"
                placeholder="Any additional details, screenshots references, or supporting information..."
              ></textarea>
            </div>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-3 pt-6 border-t border-slate-200">
          <button
            type="submit"
            :disabled="submitting"
            class="flex-1 px-6 py-3 bg-[#367AFF] text-white font-medium rounded-lg hover:bg-[#367AFF]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <img v-if="submitting" :src="SpinnerIcon" alt="" class="animate-spin h-5 w-5" />
            <span>{{ submitting ? 'Submitting...' : 'Submit Report' }}</span>
          </button>
          <button
            type="button"
            @click="resetForm"
            class="px-6 py-3 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors"
          >
            Clear Form
          </button>
        </div>
      </div>

      <div class="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <div class="flex items-start gap-3">
          <img :src="InfoCircleIcon" alt="" class="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div class="text-sm text-blue-800">
            <p class="font-medium mb-1">Important Information</p>
            <ul class="list-disc list-inside space-y-1 text-blue-700">
              <li>All reports are confidential and will be reviewed by the compliance team</li>
              <li>You may be contacted for additional information during the review process</li>
            </ul>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import store from '@/store/store'
import CheckCircleIcon from '@/assets/icons/check-circle.svg'
import SpinnerIcon from '@/assets/icons/spinner.svg'
import InfoCircleIcon from '@/assets/icons/info-circle.svg'

const submitted = ref(false)
const submitting = ref(false)
const reportId = ref('')

const form = reactive({
  name: '',
  email: '',
  department: '',
  incidentDate: '',
  issueType: '',
  severity: '',
  toolInvolved: '',
  description: '',
  impact: '',
  additionalInfo: ''
})

onMounted(() => {
  if (store.state.user) {
    form.name = store.state.user.name || ''
    form.email = store.state.user.email || ''
  }
  
  const today = new Date().toISOString().split('T')[0]
  form.incidentDate = today
})

const generateReportId = () => {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `COMP-${timestamp}-${random}`
}

const submitReport = async () => {
  submitting.value = true
  
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  reportId.value = generateReportId()
  submitted.value = true
  submitting.value = false
  
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const resetForm = () => {
  Object.assign(form, {
    name: store.state.user?.name || '',
    email: store.state.user?.email || '',
    department: '',
    incidentDate: new Date().toISOString().split('T')[0],
    issueType: '',
    severity: '',
    toolInvolved: '',
    description: '',
    impact: '',
    additionalInfo: ''
  })
  submitted.value = false
  reportId.value = ''
}
</script>

