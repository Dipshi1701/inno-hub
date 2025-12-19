<template>
  <div>
    <div class="mb-6">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">Training</h2>
          <p class="text-sm text-slate-500">Access training courses and resources</p>
        </div>
        <div class="flex items-center gap-3 w-full sm:w-auto">
          <div class="relative flex-1 sm:flex-initial sm:min-w-[300px]">
            <input 
              v-model="searchQuery"
              type="text"
              placeholder="Search courses..." 
              class="w-full px-4 py-2.5 pl-10 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all" 
            />
            <img :src="SearchIcon" alt="" class="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
          </div>
          <div class="relative">
            <select
              v-model="statusFilter"
              class="px-4 py-2.5 text-sm font-medium bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] cursor-pointer appearance-none pr-10"
            >
              <option value="">All Status</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Not Started">Not Started</option>
            </select>
            <img :src="ChevronDownIcon" alt="" class="w-5 h-5 absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>

    <div class="grid gap-4 sm:gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="course in filteredCourses"
          :key="course.id"
          class="group relative overflow-hidden rounded-2xl shadow-lg bg-slate-900 text-white cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
        >
          <div
            class="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
            :style="{ backgroundImage: `url(${course.image})` }"
          >
            <div class="absolute inset-0 backdrop-blur-sm"></div>
          </div>

          <div class="absolute inset-0 bg-black/60"></div>

          <div
            class="relative z-10 p-5 sm:p-6 flex flex-col justify-between min-h-[180px] sm:min-h-[200px] md:min-h-[220px]"
          >
            <div>
              <p class="text-xs sm:text-sm font-medium text-green-500 mb-2 sm:mb-3">
                {{ course.status }}
              </p>
              
              <h3 class="text-lg sm:text-xl md:text-2xl font-semibold leading-tight mb-2 sm:mb-3">
                {{ course.title }}
              </h3>
              
              <p class="text-xs sm:text-sm text-white/90 leading-relaxed line-clamp-2 sm:line-clamp-3">
                {{ course.subtitle }}
              </p>
            </div>

            <div class="mt-4 sm:mt-5 flex items-end justify-between">
              <div class="flex-1 min-w-0">
                <p class="text-xs sm:text-sm font-medium text-white mb-1">
                  Next Class: {{ course.nextClass }}
                </p>
                <p v-if="course.notifications > 0" class="text-xs sm:text-sm text-white">
                  {{ course.notifications }} new notification<span v-if="course.notifications > 1">s</span>!
                </p>
              </div>

              <button
                @click="goToCourse(course.id)"
                class="ml-3 sm:ml-4 flex-shrink-0 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/90 text-slate-900 hover:bg-white transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label="Open course"
              >
                <img
                  :src="arrowRightIcon"
                  alt="Open course"
                  class="h-4 w-4 sm:h-5 sm:w-5"
                />
              </button>
            </div>
          </div>
        </article>
      </div>

      <div v-if="filteredCourses.length === 0" class="text-center py-12">
        <p class="text-gray-500 text-lg">No courses found matching your filters.</p>
      </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { DB } from '@/data/db'
import arrowRightIcon from '../assets/icons/arrow-right.svg'
import SearchIcon from '../assets/icons/search.svg'
import ChevronDownIcon from '../assets/icons/chevron-down.svg'

const router = useRouter()
const searchQuery = ref('')
const statusFilter = ref('')

const goToCourse = (courseId) => {
  router.push(`/training/course/${courseId}`)
}

// Use DB.courses if available, otherwise fallback to default courses
const defaultCourses = [
  {
    id: 1,
    title: 'AI for Everyone',
    subtitle:
      'Andrew Ng, DeepLearning.AI – Non-technical literacy, strategy, and business value of AI.',
    status: 'In Progress',
    nextClass: 'Today @ 12:00 pm',
    notifications: 1,
    image:
      'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 2,
    title: 'Generative AI for Everyone',
    subtitle:
      'Google Cloud – Intro to GenAI capabilities and limitations.',
    status: 'In Progress',
    nextClass: 'Tomorrow @ 4:30 pm',
    notifications: 2,
    image:
      'https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 3,
    title: 'Generative AI for Healthcare',
    subtitle:
      'Google Cloud – Focus on documentation, imaging, and discovery use cases.',
    status: 'In Progress',
    nextClass: 'Fri @ 3:00 pm',
    notifications: 1,
    image:
      'https://images.pexels.com/photos/7659577/pexels-photo-7659577.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 4,
    title: 'Generative AI for Healthcare Students & Professionals',
    subtitle:
      'Univ. of Glasgow – Hands-on examples of clinical applications and safe AI deployment.',
    status: 'In Progress',
    nextClass: 'Mon @ 10:00 am',
    notifications: 3,
    image:
      'https://images.pexels.com/photos/3825578/pexels-photo-3825578.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 5,
    title: 'Introduction to Responsible AI',
    subtitle:
      'DeepLearning.AI – Governance, fairness, bias mitigation.',
    status: 'In Progress',
    nextClass: 'Wed @ 6:00 pm',
    notifications: 1,
    image:
      'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 6,
    title: 'AI for Medicine: Diagnosis',
    subtitle:
      'DeepLearning.AI – Directly addresses safety, validation, and compliance in healthcare AI.',
    status: 'In Progress',
    nextClass: 'Next Sat @ 11:00 am',
    notifications: 0,
    image:
      'https://images.pexels.com/photos/4226116/pexels-photo-4226116.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
]

// Map DB.courses to the expected format, or use default courses
const courses = computed(() => {
  if (DB.courses && DB.courses.length > 0) {
    const images = [
      'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/7659577/pexels-photo-7659577.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3825578/pexels-photo-3825578.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/4226116/pexels-photo-4226116.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ]
    
    return DB.courses.map((course, index) => ({
      id: course.id,
      title: course.title,
      subtitle: `${course.level} level course • ${course.length}`,
      status: 'In Progress',
      nextClass: 'Available now',
      notifications: 0,
      image: images[index % images.length],
      ...course // Include any additional fields from DB
    }))
  }
  return defaultCourses
})

const filteredCourses = computed(() => {
  let result = courses.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(
      (course) =>
        course.title.toLowerCase().includes(query) ||
        course.subtitle.toLowerCase().includes(query)
    )
  }

  if (statusFilter.value) {
    result = result.filter((course) => course.status === statusFilter.value)
  }

  return result
})
</script>
