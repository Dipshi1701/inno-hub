<template>
  <div class="space-y-6 sm:space-y-8">
    <section class="glass p-4 sm:p-6 md:p-8">
      <div class="flex items-start justify-between gap-4 sm:gap-6 flex-col md:flex-row">
        <div>
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">AI Innovation Hub (AlphaOne)</h1>
          <p class="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">Single point of entry for AI tools, demos, compliance and access. Goal: make AI resources easy to discover, safe to use, and aligned with business & compliance needs.</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full md:w-auto">
          <div class="text-center">
            <div class="text-2xl font-semibold">60%</div>
            <div class="text-xs text-slate-500">Managers using ChatGPT</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-semibold">44.4%</div>
            <div class="text-xs text-slate-500">Use MS Copilot</div>
          </div>
          <div class="text-center">
            <div class="text-2xl font-semibold">53%</div>
            <div class="text-xs text-slate-500">Need more compliance training</div>
          </div>
        </div>
      </div>
    </section>

    <section class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      <router-link v-for="c in cards" :key="c.title" :to="c.to" v-slot="{ navigate }">
        <div :class="['p-4 sm:p-6 rounded-2xl border border-slate-200 bg-white shadow-sm transition', can(c.to) ? 'hover:bg-slate-50 cursor-pointer' : 'opacity-50 cursor-not-allowed']" @click="can(c.to) && navigate()">
          <div class="text-primary-color mb-1 font-semibold text-sm sm:text-base">{{ c.title }}</div>
          <div class="text-slate-600 text-xs sm:text-sm">{{ c.desc }}</div>
        </div>
      </router-link>
    </section>

    <section class="grid lg:grid-cols-2 gap-4 sm:gap-6">
      <div class="glass p-4 sm:p-6">
        <h3 class="text-base sm:text-lg font-semibold mb-3">Automated Compliance Checkpoints</h3>
        <ul class="list-disc list-inside text-xs sm:text-sm text-slate-700 space-y-1">
          <li>Tool Intake Form is mandatory for all new tools</li>
          <li>Review: Data handling (PII, HIPAA, GDPR), licensing, bias/hallucination risk</li>
          <li>Explainability test & security posture assessment (API/integrations)</li>
        </ul>
      </div>
      <div class="glass p-4 sm:p-6">
        <h3 class="text-base sm:text-lg font-semibold mb-3">Role Highlights</h3>
        <div class="grid sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
          <div class="border border-slate-200 rounded-xl p-3"><div class="font-medium">Basic User</div><div class="text-slate-600">Approved tools only</div></div>
          <div class="border border-slate-200 rounded-xl p-3"><div class="font-medium">Manager</div><div class="text-slate-600">Approved + In Review</div></div>
          <div class="border border-slate-200 rounded-xl p-3"><div class="font-medium">Admin</div><div class="text-slate-600">Full visibility incl. Restricted</div></div>
          <div class="border border-slate-200 rounded-xl p-3"><div class="font-medium">Compliance Officer</div><div class="text-slate-600">Audit trails, flagged tools, risk reports</div></div>
          <div class="border border-slate-200 rounded-xl p-3"><div class="font-medium">Trainer / Enablement</div><div class="text-slate-600">Approved + Sandbox demos</div></div>
          <div class="border border-slate-200 rounded-xl p-3"><div class="font-medium">R&D / Innovation</div><div class="text-slate-600">Experimental + Internal Only</div></div>
          <div class="border border-slate-200 rounded-xl p-3"><div class="font-medium">IT Operations</div><div class="text-slate-600">Integration, security, licensing</div></div>
        </div>
      </div>
    </section>

    <section class="glass p-4 sm:p-6">
      <h3 class="text-base sm:text-lg font-semibold mb-3">Timeline (Aug 2025 → Jan 2026)</h3>
      <div class="grid md:grid-cols-3 gap-3 sm:gap-4 text-xs sm:text-sm">
        <div class="border border-slate-200 rounded-xl p-3"><div class="font-medium">Phase 1 — Discovery & Design</div><div class="text-slate-600">Aug 5 – Aug 31: finalize categories, map current capabilities, initial compliance alignment</div></div>
        <div class="border border-slate-200 rounded-xl p-3"><div class="font-medium">Phase 2 — MVP Development</div><div class="text-slate-600">Sep 1 – Oct 15: build frontend, live tools, status, basic RBAC, FAQs</div></div>
        <div class="border border-slate-200 rounded-xl p-3"><div class="font-medium">Phase 3 — Demo & Access</div><div class="text-slate-600">Oct 16 – Nov 15: embed demos, access flows, submit idea, AI search</div></div>
        <div class="border border-slate-200 rounded-xl p-3"><div class="font-medium">Phase 4 — Compliance & Training</div><div class="text-slate-600">Nov 16 – Dec 15: finalize labels, usage guidelines, training content, QA</div></div>
        <div class="border border-slate-200 rounded-xl p-3"><div class="font-medium">Phase 5 — Launch & Feedback</div><div class="text-slate-600">Dec 16 – Jan 31: soft launch, training, collect feedback & metrics</div></div>
      </div>
    </section>
  </div>
</template>

<script setup>
import store from '@/store/store'

const cards = [
  { title:'AI Tools', desc:'Curated internal & vendor tools with compliance tags', to:'/tools' },
  { title:'Demos', desc:'Interactive pharma use-cases with guardrails', to:'/demos' },
  { title:'Compliance', desc:'Audit trails, flagged tools, risk reports + KB', to:'/compliance' },
  { title:'Training', desc:'Role-based learning paths & sandbox demos', to:'/training' },
  { title:'Request Access', desc:'Access requests and idea submission', to:'/access' },
]
function can(path){
  const nameMap = { '/tools':'Tools','/demos':'Demos','/compliance':'Compliance','/training':'Training','/access':'Access' }
  const n = nameMap[path]
  return n ? store.canAccess(n) : true
}
</script>
