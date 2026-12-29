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
      <LegalSection
        id="eligibility"
        :number="1"
        title="Who can use Multitexter"
      >
        <p>
          You must be <strong>18 or older</strong> and legally able to enter a
          contract. If you sign up for a business, you confirm you can act for
          it. We may close accounts we find belong to anyone under 18.
        </p>
      </LegalSection>

      <LegalSection id="account" :number="2" title="Your account">
        <ul>
          <li>Give us accurate details and keep them up to date.</li>
          <li>
            Keep your password and API keys safe. You are responsible for
            activity on your account.
          </li>
          <li>
            Tell us at
            <a href="mailto:info@multitexter.com">info@multitexter.com</a> if
            you think someone else has accessed it.
          </li>
          <li>
            You can <strong>log out at any time</strong>. Use “Log out of all
            devices” if you think your account is at risk.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="services" :number="3" title="What we provide">
        <p>
          Multitexter is a communications platform. Depending on your plan, this
          may include bulk and transactional SMS, APIs, voice and voice OTP,
          email, WhatsApp Business, RCS and live chat. Not every feature is
          available everywhere. Delivery depends on networks and providers, so
          “sent” does not guarantee “received”.
        </p>
      </LegalSection>

      <LegalSection
        id="sending-messages"
        :number="4"
        title="Your responsibilities when sending messages"
      >
        <ul>
          <li>
            Only message people you have the right to contact. Get and keep
            their consent where the law requires it.
          </li>
          <li>Never use bought, scraped or stolen contact lists.</li>
          <li>Honour opt-outs and Do Not Disturb rules immediately.</li>
          <li>
            No spam, fraud, phishing, threats, harassment or illegal content.
          </li>
          <li>
            Follow Nigerian telecom, NDPA and direct-marketing rules, and the
            rules of any country you send to.
          </li>
        </ul>
        <div
          class="bg-surface border-border text-foreground flex gap-4 rounded-2xl border p-6"
        >
          <TriangleAlert class="text-primary mt-0.5 size-5 shrink-0" />
          <p class="font-medium">
            We may pause campaigns or accounts that break these rules or put
            others at risk.
          </p>
        </div>
      </LegalSection>

      <LegalSection id="payments" :number="5" title="Payments and units">
        <ul>
          <li>Prices, taxes and rates are shown before you pay.</li>
          <li>Units and wallet balances are used as you send.</li>
          <li>
            Completed usage is non-refundable unless the law says otherwise.
          </li>
          <li>
            Disputes: write to
            <a href="mailto:info@multitexter.com">info@multitexter.com</a>
            within 7 working days.
          </li>
        </ul>
      </LegalSection>

      <LegalSection
        id="cancelling"
        :number="6"
        title="Cancelling and closing your account"
      >
        <div
          class="border-primary/25 bg-primary/5 text-foreground flex gap-4 rounded-2xl border p-6"
        >
          <CircleCheck class="text-primary mt-0.5 size-5 shrink-0" />
          <p class="font-medium">Cancelling is as easy as subscribing.</p>
        </div>
        <ul>
          <li>
            <strong
              >Cancel in the same place and in the same number of steps</strong
            >
            you used to subscribe, from your dashboard.
          </li>
          <li>
            No phone call, email, letter or retention hoops required. We may ask
            “are you sure?” once, but we will not block you.
          </li>
          <li>
            Cancellation takes effect immediately or at the end of your paid
            period, and we will confirm by email.
          </li>
          <li>
            <strong>Delete your account</strong> any time under Settings &gt;
            Account &gt; Delete Account. We delete your data as set out in
            <NuxtLink to="/privacy-policy#retention">
              section 6 of our Privacy Policy</NuxtLink
            >. Accounts would be permanently deleted within 21 days.
          </li>
          <li>
            Please use or export what you need first. Unused units are not
            refunded unless required by law.
          </li>
          <li>
            If you ask us by email instead, we will act on it within 7 working
            days.
          </li>
        </ul>
      </LegalSection>

      <LegalSection
        id="dormant-accounts"
        :number="7"
        title="Inactive (dormant) accounts"
      >
        <p>
          If your account has had
          <strong>no login, no sending and no top-up for 5 years</strong>, we
          will:
        </p>
        <ol class="space-y-4">
          <li
            v-for="(step, index) in dormantSteps"
            :key="index"
            class="flex gap-4"
          >
            <span
              class="border-border bg-surface text-primary flex size-7 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold tabular-nums"
            >
              {{ index + 1 }}
            </span>
            <span class="pt-0.5">{{ step }}</span>
          </li>
        </ol>
        <p>
          Logging in or topping up before the closure date keeps your account
          active.
        </p>
      </LegalSection>

      <LegalSection id="ending-access" :number="8" title="Ending your access">
        <p>
          We may suspend or end your access if you carry out any fraudulent
          things, create security or legal risk, fail to pay, or a regulator or
          network provider requires it. Where fair and lawful, we will warn you
          and let you fix the problem first.
        </p>
      </LegalSection>

      <LegalSection
        id="liability"
        :number="9"
        title="Limits on our responsibility"
      >
        <p>
          The service is provided “as available”. We are not liable for indirect
          losses, lost profit, or network and third-party failures. Our total
          liability is capped at fees you paid for the affected service in the
          previous 1 month. Nothing here limits liability that the law does not
          allow us to limit.
        </p>
      </LegalSection>

      <LegalSection
        id="governing-law"
        :number="10"
        title="Changes and governing law"
      >
        <p>
          We will tell you about material changes to these Terms by email or in
          the dashboard. These Terms are governed by the laws of Nigeria. We
          will try to resolve disputes by discussion first.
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
                Questions about these terms?
              </h2>
              <p
                v-motion-fade-visible-once
                :delay="300"
                class="text-muted-foreground mt-3 leading-relaxed"
              >
                Send us an email, or read how we handle your data in our Privacy
                Policy.
              </p>
            </div>
            <div
              v-motion-fade-visible-once
              :delay="400"
              class="flex shrink-0 flex-wrap gap-3"
            >
              <a
                href="mailto:info@multitexter.com"
                class="bg-primary dark:text-dark-blue hover:bg-primary/85 focus-visible:ring-primary/40 inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold text-white transition-colors ease-in outline-none focus-visible:ring-3"
              >
                <Mail class="size-4" />
                info@multitexter.com
              </a>
              <NuxtLink
                to="/privacy-policy"
                class="border-border hover:bg-primary/10 focus-visible:ring-primary/30 inline-flex h-11 items-center rounded-lg border px-6 text-sm font-semibold transition-colors ease-in outline-none focus-visible:ring-3"
              >
                Privacy Policy
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CircleCheck, Mail, TriangleAlert } from '@lucide/vue'

const sections = [
  { id: 'eligibility', label: 'Who can use it' },
  { id: 'account', label: 'Your account' },
  { id: 'services', label: 'What we provide' },
  { id: 'sending-messages', label: 'Sending messages' },
  { id: 'payments', label: 'Payments and units' },
  { id: 'cancelling', label: 'Cancelling your account' },
  { id: 'dormant-accounts', label: 'Dormant accounts' },
  { id: 'ending-access', label: 'Ending your access' },
  { id: 'liability', label: 'Limits on liability' },
  { id: 'governing-law', label: 'Changes and governing law' },
]

const dormantSteps = [
  'Email you at least 5 warnings, the first at year 5 and the last at least 5 working days before closure, saying that your units will expire and your account will be closed.',
  'Close the account and delete your personal data if you do not log in or respond.',
]

const activeId = ref('eligibility')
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
