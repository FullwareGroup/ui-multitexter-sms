<template>
  <form
    novalidate
    class="border-border bg-surface rounded-2xl border p-6 sm:p-8"
    @submit="onSubmit"
  >
    <h2 class="font-semibold">{{ copy.title }}</h2>
    <p class="text-muted-foreground mt-1 text-sm">{{ copy.description }}</p>

    <div class="mt-6 grid gap-5 sm:grid-cols-2">
      <UiInput
        v-model="fullName"
        name="fullName"
        label="Full name"
        autocomplete="name"
        maxlength="150"
        :error="errors.fullName"
      />
      <UiInput
        v-model="ninNumber"
        name="ninNumber"
        label="NIN"
        inputmode="numeric"
        maxlength="11"
        spellcheck="false"
        hint="The 11-digit number on your NIN slip."
        :error="errors.ninNumber"
        @keypress="isNumber"
      />
      <UiTextarea
        v-model="residentialAddress"
        name="residentialAddress"
        label="Residential address"
        :rows="2"
        maxlength="500"
        :error="errors.residentialAddress"
        class="sm:col-span-2"
      />
      <UiSelect
        v-model="proofType"
        name="proofType"
        label="Supporting document (optional)"
        :options="proofOptions"
        :error="errors.proofType"
        class="sm:col-span-2"
      />
      <div>
        <UiFileUpload
          v-model="ninDocument"
          name="ninDocument"
          label="NIN slip"
          :accept="DOCUMENT_ACCEPT"
          :description="DOCUMENT_DESCRIPTION"
          :hint="submission?.nin_document_temporary_url ? KEEP_HINT : undefined"
          :disabled="loading"
          :error="errors.ninDocument"
        />
        <a
          v-if="submission?.nin_document_temporary_url"
          :href="submission.nin_document_temporary_url"
          target="_blank"
          rel="noopener noreferrer"
          class="text-primary mt-1 inline-block text-sm font-semibold"
        >
          View current document
        </a>
      </div>
      <div>
        <UiFileUpload
          v-model="proofDocument"
          name="proofDocument"
          :label="proofType ? proofLabel(proofType) : 'Supporting document'"
          :accept="DOCUMENT_ACCEPT"
          :description="DOCUMENT_DESCRIPTION"
          :hint="
            submission?.proof_document_temporary_url ? KEEP_HINT : undefined
          "
          :disabled="loading"
          :error="errors.proofDocument"
        />
        <a
          v-if="submission?.proof_document_temporary_url"
          :href="submission.proof_document_temporary_url"
          target="_blank"
          rel="noopener noreferrer"
          class="text-primary mt-1 inline-block text-sm font-semibold"
        >
          View current document
        </a>
      </div>
      <UiTextarea
        v-model="additionalInformation"
        name="additionalInformation"
        label="Additional information (optional)"
        :rows="3"
        maxlength="1000"
        hint="Anything else we should know while we review your documents."
        :error="errors.additionalInformation"
        class="sm:col-span-2"
      />
    </div>

    <div v-if="!isEdit" class="mt-6">
      <UiCheckbox v-model="consent" name="consent" size="sm">
        I agree to how my documents will be used, retained and protected, as set
        out in our
        <NuxtLink
          to="/privacy-policy"
          target="_blank"
          class="text-primary font-semibold"
        >
          Privacy Policy</NuxtLink
        >.
      </UiCheckbox>
      <p
        v-if="errors.consent"
        role="alert"
        class="mt-1 pl-6 text-sm text-red-600 dark:text-red-400"
      >
        {{ errors.consent }}
      </p>
    </div>

    <UiFormError v-if="errorMessage" :message="errorMessage" />

    <div class="mt-6 flex justify-end">
      <UiButton
        type="submit"
        radius="lg"
        :loading="loading"
        :disabled="isEdit && !meta.dirty"
      >
        {{ copy.submit }}
      </UiButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import * as Yup from 'yup'
import { useField, useForm } from 'vee-validate'
import { apiClient } from '@/repository/api'
import type { KycSubmission } from '@/types/kyc'

