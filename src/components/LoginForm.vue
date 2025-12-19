<template>
  <div class="min-h-[100svh] grid grid-cols-1 md:grid-cols-[6fr_6fr] bg-white">
    <section class="flex flex-col md:min-h-0">
      <div class="md:hidden  z-[101] fixed left-0 right-0 bg-white shadow-md top-0 flex-shrink-0 p-4">
        <img src="../assets/logo.svg" alt="Alphanumeric" class="h-10" />
      </div>
      <div class="md:hidden bg-primary-color min-h-[230px] flex-shrink-0 relative">
         <div class="absolute left-1/2 -translate-x-1/2 w-[88%] h-64 rounded-2xl overflow-hidden z-40">
            <img
              src="../assets/right-column.png"
              alt="Decorative"
              class="w-full h-full object-cover"
            />
          </div>
      </div>
      <div class="md:hidden flex-1 flex flex-col justify-end bg-primary-color relative overflow-y-auto">
        <div class="relative w-full z-20">
         
          <div class="relative bg-white rounded-t-[2.5rem] shadow-xl pt-12 pb-8 px-5 z-30">
           

            <h1 class="text-slate-900 text-3xl font-bold">Sign in</h1>
            <p class="text-slate-500 mt-2 text-sm">Please login to continue to your account.</p>

            <form class="mt-6 space-y-5" @submit.prevent="onSubmit">
              <div>
                <label class="block text-sm font-medium text-primary-color">Email</label>
                <input
                  v-model="username"
                  type="text"
                  autocomplete="username"
                  required
                  class="mt-2 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Enter your username"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-primary-color">Password</label>
                <div class="relative mt-2">
                  <input
                    v-model="password"
                    :type="show ? 'text' : 'password'"
                    autocomplete="current-password"
                    required
                    class="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    class="absolute inset-y-0 right-4 flex items-center text-slate-500"
                    @click="show = !show"
                  >
                  
                    <component :is="!show ? EyeIcon : EyeOffIcon" class="w-5 h-5" />
                  </button>
                </div>

                <label class="mt-3 inline-flex items-center gap-2 select-none">
                  <input type="checkbox" v-model="keep" class="h-4 w-4 rounded border-slate-300 text-purple-700 focus:ring-purple-500" />
                  <span class="text-sm text-slate-700">Keep me logged in</span>
                </label>
              </div>

              <button
                type="submit"
                class="btn w-full bg-[#367AFF] text-white hover:bg-[#367AFF]/80 rounded-xl px-4 py-2 hover:bg-[#367AFF]/80 font-medium"
              >
                Sign in
              </button>

              <p class="text-sm text-slate-600 text-center">
                Need an account?
                <a href="#" @click.prevent="contact" class="text-[#367AFF] hover:underline text-sm">Contact Innovation team</a>
              </p>
            </form>
          </div>
        </div>
      </div>
      <div class="hidden md:flex flex-1 flex-col px-8 sm:px-8 h-full">
        <div class="pt-[1.5rem] pb-[1.5rem]">
          <img src="../assets/logo.svg" alt="Alphanumeric" class="h-10" />
        </div>
        <div class="flex-1 flex items-center justify-center">
          <div class="w-full max-w-lg">
            <h1 class="text-primary-color text-3xl font-bold">Sign in</h1>
            <p class="text-secondary-color mt-2">Access your account</p>

          <form class="mt-8 space-y-5" @submit.prevent="onSubmit">
            <div>
              <label class="block text-sm font-medium text-primary-color">Email</label>
              <input
                v-model="username"
                type="text"
                autocomplete="username"
                required
                class="mt-2 w-full rounded-xl border border-primary-color px-4 py-2.5 text-primary-color placeholder-secondary-color focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-primary-color"
                placeholder="Enter your username"
              />
            </div>

            <div>
              <div class="flex items-center justify-between">
                <label class="block text-sm font-medium text-primary-color">Password</label>
              </div>
              <div class="relative mt-2">
                <input
                  v-model="password"
                  :type="show ? 'text' : 'password'"
                  autocomplete="current-password"
                  required
                  class="w-full rounded-xl border border-primary-color px-4 py-2.5 pr-12 text-primary-color placeholder-secondary-color focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-primary-color"
                  placeholder="••••••••" 
                />
                <button
                  type="button"
                  class="absolute inset-y-0 right-4 flex items-center text-secondary-color hover:text-primary-color"
                  @click="show = !show"
                >
                  <component :is="show ? EyeIcon : EyeOffIcon" class="w-5 h-5" />
                </button>
              </div>
              <label class="mt-3 inline-flex items-center gap-2 select-none">
                <input type="checkbox" v-model="keep" class="h-4 w-4 rounded border-slate-300 text-purple-700 focus:ring-purple-500" />
                <span class="text-sm text-slate-700">Keep me logged in</span>
              </label>
            </div>

            <button
              type="submit"
              class="btn w-full bg-[#367AFF] text-white hover:bg-[#367AFF]/80 rounded-xl px-4 py-2 hover:bg-[#367AFF]/80 font-medium"
            >
              Sign in
            </button>

            <p class="text-sm text-slate-600">
              Need an account?
              <a href="#" @click.prevent="contact" class="primary-color underline">Contact our innovation team</a>
            </p>
          </form>
          </div>
        </div>
      </div>
    </section>
    <aside class="hidden md:block">
      <img src="../assets/right-column.png" alt="Decorative" class="w-full h-full object-cover" />
    </aside>
  </div>
</template>
<script setup>
import { ref, h, defineComponent } from "vue";
import { useRouter } from "vue-router";
import store from "../store/store";

import EyeIconSrc from '../assets/icons/eye.svg?raw'
import EyeOffIconSrc from '../assets/icons/eye-off.svg?raw'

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

const EyeIcon = createIconComponent(EyeIconSrc)
const EyeOffIcon = createIconComponent(EyeOffIconSrc)

const router = useRouter();
const username = ref("employee");
const password = ref("1234");
const error = ref("");
const isLoading = ref(false);
const keep = ref(false);
const show = ref(false);




function contact() {
  router.push("/contact")
}

async function onSubmit() {
  error.value = ""
  isLoading.value = true
  
  try {
    const success = await store.login(username.value, password.value)
    if (success) {
      router.push("/dashboard")
    } else {
      error.value = "Invalid credentials"
      isLoading.value = false
    }
  } catch (err) {
    error.value = "Login failed. Please try again."
    isLoading.value = false
  }
}
</script>


