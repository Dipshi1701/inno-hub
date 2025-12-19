<template>
  <div>
    <div class="mb-6">
      <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">Compliance</h2>
      <p class="text-sm text-slate-500">Monitor compliance status and audit trails</p>
    </div>

    <div class="flex gap-2 mb-6 border-b border-slate-200">
      <button 
        @click="tab='audits'" 
        :disabled="readOnly" 
        :class="[
          'px-4 py-2.5 text-sm font-medium rounded-t-lg transition-all relative',
          tab==='audits' 
            ? 'bg-white text-[#367AFF] border-b-2 border-[#367AFF]' 
            : 'text-slate-600 hover:text-slate-900',
          readOnly && 'opacity-50 cursor-not-allowed'
        ]"
      >
        Audit & Flags
        <span v-if="!readOnly && flagged.length > 0" class="ml-2 px-2 py-0.5 text-xs font-semibold rounded-full bg-red-100 text-red-700">
          {{ flagged.length }}
        </span>
      </button>
      <button 
        @click="tab='kb'" 
        :class="[
          'px-4 py-2.5 text-sm font-medium rounded-t-lg transition-all',
          tab==='kb' 
            ? 'bg-white text-[#367AFF] border-b-2 border-[#367AFF]' 
            : 'text-slate-600 hover:text-slate-900'
        ]"
      >
        Knowledge Base
      </button>
    </div>

    <div v-if="tab==='audits' && !readOnly">
      <div class="mb-6 flex flex-col sm:flex-row gap-4">
        <div class="relative flex-1">
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search audits and flags..." 
            class="w-full px-4 py-2.5 pl-10 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all" 
          />
          <img :src="SearchIcon" alt="" class="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
        </div>
        <div class="relative">
          <select
            v-model="severityFilter"
            class="px-4 py-2.5 text-sm font-medium bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] cursor-pointer appearance-none pr-10"
          >
            <option value="">All Severities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <img :src="ChevronDownIcon" alt="" class="w-5 h-5 absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none" />
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-6">
        <div class="bg-white rounded-xl border border-slate-200 p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <img :src="FileTextIcon" alt="" class="w-5 h-5 text-slate-600" />
              Audit Trails
            </h3>
            <span class="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
              {{ filteredAudits.length }}
            </span>
          </div>
          <div v-if="filteredAudits.length === 0" class="text-center py-8">
            <img :src="EmptyStateIcon" alt="" class="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p class="text-sm text-slate-500">No audit trails found</p>
          </div>
          <div v-else class="space-y-3">
            <div 
              v-for="a in filteredAudits" 
              :key="a.id" 
              class="bg-slate-50 rounded-xl p-4 border border-slate-200 hover:border-[#367AFF]/30 hover:shadow-sm transition-all"
            >
              <div class="flex items-start justify-between gap-3">
                <div class="flex-1 min-w-0">
                  <div class="font-medium text-slate-900 mb-1">{{ a.tool }}</div>
                  <div class="text-sm text-slate-600 mb-2">{{ a.event }}</div>
                  <div class="flex items-center gap-2 text-xs text-slate-500">
                    <img :src="ClockIcon" alt="" class="w-4 h-4" />
                    <span>{{ formatDate(a.date) }}</span>
                    <span class="text-slate-300">•</span>
                    <span>By {{ a.by }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200 p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <img :src="AlertCircleIcon" alt="" class="w-5 h-5 text-slate-600" />
              Flagged Tools
            </h3>
            <span v-if="filteredFlagged.length > 0" class="text-xs px-2.5 py-1 rounded-full bg-red-100 text-red-700 font-medium">
              {{ filteredFlagged.length }} {{ filteredFlagged.length === 1 ? 'flag' : 'flags' }}
            </span>
          </div>
          <div v-if="filteredFlagged.length === 0" class="text-center py-8">
            <img :src="CheckCircleIcon" alt="" class="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p class="text-sm text-slate-500">No flagged tools</p>
          </div>
          <div v-else class="space-y-3">
            <div 
              v-for="f in filteredFlagged" 
              :key="f.id" 
              class="bg-slate-50 rounded-xl p-4 border border-slate-200 hover:border-[#367AFF]/30 hover:shadow-sm transition-all"
            >
              <div class="flex items-start justify-between gap-3">
                <div class="flex-1 min-w-0">
                  <div class="font-medium text-slate-900 mb-1">{{ f.tool }}</div>
                  <div class="text-sm text-slate-600 mb-2">Reason: {{ f.reason }}</div>
                  <div 
                    class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                    :class="{
                      'bg-red-100 text-red-800 border border-red-200': f.severity==='High',
                      'bg-yellow-100 text-yellow-800 border border-yellow-200': f.severity==='Medium',
                      'bg-blue-100 text-blue-800 border border-blue-200': f.severity==='Low'
                    }"
                  >
                    <span class="w-1.5 h-1.5 rounded-full" :class="{
                      'bg-red-600': f.severity==='High',
                      'bg-yellow-600': f.severity==='Medium',
                      'bg-blue-600': f.severity==='Low'
                    }"></span>
                    {{ f.severity }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="readOnly && tab==='audits'" class="bg-white rounded-xl border border-slate-200 p-8 text-center">
      <img :src="LockIcon" alt="" class="w-16 h-16 mx-auto mb-4 opacity-30" />
      <h3 class="text-lg font-semibold text-slate-900 mb-2">Access Restricted</h3>
      <p class="text-sm text-slate-500">You don't have permission to view audit trails and flagged tools.</p>
      <p class="text-sm text-slate-500 mt-1">Please contact your Compliance Officer or Administrator for access.</p>
    </div>

    <div v-if="tab==='kb'" class="space-y-6">
      <div class="grid md:grid-cols-2 gap-6">
        <div class="bg-white rounded-xl border border-slate-200 p-6">
          <h3 class="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <img :src="CheckCircleIcon" alt="" class="w-5 h-5 text-green-600" />
            Do's
          </h3>
          <ul class="space-y-2">
            <li v-for="(item, index) in kb.dos" :key="index" class="flex items-start gap-3 text-sm text-slate-700">
              <span class="text-green-600 font-bold mt-0.5">✓</span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
        <div class="bg-white rounded-xl border border-slate-200 p-6">
          <h3 class="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <img :src="XIcon" alt="" class="w-5 h-5 text-red-600" />
            Don'ts
          </h3>
          <ul class="space-y-2">
            <li v-for="(item, index) in kb.donts" :key="index" class="flex items-start gap-3 text-sm text-slate-700">
              <span class="text-red-600 font-bold mt-0.5">✗</span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-6">
        <div class="bg-white rounded-xl border border-slate-200 p-6">
          <h3 class="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <img :src="CheckIcon" alt="" class="w-5 h-5 text-green-600" />
            Approved Data Types
          </h3>
          <ul class="space-y-2">
            <li v-for="(item, index) in kb.approvedData" :key="index" class="flex items-start gap-3 text-sm text-slate-700">
              <span class="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0"></span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
        <div class="bg-white rounded-xl border border-slate-200 p-6">
          <h3 class="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <img :src="AlertCircleIcon" alt="" class="w-5 h-5 text-red-600" />
            Non‑compliant Data
          </h3>
          <ul class="space-y-2">
            <li v-for="(item, index) in kb.nonCompliantData" :key="index" class="flex items-start gap-3 text-sm text-slate-700">
              <span class="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0"></span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 p-6">
        <h3 class="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <img :src="FileTextIcon" alt="" class="w-5 h-5 text-slate-600" />
          Prompt Examples (Compliant vs Non‑compliant)
        </h3>
        <div class="space-y-4">
          <div v-for="(p, index) in kb.prompts" :key="index" class="grid md:grid-cols-2 gap-4">
            <div class="bg-green-50 border border-green-200 rounded-xl p-4">
              <div class="flex items-center gap-2 mb-2">
                <img :src="CheckCircleIcon" alt="" class="w-4 h-4 text-green-600" />
                <span class="text-sm font-semibold text-green-900">Compliant</span>
              </div>
              <p class="text-sm text-green-800">{{ p.good }}</p>
            </div>
            <div class="bg-red-50 border border-red-200 rounded-xl p-4">
              <div class="flex items-center gap-2 mb-2">
                <img :src="XIcon" alt="" class="w-4 h-4 text-red-600" />
                <span class="text-sm font-semibold text-red-900">Non‑compliant</span>
              </div>
              <p class="text-sm text-red-800">{{ p.bad }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 p-6">
        <h3 class="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <img :src="AlertCircleIcon" alt="" class="w-5 h-5 text-slate-600" />
          Case Studies (Risk Flags)
        </h3>
        <div class="space-y-3">
          <div 
            v-for="(c, index) in kb.cases" 
            :key="index" 
            class="bg-slate-50 border border-slate-200 rounded-xl p-4 hover:border-[#367AFF]/30 transition-all"
          >
            <div class="font-medium text-slate-900 mb-1">{{ c.title }}</div>
            <div class="text-sm text-slate-600">{{ c.note }}</div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 p-6">
        <h3 class="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <img :src="HelpIcon" alt="" class="w-5 h-5 text-slate-600" />
          Quick Decision Tree — "Is this input safe?"
        </h3>
        <ol class="space-y-3">
          <li v-for="(step, index) in kb.decisionTree" :key="index" class="flex items-start gap-3 text-sm text-slate-700">
            <span class="flex-shrink-0 w-6 h-6 rounded-full bg-[#367AFF]/10 text-[#367AFF] font-semibold flex items-center justify-center text-xs">
              {{ index + 1 }}
            </span>
            <span class="pt-0.5">{{ step }}</span>
          </li>
        </ol>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import store from '@/store/store'
import { DB } from '@/data/db'
import SearchIcon from '@/assets/icons/search.svg'
import ChevronDownIcon from '@/assets/icons/chevron-down.svg'
import FileTextIcon from '@/assets/icons/document.svg'
import AlertCircleIcon from '@/assets/icons/info-circle.svg'
import CheckCircleIcon from '@/assets/icons/check-circle.svg'
import CheckIcon from '@/assets/icons/check.svg'
import XIcon from '@/assets/icons/x.svg'
import ClockIcon from '@/assets/icons/clock.svg'
import LockIcon from '@/assets/icons/lock.svg'
import HelpIcon from '@/assets/icons/help.svg'
import EmptyStateIcon from '@/assets/icons/empty-state.svg'

const tab = ref('audits')
const searchQuery = ref('')
const severityFilter = ref('')
const readOnly = !['Compliance Officer','Admin','IT Operations'].includes(store.state.user?.role)

if (readOnly) tab.value = 'kb'

const audits = DB.auditTrails
const flagged = DB.flagged

const filteredAudits = computed(() => {
  let result = audits
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(a => 
      a.tool.toLowerCase().includes(query) || 
      a.event.toLowerCase().includes(query) ||
      a.by.toLowerCase().includes(query)
    )
  }
  return result
})

const filteredFlagged = computed(() => {
  let result = flagged
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(f => 
      f.tool.toLowerCase().includes(query) || 
      f.reason.toLowerCase().includes(query)
    )
  }
  if (severityFilter.value) {
    result = result.filter(f => f.severity === severityFilter.value)
  }
  return result
})

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