const MAX_FILE_SIZE = 5 * 1024 * 1024
const DOCUMENT_ACCEPT = '.pdf,.jpg,.jpeg,.png'
const DOCUMENT_DESCRIPTION = 'PDF, JPG or PNG, up to 5MB'
const NAME_PATTERN = /^[\p{L}\s'.-]+$/u
const NIN_PATTERN = /^\d{11}$/
const REFUSED = -2
const KEEP_HINT = 'Leave empty to keep the one you sent.'

const PROOF_LABELS: Record<string, string> = {
  drivers_licence: "Driver's licence",
  government_id: 'Government-issued ID',
  utility_bill: 'Utility bill',
  voters_card: "Voter's card",
  international_passport: 'International passport',
}

const FIELDS = {
  fullName: 'full_name',
  ninNumber: 'nin_number',
  residentialAddress: 'residential_address',
  proofType: 'proof_type',
  additionalInformation: 'additional_information',
} as const

type TextField = keyof typeof FIELDS

const props = defineProps<{
  mode: 'submit' | 'edit'
  submission: KycSubmission | null
  proofTypes: string[]
}>()

const emit = defineEmits<{
  saved: []
  stale: [message: string]
}>()

const { $toast } = useNuxtApp()
const isEdit = props.mode === 'edit'

const proofLabel = (type: string) =>
  PROOF_LABELS[type] ??
  type.replace(/_/g, ' ').replace(/^./, (char) => char.toUpperCase())

const proofOptions = computed(() => [
  ...(props.submission?.proof_type ? [] : [{ value: '', label: 'None' }]),
  ...props.proofTypes.map((type) => ({ value: type, label: proofLabel(type) })),
])

const copy = isEdit
  ? {
      title: 'Update your submission',
      description:
        "Until we've made a decision, you can change your details or replace a document.",
      submit: 'Save changes',
      saved: 'Your submission has been updated and is awaiting review.',
      failed: "We couldn't update your submission. Please try again.",
    }
  : {
      title: 'Send your documents',
      description:
        "We'll use these to confirm who you are. A reviewer checks every submission, and we'll email you once we've made a decision.",
      submit: 'Submit documents',
      saved: 'Your documents have been received and are awaiting review.',
      failed: "We couldn't submit your documents. Please try again.",
    }

const requiredText = (message: string) => Yup.string().trim().required(message)

const lengthBetween = (min: number, max: number) => (value?: string) =>
  !value || (value.length >= min && value.length <= max)

const documentSchema = () =>
  Yup.mixed<File>()
    .nullable()
    .test(
      'type',
      'Choose a PDF, JPG or PNG file',
      (value) => !value || /\.(pdf|jpe?g|png)$/i.test(value.name),
    )
    .test(
      'size',
      'Choose a file smaller than 5MB',
      (value) => !value || value.size <= MAX_FILE_SIZE,
    )

const schema = Yup.object({
  fullName: requiredText('Enter your full name')
    .test('length', 'Use between 3 and 150 characters', lengthBetween(3, 150))
    .test(
      'pattern',
      'Use only letters, spaces, hyphens, apostrophes and full stops',
      (value) => !value || NAME_PATTERN.test(value),
    ),
  ninNumber: requiredText('Enter your NIN').test(
    'pattern',
    'Your NIN must be exactly 11 digits',
    (value) => !value || NIN_PATTERN.test(value),
  ),
  residentialAddress: requiredText('Enter your residential address').test(
    'length',
    'Use between 5 and 500 characters',
    lengthBetween(5, 500),
  ),
  proofType: Yup.string()
    .trim()
    .test(
      'required',
      'Choose a document type',
      (value, context) => !!value || !context.parent.proofDocument,
    ),
  ninDocument: documentSchema().test(
    'required',
    'Upload your NIN slip',
    (value) => !!value || isEdit,
  ),
  proofDocument: documentSchema().test(
    'required',
    'Upload the document you chose',
    (value, context) =>
      !!value ||
      !context.parent.proofType ||
      (context.parent.proofType === props.submission?.proof_type &&
        !!props.submission?.proof_document_temporary_url),
  ),
  additionalInformation: Yup.string()
    .trim()
    .max(1000, 'Use 1,000 characters or fewer'),
  consent: Yup.boolean().test(
    'consent',
    'Tick the box to agree before you submit',
    (value) => isEdit || value === true,
  ),
})

const { errors, handleSubmit, meta, resetForm } = useForm({
  validationSchema: schema,
  initialValues: {
    fullName: props.submission?.full_name ?? '',
    ninNumber: props.submission?.nin_number ?? '',
    residentialAddress: props.submission?.residential_address ?? '',
    proofType: props.submission?.proof_type ?? '',
    additionalInformation: props.submission?.additional_information ?? '',
    ninDocument: null as File | null,
    proofDocument: null as File | null,
    consent: false,
  },
})
const { value: fullName } = useField<string>('fullName')
const { value: ninNumber } = useField<string>('ninNumber')
const { value: residentialAddress } = useField<string>('residentialAddress')
const { value: proofType } = useField<string>('proofType')
const { value: additionalInformation } = useField<string>(
  'additionalInformation',
)
const { value: ninDocument } = useField<File | null>('ninDocument')
const { value: proofDocument } = useField<File | null>('proofDocument')
const { value: consent } = useField<boolean>('consent')
const loading = ref(false)
const errorMessage = ref('')

const fail = (message: string, status?: number) => {
  errorMessage.value = message
  if (status === REFUSED) emit('stale', message)
}

const onSubmit = handleSubmit(async (values) => {
  const formData = new FormData()
  for (const [field, key] of Object.entries(FIELDS) as [
    TextField,
    (typeof FIELDS)[TextField],
  ][]) {
    const value = (values[field] ?? '').trim()
    if (value !== (props.submission?.[key] ?? '')) formData.append(key, value)
  }
  if (values.ninDocument) formData.append('nin_document', values.ninDocument)
  if (values.proofDocument)
    formData.append('proof_document', values.proofDocument)
  if (!isEdit) formData.append('consent', '1')

  try {
    loading.value = true
    errorMessage.value = ''
    const response = isEdit
      ? await apiClient.kyc.updateSubmission(formData)
      : await apiClient.kyc.submit(formData)
    if (response.status === 1) {
      $toast.success(response.msg || copy.saved)
      resetForm({
        values: { ...values, ninDocument: null, proofDocument: null },
      })
      emit('saved')
    } else {
      fail(response.msg || copy.failed, response.status)
    }
  } catch (err: any) {
    fail(formatErrorResponse(err), err?.response?._data?.status)
  } finally {
    loading.value = false
  }
})
</script>
