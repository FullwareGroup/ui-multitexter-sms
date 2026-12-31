<template>
  <div class="mx-auto w-full py-4 sm:py-0 md:w-lg">
    <p class="text-center text-2xl font-bold md:text-3xl">
      Welcome to Multitexter
    </p>
    <p class="text-muted-foreground mt-1 text-center">
      Let's get you signed up
    </p>
    <div class="border-border bg-surface mt-6 rounded-lg border px-8 py-6">
      <form @submit="onSubmit">
        <div class="grid grid-cols-1 gap-2 md:grid-cols-2">
          <UiInput
            id="firstName"
            v-model="firstName"
            label="Firstname"
            type="text"
            name="firstname"
            :error="errors.firstName"
          />
          <UiInput
            id="lastName"
            v-model="lastName"
            label="Lastname"
            type="text"
            name="lastName"
            :error="errors.lastName"
          />
        </div>
        <div class="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
          <UiInput
            id="email"
            v-model="email"
            label="Email address"
            type="email"
            name="email"
            :error="errors.email"
          />
          <UiInput
            id="phoneNumber"
            v-model="phoneNumber"
            label="Phone number"
            inputmode="numeric"
            type="tel"
            name="phoneNumber"
            :error="errors.phoneNumber"
          />
        </div>
        <div class="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
          <div>
            <UiInput
              id="password"
              v-model="password"
              label="Password"
              type="password"
              name="password"
              :error="isPasswordFocused ? undefined : errors.password"
              @focus="isPasswordFocused = true"
              @blur="handlePasswordBlur"
            />
            <PasswordCheckDropdown
              :open="isPasswordFocused"
              :password="password"
            />
          </div>
          <UiInput
            id="companyName"
            v-model="companyName"
            label="Company name (optional)"
            type="text"
            name="companyName"
            :error="errors.companyName"
          />
        </div>

        <div class="mt-6 space-y-3">
          <UiCheckbox v-model="acceptTerms" name="acceptTerms" size="sm">
            I agree to the
            <NuxtLink
              to="/terms"
              target="_blank"
              class="text-primary font-semibold"
            >
              Terms & Conditions
            </NuxtLink>
            and
            <NuxtLink
              to="/privacy-policy"
              target="_blank"
              class="text-primary font-semibold"
            >
              Privacy Policy
            </NuxtLink>
          </UiCheckbox>
          <UiCheckbox
            v-model="promotionalConsent"
            name="promotionalConsent"
            size="sm"
          >
            I agree to receive promotional messages
          </UiCheckbox>
        </div>

        <UiFormError
          v-if="errorMessage.length"
          :message="errorMessage"
          class="mt-5"
        />

        <UiButton
          type="submit"
          raised
          block
          radius="md"
          :disabled="disabled"
          :loading="loading"
          class="mt-8"
        >
          Create Account
        </UiButton>
        <p class="mt-5 text-center text-sm">
          Already have an account?
          <NuxtLink to="/login" class="text-primary font-semibold">
            Login
          </NuxtLink>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import * as Yup from 'yup'
import { useField, useForm } from 'vee-validate'
import { apiClient } from '@/repository/api'

const { ref: code, utm_source, utm_medium, utm_campaign } = useRoute().query
const { startOtpFlow } = useOtpFlow()
// const { $gtag } = useNuxtApp()

const schema = Yup.object().shape({
  firstName: Yup.string()
    .required()
    .label('Firstname')
    .trim()
    .matches(/^[\p{L}\s]+$/u, 'Use letters and spaces only'),
  lastName: Yup.string().required().label('Lastname').trim(),
  email: Yup.string().required().email().label('Email address').trim(),
  phoneNumber: Yup.string().required().label('Phone number').trim(),
  password: Yup.string()
    .required()
    .label('Password')
    .trim()
    .min(8, 'Must be at least 8 characters')
    .matches(/[A-Z]/, 'Must contain uppercase')
    .matches(/\d/, 'Must contain a number')
    .matches(/[^A-Za-z0-9]/, 'Must contain a special character'),
  companyName: Yup.string().label('Company name').trim(),
  acceptTerms: Yup.boolean().required().oneOf([true]),
  promotionalConsent: Yup.boolean(),
})
const { errors, handleSubmit, meta } = useForm({
  validationSchema: schema,
  initialValues: {
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    password: '',
    companyName: '',
    acceptTerms: true,
    promotionalConsent: false,
  },
})
const { value: firstName } = useField<string>('firstName')
const { value: lastName } = useField<string>('lastName')
const { value: email } = useField<string>('email')
const { value: phoneNumber } = useField<string>('phoneNumber')
const { value: password } = useField<string>('password')
const { value: companyName } = useField<string>('companyName')
const { value: acceptTerms } = useField<boolean>('acceptTerms')
const { value: promotionalConsent } = useField<boolean>('promotionalConsent')
const loading = ref(false)
const errorMessage = ref<string | string[]>('')
const isPasswordFocused = ref(false)

const disabled = computed(() => {
  return loading.value || !meta.value.valid
})

const handlePasswordBlur = () => {
  isPasswordFocused.value = false
  errorMessage.value = ''
}

const onSubmit = handleSubmit(async (values) => {
  try {
    loading.value = true
    errorMessage.value = ''
    const mobileNumber = formatPhoneNumber(values.phoneNumber)
    const response = await apiClient.auth.register({
      email: values.email,
      firstname: values.firstName,
      lastname: values.lastName,
      password: values.password,
      mobile_number: mobileNumber,
      password_confirmation: values.password,
      company_name: values.companyName || undefined,
      accept_terms: values.acceptTerms,
      promotional_consent: values.promotionalConsent,
      ref: Number(code),
      source: utm_source as string,
      medium: utm_medium as string,
      campaign: utm_campaign as string,
    })
    const smsFailed = response.status === -1 && !!response.data?.email_fallback
    if (response.status === 1 || smsFailed) {
      /* $gtag('event', 'sign_up', {
        method: 'email',
        ref: code ? String(code) : undefined,
      }) */
      await startOtpFlow({
        channel: 'phone',
        email: values.email,
        mobileNumber,
        password: '',
        challenge: response.data ?? {},
        codeSent: !smsFailed,
        notice: smsFailed ? response.msg : '',
      })
    } else if (response.status === -1) {
      errorMessage.value = response.msg
    } else if (response.status === -2) {
      errorMessage.value = response.msg
        .split('.')
        .map((msg) => msg.trim())
        .filter(Boolean)
    }
  } catch (err) {
    errorMessage.value = formatErrorResponse(err)
  } finally {
    loading.value = false
  }
})
</script>
