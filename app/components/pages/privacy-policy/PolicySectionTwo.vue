<template>
  <section
    class="wrapper grid gap-12 py-16 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-20 lg:py-24"
  >
    <aside class="hidden lg:block">
      <nav
        v-motion-fade-visible-once
        :delay="300"
        aria-label="On this page"
        class="sticky top-32"
      >
        <p
          class="text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase"
        >
          On this page
        </p>
        <ol class="border-border mt-5 border-l">
          <li v-for="(section, index) in sections" :key="section.id">
            <a
              :href="`#${section.id}`"
              :aria-current="activeId === section.id ? 'location' : undefined"
              :class="[
                '-ml-px flex items-baseline gap-3 border-l py-2 pl-4 text-sm transition-colors ease-in',
                activeId === section.id
                  ? 'border-primary text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground border-transparent',
              ]"
              @click="activeId = section.id"
            >
              <span class="text-xs tabular-nums opacity-60">
                {{ formatIndex(index) }}
              </span>
              {{ section.label }}
            </a>
          </li>
        </ol>
      </nav>
    </aside>

    <div class="divide-border max-w-3xl divide-y">
      <LegalSection id="who-we-are" :number="1" title="Who we are">
        <p>
          Fullware Solutions Limited runs Multitexter. For privacy questions,
          contact
          <a href="mailto:info@multitexter.com">info@multitexter.com</a> or our
          Data Protection Officer at
          <a href="mailto:tayo@fullware.group">tayo@fullware.group</a>.
        </p>
        <p>
          We are the <strong>controller</strong> of your own account, billing,
          support and security data. When you upload your contacts or send
          messages, we are your <strong>processor</strong> and you are the
          controller: we handle that data only on your instructions.
        </p>
      </LegalSection>

      <LegalSection id="what-we-collect" :number="2" title="What we collect">
        <ul>
          <li>
            <strong>Account details:</strong> name, email, phone number,
            business name, country.
          </li>
          <li>
            <strong>Billing:</strong> wallet balance, transactions, invoices.
            Card details are handled by our payment provider.
          </li>
          <li>
            <strong>Messaging data you give us:</strong> recipient numbers and
            emails, message content, delivery reports, call records.
          </li>
          <li>
            <strong>Technical data:</strong> IP address, device and browser,
            logs, cookies.
          </li>
          <li><strong>Support:</strong> your messages to us.</li>
        </ul>
      </LegalSection>

      <LegalSection id="why-we-use-it" :number="3" title="Why we use it">
        <p>
          To run your account, deliver your messages, process payments, give
          support, keep the platform secure, prevent fraud, meet legal duties,
          and improve the service. We send marketing only with your consent, and
          you can withdraw it at any time.
        </p>
        <p>
          Our legal bases under the NDPA are: contract, legal obligation,
          legitimate interests, and consent.
        </p>
      </LegalSection>

      <LegalSection id="sharing" :number="4" title="Who we share it with">
        <p>
          Only those needed to run the service: telecom operators and SMS
          aggregators, email, voice and WhatsApp/channel partners, cloud
          hosting, payment providers, and regulators or courts when the law
          requires.
        </p>
        <div
          class="border-primary/25 bg-primary/5 text-foreground flex gap-4 rounded-2xl border p-6"
        >
          <ShieldCheck class="text-primary mt-0.5 size-5 shrink-0" />
          <p class="font-medium">We do not sell personal data.</p>
        </div>
      </LegalSection>

      <LegalSection id="data-abroad" :number="5" title="Data sent abroad">
        <p>
          Some providers operate outside Nigeria. When data leaves Nigeria, we
          use the safeguards the NDPA requires.
        </p>
      </LegalSection>

      <LegalSection id="retention" :number="6" title="How long we keep data">
        <div class="border-border overflow-hidden rounded-2xl border">
          <table class="w-full text-left text-sm">
            <thead class="bg-surface text-foreground">
              <tr>
                <th
                  scope="col"
                  class="w-1/2 px-5 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase sm:px-6"
                >
                  Data
                </th>
                <th
                  scope="col"
                  class="px-5 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase sm:px-6"
                >
                  How long
                </th>
              </tr>
            </thead>
            <tbody class="divide-border border-border divide-y border-t">
              <tr v-for="row in retention" :key="row.data">
                <th
                  scope="row"
                  class="text-foreground px-5 py-4 align-top font-medium sm:px-6"
                >
                  {{ row.data }}
                </th>
                <td class="px-5 py-4 align-top sm:px-6">{{ row.period }}</td>
              </tr>
              <tr class="bg-primary/5 text-foreground">
                <th
                  scope="row"
                  class="px-5 py-4 align-top font-semibold sm:px-6"
                >
                  Dormant accounts
                </th>
                <td class="px-5 py-4 align-top font-medium sm:px-6">
                  Deleted after 5 years of inactivity, following the warning
                  emails in
                  <NuxtLink to="/terms#dormant-accounts">
                    section 7 of our Terms</NuxtLink
                  >
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          When the retention period ends, we delete or irreversibly anonymise
          the data. Backups are overwritten within 5 working days.
        </p>
      </LegalSection>

      <LegalSection
        id="your-rights"
        :number="7"
        title="Your rights under the NDPA"
      >
        <p>You can ask us to:</p>
        <ul>
          <li><strong>Access</strong> the personal data we hold about you</li>
          <li><strong>Correct</strong> wrong or incomplete data</li>
          <li><strong>Delete</strong> your data (“right to erasure”)</li>
          <li>
            <strong>Restrict or object</strong> to processing, including direct
            marketing
          </li>
          <li>
            <strong>Move</strong> your data to another provider (portability)
          </li>
          <li><strong>Withdraw consent</strong> at any time</li>
          <li>
            <strong>Not be subject to</strong> decisions made solely by
            automated means that significantly affect you
          </li>
        </ul>
        <p>
          <strong>How:</strong> delete your account yourself in Settings, or
          email <a href="mailto:info@multitexter.com">info@multitexter.com</a>.
          We may verify your identity and will reply within the time the law
          requires.
        </p>
        <p>
          If we process your data for a business customer, we may refer your
          request to that customer.
        </p>
      </LegalSection>

      <LegalSection id="closing-data" :number="8" title="Closing your data">
        <p>
          When you delete your account or we close a dormant one, we stop
          processing your data, revoke API keys, log you out everywhere, and
          delete your personal data from our live systems and databases, apart
          from records the law requires us to keep. You will get a confirmation
          email.
        </p>
      </LegalSection>

      <LegalSection id="security" :number="9" title="Security and breaches">
        <p>
          We protect data with access controls, encryption where appropriate,
          monitoring, backups and staff confidentiality. No system is 100%
          secure. If a breach puts your rights at risk, we will notify the
          Nigeria Data Protection Commission (NDPC) within 72 hours, and notify
          you without undue delay where the law requires.
        </p>
      </LegalSection>

      <LegalSection id="cookies" :number="10" title="Cookies">
        <p>
          We use essential cookies to keep you logged in and secure. Analytics
          or advertising cookies are used only with your consent, and you can
          change your choice in your browser or our cookie settings.
        </p>
      </LegalSection>

      <LegalSection id="children" :number="11" title="Children">
        <p>
          Multitexter is for <strong>adults aged 18 and over</strong>. We do not
          knowingly collect children’s data. If you think a child has given us
          data, contact
          <a href="mailto:info@multitexter.com">info@multitexter.com</a> and we
          will delete it.
        </p>
      </LegalSection>

      <LegalSection id="complaints" :number="12" title="Complaints">
        <p>
          Contact us first at
          <a href="mailto:info@multitexter.com">info@multitexter.com</a>. You
          may also complain to the
          <strong>Nigeria Data Protection Commission (NDPC)</strong>.
        </p>
      </LegalSection>

      <LegalSection id="updates" :number="13" title="Updates">
        <p>
          We will post changes here with a new date, and tell you by email if
          they are significant.
        </p>
      </LegalSection>

      <div class="pt-12">
        <div
          v-motion-slide-visible-once-bottom
          class="bg-surface border-border relative overflow-hidden rounded-3xl border p-8 sm:p-10"
        >
          <div
            aria-hidden="true"
            class="bg-primary/10 pointer-events-none absolute -right-20 -bottom-28 size-72 rounded-full blur-3xl"
          />
          <div
            class="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <div class="max-w-md">
              <h2
                v-motion-reveal
                :delay="100"
                class="text-2xl font-semibold tracking-tight"
              >
                Read our Terms of Service
              </h2>
              <p
                v-motion-fade-visible-once
                :delay="300"
                class="text-muted-foreground mt-3 leading-relaxed"
              >
                The rules for using Multitexter and its services.
              </p>
            </div>
            <div v-motion-fade-visible-once :delay="400" class="shrink-0">
              <NuxtLink
                to="/terms"
                class="bg-primary text-dark-blue hover:bg-primary/85 focus-visible:ring-primary/40 inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold transition-colors ease-in outline-none focus-visible:ring-3"
              >
                View Terms
                <ArrowRight class="size-4" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight, ShieldCheck } from '@lucide/vue'

