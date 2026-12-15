<template>
  <div>
    <FaqHero />
    <FaqSectionTwo />
  </div>
</template>

<script setup lang="ts">
usePageSeo({
  title: 'Bulk SMS FAQs',
  description:
    'Answers to common questions about Multitexter bulk SMS: registration, pricing and funding, delivery reports, Sender IDs, contacts and the SMS API.',
})

const { categories, answerText } = useFaqs()

useSchemaOrg([
  defineWebPage({ '@type': 'FAQPage' }),
  ...categories.flatMap(({ faqs }) =>
    faqs.map((faq) =>
      defineQuestion({ name: faq.question, acceptedAnswer: answerText(faq) }),
    ),
  ),
])
</script>
