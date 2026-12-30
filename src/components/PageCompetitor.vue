<template>
    <div class="page" id="page-competitor">
      <div class="cp-page-wrap">
        <div class="cp-page">

          <!-- 工具栏 -->
          <div class="cp-toolbar">
            <div class="cp-search-wrap">
              <input type="text" id="cpSearchInput" class="cp-search-input" v-model="keyword" :placeholder="t('cpSearch')" autocomplete="off">
            </div>
            <div class="cp-filter-wrap">
              <span class="cp-filter-label">{{ t('cpBrandLabel') }}</span>
              <select id="cpBrandSelect" class="cp-brand-select" v-model="brand">
                <option value="all">{{ t('cpBrandAll') }}</option>
                <option v-for="name in brands" :key="name" :value="name">{{ name }}</option>
              </select>
            </div>
            <button class="cp-btn-expand" id="cpExpandAllBtn" @click="toggleExpandAll"><UiIcon :name="allOpen ? 'folder' : 'folderopen'" /> {{ allOpen ? t('cpCollapse') : t('cpExpand') }}</button>
          </div>

          <!-- 状态栏 -->
          <div class="cp-statsbar">
            <span id="cpStatsMsg">{{ t('cpStats', filtered.length) }}</span>
            <span class="cp-statsbar-hint">{{ t('cpStatsHint') }}</span>
          </div>

          <!-- 结果区 -->
          <div class="cp-result-area" id="cpResultArea">
            <div v-if="filtered.length === 0" class="cp-empty cp-empty-state">
              <span class="cp-empty-icon"><UiIcon name="search" /></span>
              <p>{{ t('cpNoMatch') }}<br><span>{{ t('cpNoMatchHint') }}</span></p>
            </div>
            <div v-else class="cp-grid">
              <div v-for="(item, idx) in filtered" :key="idx" class="cp-card">
                <div class="cp-card-header" :aria-expanded="isOpen(idx)" role="button" tabindex="0" @click="toggleCard(idx)" @keydown.enter.prevent="toggleCard(idx)" @keydown.space.prevent="toggleCard(idx)">
                  <div class="cp-card-left">
                    <span class="cp-brand-tag">{{ item.brand }}</span>
                    <span class="cp-model-name">{{ item.model }}</span>
                    <span class="cp-hik-badge"><UiIcon name="link" /> {{ item.hikModel }}</span>
                  </div>
                  <span class="cp-expand-icon">{{ isOpen(idx) ? '▼' : '▶' }}</span>
                </div>
                <div class="cp-card-detail" :class="{ open: isOpen(idx) }">
                  <div class="cp-detail-row" v-if="item.subseries !== item.model">
                    <div class="cp-detail-label"><UiIcon name="link" /> {{ t('cpSubLabel') }}</div>
                    <div class="cp-detail-value">{{ item.subseries }}</div>
                  </div>
                  <div class="cp-detail-row">
                    <div class="cp-detail-label competitor"><UiIcon name="pin" /> {{ t('cpFeatLabel') }}</div>
                    <div class="cp-detail-value competitor-desc">{{ item.competitorDesc }}</div>
                  </div>
                  <div class="cp-detail-row">
                    <div class="cp-detail-label advantage"><UiIcon name="sparkles" /> {{ t('cpAdvLabel') }}</div>
                    <div class="cp-detail-value advantage-text">{{ item.advantageDesc }}</div>
                  </div>
                  <div class="cp-detail-row last">
                    <div class="cp-detail-label"><UiIcon name="target" /> {{ t('cpRecLabel') }}</div>
                    <div class="cp-detail-value"><strong class="cp-hik-model">{{ item.hikModel }}</strong></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from '../composables/useI18n'
import competitorDB from '../data/competitorData'
import UiIcon from './UiIcon.vue'

const { t } = useI18n()

const brands = [...new Set(competitorDB.map(item => item.brand))]
const keyword = ref('')
const brand = ref('all')
const openIds = ref(new Set())

function normalize(str) {
  return (str || '')
    .toLowerCase()
    .replace(/^mv-?/i, '')
    .replace(/[\s\-_/]+/g, '')
}

const filtered = computed(() => {
  const kw = normalize(keyword.value.trim())
  return competitorDB.filter((item) => {
    const brandOK = brand.value === 'all' || item.brand === brand.value
    const kwOK = !kw ||
      [item.brand, item.model, item.subseries, item.hikModel, item.competitorDesc,
       item.model.replace(/DataMan/gi, 'DM')].some(value => normalize(value).includes(kw))
    return brandOK && kwOK
  })
})

const allOpen = computed(() => filtered.value.length > 0 && openIds.value.size === filtered.value.length)

watch(filtered, () => { openIds.value = new Set() })

function isOpen(idx) { return openIds.value.has(idx) }
function toggleCard(idx) {
  const next = new Set(openIds.value)
  if (next.has(idx)) next.delete(idx)
  else next.add(idx)
  openIds.value = next
}
function toggleExpandAll() {
  if (allOpen.value) openIds.value = new Set()
  else openIds.value = new Set(filtered.value.map((_, i) => i))
}
</script>

<style scoped>
.cp-card-left, .cp-detail-value, .cp-model-name, .cp-hik-badge {
  min-width: 0;
  overflow-wrap: anywhere;
  white-space: normal;
}
.cp-detail-value {
  white-space: pre-line;
}
.cp-filter-wrap {
  max-width: 100%;
}
</style>
