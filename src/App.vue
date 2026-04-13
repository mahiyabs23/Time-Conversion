<script setup lang="ts">
import { computed, ref } from 'vue'

import { COUNTRY_TIMEZONE_MAP, type SupportedCountry } from './config/timezoneMapping'
import { convertUtcToTimeZone, toUtcFromSourceDateTime } from './utils/timezoneConversion'

const countries = Object.keys(COUNTRY_TIMEZONE_MAP) as SupportedCountry[]

const sourceCountry = ref<SupportedCountry>('Norway')
const targetCountry = ref<SupportedCountry>('Bangladesh')
const localDateTime = ref('')
const utcDateTime = ref<Date | null>(null)
const conversionError = ref('')

const sourceTimeZone = computed(() => COUNTRY_TIMEZONE_MAP[sourceCountry.value])
const targetTimeZone = computed(() => COUNTRY_TIMEZONE_MAP[targetCountry.value])

const convertedResult = computed(() => {
  if (!utcDateTime.value) {
    return null
  }

  return convertUtcToTimeZone(utcDateTime.value, targetTimeZone.value)
})

function onDateTimeChange(): void {
  conversionError.value = ''

  if (!localDateTime.value) {
    utcDateTime.value = null
    return
  }

  try {
    utcDateTime.value = toUtcFromSourceDateTime(localDateTime.value, sourceTimeZone.value)
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to convert datetime'
    conversionError.value = errorMessage
    utcDateTime.value = null
  }
}
</script>

<template>
  <main class="container">
    <h1>Time Zone Conversion</h1>
    <p class="intro">
      Select source country and datetime, store internally in UTC, then convert to the target
      timezone.
    </p>

    <section class="card">
      <label>
        <span>Source country/timezone</span>
        <select v-model="sourceCountry" @change="onDateTimeChange">
          <option v-for="country in countries" :key="country" :value="country">
            {{ country }} ({{ COUNTRY_TIMEZONE_MAP[country] }})
          </option>
        </select>
      </label>

      <label>
        <span>Source date and time</span>
        <input v-model="localDateTime" type="datetime-local" @change="onDateTimeChange" />
      </label>

      <label>
        <span>Target country/timezone</span>
        <select v-model="targetCountry">
          <option v-for="country in countries" :key="country" :value="country">
            {{ country }} ({{ COUNTRY_TIMEZONE_MAP[country] }})
          </option>
        </select>
      </label>
    </section>

    <section class="card result">
      <h2>Conversion Result</h2>
      <p v-if="conversionError" class="error">{{ conversionError }}</p>
      <template v-else-if="convertedResult">
        <p><strong>Stored UTC:</strong> {{ convertedResult.isoUtc }}</p>
        <p><strong>Target Timezone:</strong> {{ convertedResult.targetTimeZone }}</p>
        <p><strong>Converted Time:</strong> {{ convertedResult.formattedDateTime }}</p>
      </template>
      <p v-else>Select values to see the converted time.</p>
    </section>
  </main>
</template>