const kb = {
  dos: [
    'Use approved tools for client-facing outputs.',
    'Cite sources when using RAG outputs.',
    'Redact PII/PHI before uploading content.',
    'Log model/version and dataset lineage for decisions.'
  ],
  donts: [
    'Do not paste raw patient identifiers.',
    'Do not use non‑approved models for client deliverables.',
    'Do not store prompts or outputs with PHI in unsecured apps.',
    'Do not export training data outside approved repositories.'
  ],
  approvedData: [
    'Structured KPIs without identifiers',
    'Anonymized / de‑identified patient data',
    'Public regulatory texts (FDA/EMA)',
    'Internal SOPs with proper access'
  ],
  nonCompliantData: [
    'Full names of trial participants',
    'Exact dates of birth / addresses',
    'Unredacted medical record numbers',
    'Unapproved vendor data extracts'
  ],
  prompts: [
    { good:'Summarize these de‑identified AE notes and cite each source.', bad:'Summarize this patient record: Jane Doe, 1979‑02‑12, MRN 41234.' },
    { good:'Generate a training outline using only the attached SOP v3.2.', bad:'Write a policy using anything you find on the web.' },
    { good:'Classify these tickets for routing — output only labels.', bad:'Open these attachments and email me anything confidential.' }
  ],
  cases: [
    { title:'Ticket Classifier flagged', note:'Model saw free‑text with emails + phone numbers. Mitigation: regex redaction + allow‑list outputs.' },
    { title:'RAG hallucination risk', note:'Answer cited a blog. Mitigation: restrict to approved corpus + confidence threshold.' }
  ],
  decisionTree: [
    'Is the input de‑identified? If NO → STOP & redact.',
    'Is the tool Approved/In Review for this use? If NO → submit Access request.',
    'Are outputs client‑facing? If YES → include citations & reviewer sign‑off.',
    'Store logs & evidence in approved repository.'
  ]
}
</script>