const sections = [
  { id: 'who-we-are', label: 'Who we are' },
  { id: 'what-we-collect', label: 'What we collect' },
  { id: 'why-we-use-it', label: 'Why we use it' },
  { id: 'sharing', label: 'Who we share it with' },
  { id: 'data-abroad', label: 'Data sent abroad' },
  { id: 'retention', label: 'How long we keep data' },
  { id: 'your-rights', label: 'Your rights' },
  { id: 'closing-data', label: 'Closing your data' },
  { id: 'security', label: 'Security and breaches' },
  { id: 'cookies', label: 'Cookies' },
  { id: 'children', label: 'Children' },
  { id: 'complaints', label: 'Complaints' },
  { id: 'updates', label: 'Updates' },
]

const retention = [
  {
    data: 'Account data',
    period:
      'While your account is active, then deleted within 30 days of deletion or closure',
  },
  {
    data: 'Contact lists, message content and delivery data',
    period:
      'Until you delete them or close your account, then deleted within 30 days',
  },
  {
    data: 'Billing and transaction records',
    period: 'Only as long as tax and financial laws require, then deleted',
  },
  { data: 'Security logs', period: 'Per activity' },
]

const activeId = ref('who-we-are')
const sectionEls = ref<HTMLElement[]>([])

const formatIndex = (index: number) => String(index + 1).padStart(2, '0')

onMounted(() => {
  sectionEls.value = sections
    .map(({ id }) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null)
})

useIntersectionObserver(
  sectionEls,
  (entries) => {
    const visible = entries.find((entry) => entry.isIntersecting)
    if (visible) activeId.value = visible.target.id
  },
  { rootMargin: '-30% 0px -65% 0px' },
)
</script>
