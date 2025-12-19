<template>
  <div class="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
    <div class="max-w-5xl mx-auto">
      <button
        @click="$router.back()"
        class="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <img
          :src="chevronLeftIcon"
          alt="Back"
          class="h-5 w-5"
        />
        <span class="text-sm font-medium">Back to Training</span>
      </button>

      <div v-if="course" class="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div class="relative h-64 sm:h-80 md:h-96">
          <img
            :src="course.image"
            :alt="course.title"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div class="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
            <span
              class="inline-block px-3 py-1 text-xs font-medium bg-green-500 rounded-full mb-3"
            >
              {{ course.status }}
            </span>
            <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">
              {{ course.title }}
            </h1>
            <p class="text-lg sm:text-xl text-white/90">
              {{ course.subtitle }}
            </p>
          </div>
        </div>

        <div class="p-6 sm:p-8">
          <div class="mb-6">
            <h2 class="text-xl sm:text-2xl font-semibold mb-4">Course Description</h2>
            <p class="text-gray-700 leading-relaxed text-base sm:text-lg">
              {{ course.description }}
            </p>
          </div>

          <div class="mb-6">
            <h3 class="text-lg sm:text-xl font-semibold mb-3">Key Topics</h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="keyword in course.keywords"
                :key="keyword"
                class="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium"
              >
                {{ keyword }}
              </span>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
            <div>
              <p class="text-sm text-gray-500 mb-1">Next Class</p>
              <p class="text-base font-semibold text-gray-900">{{ course.nextClass }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-500 mb-1">Provider</p>
              <p class="text-base font-semibold text-gray-900">{{ course.provider }}</p>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-4">
            <button
              @click="enrollCourse"
              class="flex-1 bg-[#367AFF] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#367AFF]/90 transition-colors text-center"
            >
              Enroll Now
            </button>
            <button
              @click="$router.back()"
              class="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-12">
        <p class="text-gray-500 text-lg">Course not found.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import chevronLeftIcon from '../assets/icons/chevron-left.svg'

const route = useRoute()
const router = useRouter()
const course = ref(null)

const courses = [
  {
    id: 1,
    title: 'AI for Everyone',
    subtitle: 'Andrew Ng, DeepLearning.AI – Non-technical literacy, strategy, and business value of AI.',
    description:
      'This course is designed to teach AI basics to non-technical business leaders. You will learn how to build a sustainable AI strategy, identify opportunities to apply AI in your organization, and understand the business value of AI. The course covers machine learning, deep learning, and neural networks in a non-technical way, making it accessible to everyone.',
    status: 'In Progress',
    nextClass: 'Today @ 12:00 pm',
    notifications: 1,
    provider: 'DeepLearning.AI',
    keywords: ['AI Strategy', 'Business Value', 'Machine Learning', 'Non-Technical', 'Leadership'],
    image:
      'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 2,
    title: 'Generative AI for Everyone',
    subtitle: 'Google Cloud – Intro to GenAI capabilities and limitations.',
    description:
      'Learn about Generative AI and how it can transform your business. This course introduces you to the capabilities and limitations of Generative AI, including large language models, image generation, and other AI-powered tools. You will understand how to leverage GenAI for various business applications while being aware of its constraints.',
    status: 'In Progress',
    nextClass: 'Tomorrow @ 4:30 pm',
    notifications: 2,
    provider: 'Google Cloud',
    keywords: ['Generative AI', 'LLM', 'Google Cloud', 'AI Tools', 'Business Applications'],
    image:
      'https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 3,
    title: 'Generative AI for Healthcare',
    subtitle: 'Google Cloud – Focus on documentation, imaging, and discovery use cases.',
    description:
      'Explore how Generative AI is revolutionizing healthcare through documentation automation, medical imaging analysis, and drug discovery. This course covers practical applications of GenAI in healthcare settings, including electronic health records, diagnostic imaging, and research applications. Learn about compliance, privacy, and ethical considerations.',
    status: 'In Progress',
    nextClass: 'Fri @ 3:00 pm',
    notifications: 1,
    provider: 'Google Cloud',
    keywords: ['Healthcare AI', 'Medical Imaging', 'Documentation', 'Drug Discovery', 'Compliance'],
    image:
      'https://images.pexels.com/photos/7659577/pexels-photo-7659577.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 4,
    title: 'Generative AI for Healthcare Students & Professionals',
    subtitle: 'Univ. of Glasgow – Hands-on examples of clinical applications and safe AI deployment.',
    description:
      'A comprehensive course designed for healthcare students and professionals who want to understand and implement AI solutions in clinical settings. This course provides hands-on examples of clinical applications, covers safe AI deployment practices, and addresses regulatory requirements. Learn to evaluate AI tools for healthcare use and implement them responsibly.',
    status: 'In Progress',
    nextClass: 'Mon @ 10:00 am',
    notifications: 3,
    provider: 'University of Glasgow',
    keywords: ['Clinical Applications', 'Safe Deployment', 'Healthcare Professionals', 'Regulatory', 'Hands-on'],
    image:
      'https://images.pexels.com/photos/3825578/pexels-photo-3825578.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 5,
    title: 'Introduction to Responsible AI',
    subtitle: 'DeepLearning.AI – Governance, fairness, bias mitigation.',
    description:
      'Learn how to build and deploy AI systems responsibly. This course covers AI governance frameworks, fairness in machine learning, bias detection and mitigation, transparency, and accountability. You will understand the ethical implications of AI and learn practical techniques to ensure your AI systems are fair, transparent, and trustworthy.',
    status: 'In Progress',
    nextClass: 'Wed @ 6:00 pm',
    notifications: 1,
    provider: 'DeepLearning.AI',
    keywords: ['Responsible AI', 'Governance', 'Fairness', 'Bias Mitigation', 'Ethics'],
    image:
      'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 6,
    title: 'AI for Medicine: Diagnosis',
    subtitle: 'DeepLearning.AI – Directly addresses safety, validation, and compliance in healthcare AI.',
    description:
      'This specialized course focuses on AI applications in medical diagnosis, with a strong emphasis on safety, validation, and regulatory compliance. Learn how AI systems are validated for clinical use, understand the regulatory landscape for medical AI, and explore real-world case studies of AI-powered diagnostic tools. The course covers FDA regulations, clinical trials, and best practices for deploying diagnostic AI.',
    status: 'In Progress',
    nextClass: 'Next Sat @ 11:00 am',
    notifications: 0,
    provider: 'DeepLearning.AI',
    keywords: ['Medical Diagnosis', 'Safety', 'Validation', 'FDA Compliance', 'Clinical Trials'],
    image:
      'https://images.pexels.com/photos/4226116/pexels-photo-4226116.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
]

onMounted(() => {
  const courseId = parseInt(route.params.id)
  course.value = courses.find((c) => c.id === courseId)
})

const enrollCourse = () => {
  if (course.value) {
    alert(`Successfully enrolled in "${course.value.title}"!`)
    router.push('/training')
  }
}
</script>

