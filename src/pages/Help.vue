<template>
  <div>
    <div class="mb-6">
      <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">Help & Support</h2>
      <p class="text-sm text-slate-500">Find answers to common questions and get support</p>
    </div>

    <div class="grid md:grid-cols-2 gap-6 mb-6">
      <div class="bg-white rounded-xl border border-slate-200 p-6">
        <h3 class="text-lg font-semibold text-slate-900 mb-4">Quick Links</h3>
        <div class="space-y-3">
          <a 
            href="#faq"
            @click.prevent="scrollToSection('faq')"
            class="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-[#367AFF] hover:bg-[#367AFF]/5 transition-all group"
          >
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-[#367AFF] transition-colors">
                <img :src="InfoCircleIcon" alt="" class="w-5 h-5 text-slate-600 group-hover:text-white" />
              </div>
              <div>
                <p class="text-sm font-medium text-slate-900">Frequently Asked Questions</p>
                <p class="text-xs text-slate-500">Common questions and answers</p>
              </div>
            </div>
            <img :src="ArrowRightIcon" alt="" class="w-5 h-5 text-slate-400 group-hover:text-[#367AFF]" />
          </a>
          <a 
            href="#contact"
            @click.prevent="scrollToSection('contact')"
            class="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-[#367AFF] hover:bg-[#367AFF]/5 transition-all group"
          >
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-[#367AFF] transition-colors">
                <img :src="UserIcon" alt="" class="w-5 h-5 text-slate-600 group-hover:text-white" />
              </div>
              <div>
                <p class="text-sm font-medium text-slate-900">Contact Support</p>
                <p class="text-xs text-slate-500">Get in touch with our team</p>
              </div>
            </div>
            <img :src="ArrowRightIcon" alt="" class="w-5 h-5 text-slate-400 group-hover:text-[#367AFF]" />
          </a>
          <a 
            href="#resources"
            @click.prevent="scrollToSection('resources')"
            class="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-[#367AFF] hover:bg-[#367AFF]/5 transition-all group"
          >
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-[#367AFF] transition-colors">
                <img :src="HelpIcon" alt="" class="w-5 h-5 text-slate-600 group-hover:text-white" />
              </div>
              <div>
                <p class="text-sm font-medium text-slate-900">Resources & Documentation</p>
                <p class="text-xs text-slate-500">Guides and tutorials</p>
              </div>
            </div>
            <img :src="ArrowRightIcon" alt="" class="w-5 h-5 text-slate-400 group-hover:text-[#367AFF]" />
          </a>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 p-6">
        <h3 class="text-lg font-semibold text-slate-900 mb-4">Need Immediate Help?</h3>
        <div class="space-y-4">
          <div class="p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <div class="flex items-start gap-3">
              <img :src="InfoCircleIcon" alt="" class="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <p class="text-sm font-medium text-blue-900 mb-1">Support Hours</p>
                <p class="text-xs text-blue-700">Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                <p class="text-xs text-blue-700">Weekend: Emergency support only</p>
              </div>
            </div>
          </div>
          <div class="space-y-2">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                <img :src="MailIcon" alt="" class="w-4 h-4 text-slate-600" />
              </div>
              <div>
                <p class="text-xs text-slate-500">Email</p>
                <a href="mailto:support@alphanumeric.ai" class="text-sm font-medium text-[#367AFF] hover:underline">support@alphanumeric.ai</a>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                <img :src="MessageIcon" alt="" class="w-4 h-4 text-slate-600" />
              </div>
              <div>
                <p class="text-xs text-slate-500">Chat</p>
                <button class="text-sm font-medium text-[#367AFF] hover:underline">Start Live Chat</button>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                <img :src="PhoneIcon" alt="" class="w-4 h-4 text-slate-600" />
              </div>
              <div>
                <p class="text-xs text-slate-500">Phone</p>
                <a href="tel:+1-800-123-4567" class="text-sm font-medium text-[#367AFF] hover:underline">+1 (800) 123-4567</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div id="faq" class="bg-white rounded-xl border border-slate-200 p-6 mb-6">
      <h3 class="text-lg font-semibold text-slate-900 mb-4">Frequently Asked Questions</h3>
      <div class="space-y-4">
        <div 
          v-for="(faq, index) in faqs" 
          :key="index"
          class="border-b border-slate-100 last:border-0 pb-4 last:pb-0"
        >
          <button
            @click="toggleFaq(index)"
            class="w-full text-left flex items-center justify-between gap-4"
          >
            <h4 class="text-sm font-medium text-slate-900">{{ faq.question }}</h4>
            <img 
              :src="ChevronDownIcon" 
              alt="" 
              :class="['w-5 h-5 text-slate-400 transition-transform', openFaqs.includes(index) ? 'rotate-180' : '']" 
            />
          </button>
          <div 
            v-if="openFaqs.includes(index)"
            class="mt-3 text-sm text-slate-600 leading-relaxed"
          >
            {{ faq.answer }}
          </div>
        </div>
      </div>
    </div>

    <div id="resources" class="bg-white rounded-xl border border-slate-200 p-6">
      <h3 class="text-lg font-semibold text-slate-900 mb-4">Resources & Documentation</h3>
      <div class="grid sm:grid-cols-2 gap-4">
        <a 
          v-for="resource in resources"
          :key="resource.title"
          :href="resource.link"
          target="_blank"
          class="p-4 rounded-xl border border-slate-200 hover:border-[#367AFF] hover:bg-[#367AFF]/5 transition-all group"
        >
          <div class="flex items-start gap-3">
            <div class="w-10 h-10 rounded-lg bg-slate-100 group-hover:bg-[#367AFF] flex items-center justify-center transition-colors">
              <img :src="resource.icon" alt="" class="w-5 h-5 opacity-60 group-hover:opacity-100 group-hover:brightness-0 group-hover:invert transition-all" />
            </div>
            <div class="flex-1">
              <h4 class="text-sm font-medium text-slate-900 mb-1 group-hover:text-[#367AFF]">{{ resource.title }}</h4>
              <p class="text-xs text-slate-500">{{ resource.description }}</p>
            </div>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import InfoCircleIcon from '@/assets/icons/info-circle.svg'
import UserIcon from '@/assets/icons/user.svg'
import HelpIcon from '@/assets/icons/help.svg'
import ChevronDownIcon from '@/assets/icons/chevron-down.svg'
import ArrowRightIcon from '@/assets/icons/arrow-right.svg'
import BookIcon from '@/assets/icons/book.svg'
import WrenchIcon from '@/assets/icons/wrench.svg'
import VideoIcon from '@/assets/icons/video.svg'
import StarIcon from '@/assets/icons/star.svg'
import LockIcon from '@/assets/icons/lock.svg'
import DocumentIcon from '@/assets/icons/document.svg'
import MailIcon from '@/assets/icons/mail.svg'
import MessageIcon from '@/assets/icons/message.svg'
import PhoneIcon from '@/assets/icons/phone.svg'

const openFaqs = ref([])

const toggleFaq = (index) => {
  const idx = openFaqs.value.indexOf(index)
  if (idx > -1) {
    openFaqs.value.splice(idx, 1)
  } else {
    openFaqs.value.push(index)
  }
}

const scrollToSection = (id) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const faqs = [
  {
    question: 'How do I request access to a new tool?',
    answer: 'Navigate to the "Request Access" page from the sidebar menu. Fill out the form with the tool name, business justification, and any relevant data types. Your request will be reviewed by the appropriate team members within 2-5 business days.'
  }
]

const resources = [
  {
    title: 'User Guide',
    description: 'Complete guide to using the platform',
    icon: BookIcon,
    link: '#'
  },
  {
    title: 'API Documentation',
    description: 'Technical documentation for developers',
    icon: WrenchIcon,
    link: '#'
  },
  {
    title: 'Video Tutorials',
    description: 'Step-by-step video guides',
    icon: VideoIcon,
    link: '#'
  },
  {
    title: 'Best Practices',
    description: 'Recommended practices and guidelines',
    icon: StarIcon,
    link: '#'
  },
  {
    title: 'Security Guidelines',
    description: 'Security and compliance guidelines',
    icon: LockIcon,
    link: '#'
  },
  {
    title: 'Release Notes',
    description: 'Latest updates and new features',
    icon: DocumentIcon,
    link: '#'
  }
]
</script>

