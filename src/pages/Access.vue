<template>
  <div>
    <div class="mb-6">
      <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">Request Access / Submit Idea</h2>
      <p class="text-sm text-slate-500">Request access to tools or submit new ideas for review</p>
    </div>

    <div 
      v-if="submitted" 
      class="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl"
    >
      <div class="flex items-start gap-3">
        <img :src="CheckCircleIcon" alt="" class="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
        <div>
          <h3 class="font-semibold text-green-900 mb-1">Request Submitted Successfully</h3>
          <p class="text-sm text-green-700">Your request has been submitted. Reference ID: <span class="font-mono font-semibold">{{ requestId }}</span></p>
          <p class="text-sm text-green-600 mt-2">You will be notified once your request is reviewed.</p>
        </div>
      </div>
    </div>

    <form v-else @submit.prevent="submit" class="max-w-2xl">
      <div class="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">Request Type <span class="text-red-500">*</span></label>
          <div class="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              @click="req.requestType = 'Access'"
              :class="[
                'px-4 py-3 rounded-xl border-2 transition-all text-left',
                req.requestType === 'Access'
                  ? 'border-[#367AFF] bg-[#367AFF]/10 text-[#367AFF]'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
              ]"
            >
              <div class="font-medium">Request Access</div>
              <div class="text-xs mt-1 text-slate-500">Request access to existing tools</div>
            </button>
            <button
              type="button"
              @click="req.requestType = 'Idea'"
              :class="[
                'px-4 py-3 rounded-xl border-2 transition-all text-left',
                req.requestType === 'Idea'
                  ? 'border-[#367AFF] bg-[#367AFF]/10 text-[#367AFF]'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
              ]"
            >
              <div class="font-medium">Submit Idea</div>
              <div class="text-xs mt-1 text-slate-500">Propose a new tool or feature</div>
            </button>
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">
            {{ req.requestType === 'Access' ? 'Tool Name' : 'Idea Name' }} <span class="text-red-500">*</span>
          </label>
          <input 
            v-model="req.toolName" 
            type="text"
            required
            :placeholder="req.requestType === 'Access' ? 'Enter the name of the tool you want access to' : 'Enter a name for your idea'"
            class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all" 
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">Data Types Involved</label>
          <input 
            v-model="req.dataTypes" 
            type="text"
            placeholder="e.g., PII, HIPAA, GDPR, PHI, etc."
            class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all" 
          />
          <p class="text-xs text-slate-500 mt-1">Specify what types of data will be used with this tool or idea</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">Business Justification <span class="text-red-500">*</span></label>
          <textarea 
            v-model="req.reason" 
            rows="5"
            required
            placeholder="Explain the business need, expected outcomes, and how this will benefit your work..."
            class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all resize-none" 
          ></textarea>
          <p class="text-xs text-slate-500 mt-1">Provide a detailed explanation of why you need access or why this idea should be considered</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">Priority</label>
          <select
            v-model="req.priority"
            class="w-full px-4 py-2.5 text-sm font-medium bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] cursor-pointer appearance-none pr-10"
          >
            <option value="Low">Low - Can wait</option>
            <option value="Medium">Medium - Needed soon</option>
            <option value="High">High - Urgent need</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">Additional Information</label>
          <textarea 
            v-model="req.additionalInfo" 
            rows="3"
            placeholder="Any additional details, use cases, or supporting information..."
            class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all resize-none" 
          ></textarea>
        </div>

        <div class="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-200">
          <button
            type="submit"
            :disabled="submitting || !req.requestType"
            class="flex-1 px-6 py-3 bg-[#367AFF] text-white font-medium rounded-xl hover:bg-[#367AFF]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <img v-if="submitting" :src="SpinnerIcon" alt="" class="animate-spin h-5 w-5" />
            <span>{{ submitting ? 'Submitting...' : 'Submit Request' }}</span>
          </button>
          <button
            type="button"
            @click="resetForm"
            class="px-6 py-3 border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors"
          >
            Clear Form
          </button>
        </div>
      </div>

      <div class="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <div class="flex items-start gap-3">
          <img :src="InfoCircleIcon" alt="" class="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div class="text-sm text-blue-800">
            <p class="font-medium mb-1">Request Process</p>
            <ul class="list-disc list-inside space-y-1 text-blue-700">
              <li>All requests are reviewed by the appropriate team members</li>
              <li>You will receive a notification once your request is approved or requires additional information</li>
              <li>Typical review time is 2-5 business days</li>
              <li>For urgent requests, please contact your manager directly</li>
            </ul>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import store from '@/store/store'
import CheckCircleIcon from '@/assets/icons/check-circle.svg'
import SpinnerIcon from '@/assets/icons/spinner.svg'
import InfoCircleIcon from '@/assets/icons/info-circle.svg'

const submitted = ref(false)
const submitting = ref(false)
const requestId = ref('')

const req = reactive({
  requestType: 'Access',
  toolName: '',
  dataTypes: '',
  reason: '',
  priority: 'Medium',
  additionalInfo: ''
})

const generateRequestId = () => {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `REQ-${timestamp}-${random}`
}

const submit = async () => {
  if (!req.requestType || !req.toolName || !req.reason) {
    return
  }

  submitting.value = true
  
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  requestId.value = generateRequestId()
  submitted.value = true
  submitting.value = false
  
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const resetForm = () => {
  Object.assign(req, {
    requestType: 'Access',
    toolName: '',
    dataTypes: '',
    reason: '',
    priority: 'Medium',
    additionalInfo: ''
  })
  submitted.value = false
  requestId.value = ''
}
</script>
