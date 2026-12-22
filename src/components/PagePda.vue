<template>
  <div id="page-pda" class="page">
    <div class="pda-page-wrap">
      <section class="pd">
        <header>
          <h2>{{ t('pdaTitle') }}</h2>
          <div class="be-segments">
            <button v-for="(label,i) in labels" :key="i" :aria-pressed="mode===i" :disabled="i===2 && selected.length<2" @click="mode=i">{{ label }}</button>
          </div>
          <input v-if="mode!==2" type="search" v-model.trim="query" :placeholder="en?'Search model':'搜索型号'" :aria-label="en?'Search model':'搜索型号'">
          <button v-if="mode!==2" class="mobile" @click="sheet=true">{{ en?'Filters':'筛选' }} · {{ active.length }}</button>
        </header>
        <template v-if="mode!==2">
          <div class="filters" :class="{sheet}" @click.self="sheet=false">
            <div class="fields">
              <label v-for="f in ordered" :key="f.key" v-show="sheet || more || basic.includes(f.key)" :class="{extra:!basic.includes(f.key)}">
                {{ t(f.label) }}
                <select v-model="filters[f.key]" :class="{applied:filters[f.key]}">
                  <option value="">{{ t('pdaAll') }}</option>
                  <option v-for="[value,label] in options(f)" :key="value" :value="value">{{ label }}</option>
                </select>
              </label>
              <button class="expand" @click="more=!more" :aria-expanded="more">{{ more?(en?'Less':'收起筛选'):(en?'More':'更多筛选') }}
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" :style="{transform:more?'rotate(180deg)':''}"><path d="m3 6 5 5 5-5"/></svg>
              </button>
              <button class="mobile" @click="resetFilters">{{ en?'Reset':'重置' }}</button>
              <button class="mobile primary" @click="sheet=false">{{ en?'Show':'查看' }} {{ filteredModels.length }}</button>
            </div>
          </div>
          <div class="tools">
            <b aria-live="polite">{{ t('pdaCount',filteredModels.length) }}</b>
            <button v-for="f in active" :key="f.key" class="chip" @click="filters[f.key]=''">{{ t(f.label) }} · {{ options(f).find(o=>o[0]===filters[f.key])?.[1] }} ×</button>
            <button v-if="active.length || query" @click="resetFilters">{{ en?'Reset':'重置筛选' }}</button>
          </div>
        </template>
        <div v-else class="tools">
          <label><input type="checkbox" v-model="diffOnly"> {{ en?'Differences only':'仅显示差异' }}</label>
          <button @click="exportCsv">{{ en?'Export':'导出' }} CSV</button>
        </div>
        <div class="empty" v-if="!pdaData || !shown.length">{{ !pdaData?'…':t('pdaEmpty') }}</div>
        <div v-else-if="mode===0" class="scroll list">
          <div class="line head"><span>{{ t('pdaModelCol') }}</span><span v-for="c in cols" :key="c">{{ c }}</span><span>{{ en?'Details':'详情' }}</span></div>
          <div class="line item" v-for="m in shown" :key="m.sub" :class="{picked:selected.includes(m.sub)}">
            <label><input type="checkbox" v-model="selected" :value="m.sub" :disabled="locked(m)" :aria-label="(en?'Compare ':'对比 ')+m.sub"><strong>{{ m.sub }}</strong></label>
            <span v-for="(v,i) in summary(m)" :key="i"><small>{{ cols[i] }}</small>{{ v || '—' }}</span>
            <button class="link" @click="open(m)">{{ en?'Details':'详情' }} <UiIcon name="arrowRight"/></button>
          </div>
        </div>
        <div v-else class="scroll" :key="mode">
          <table :style="{minWidth:(128+shown.length*175)+'px'}">
            <thead><tr><th>{{ t('pdaModelCol') }}</th><th v-for="m in shown" :key="m.sub">
              <label><input type="checkbox" v-model="selected" :value="m.sub" :disabled="locked(m)">{{ m.sub }}</label>
            </th></tr></thead>
            <tbody v-for="g in groups" :key="g.title">
              <tr class="group"><th :colspan="shown.length+1"><button @click="toggle(g.title)" :aria-expanded="!closed.includes(g.title)">{{ closed.includes(g.title)?'+':'−' }} {{ g.title }} · {{ g.keys.length }}</button></th></tr>
              <tr v-for="p in g.keys" v-show="!closed.includes(g.title)" :key="p" :class="{different:mode===2 && differs(p)}">
                <th>{{ p }}</th><td v-for="m in shown" :key="m.sub">{{ m.params[p] || '—' }}</td>
              </tr>
            </tbody>
          </table>
          <div v-if="!groups.length" class="empty">{{ en?'No differences':'所选型号参数相同' }}</div>
        </div>
        <footer v-if="selected.length">
          <b>{{ en?'Selected':'已选' }} {{ selected.length }}/4</b>
          <div class="chips"><button v-for="s in selected" :key="s" @click="selected=selected.filter(x=>x!==s)">{{ s }} ×</button></div>
          <button @click="selected=[]">{{ en?'Clear':'清空' }}</button>
          <button class="primary" :disabled="mode!==2 && selected.length<2" @click="mode=mode===2?0:2">{{ mode===2?(en?'Replace':'返回更换'):(en?'Compare':'开始对比') }}</button>
        </footer>
        <dialog ref="drawer" @click.self="drawer.close()">
          <article v-if="detail">
            <header><strong>{{ detail.sub }}</strong><button @click="drawer.close()">{{ en?'Close':'关闭' }} ×</button></header>
            <details v-for="g in sections" :key="g.title" open>
              <summary>{{ g.title }}</summary>
              <div v-for="p in g.keys" :key="p" class="spec"><b>{{ p }}</b><span>{{ detail.params[p] || '—' }}</span></div>
            </details>
            <footer><label><input type="checkbox" v-model="selected" :value="detail.sub" :disabled="locked(detail)">{{ en?'Compare':'加入对比' }} · {{ selected.length }}/4</label></footer>
          </article>
        </dialog>
      </section>
    </div>
  </div>
</template>
<script setup>
import UiIcon from "./UiIcon.vue"
import { ref, reactive, computed, watch } from 'vue'
import { useI18n } from '../composables/useI18n'
import { useGlobalData } from '../composables/useLegacy'

const { currentLang, t } = useI18n()
const pdaDataRef = useGlobalData('PDA_DATA')
const pdaData = computed(() => pdaDataRef.value)


function pdaIpValue(m) {
  var v = (m.params['IP防护等级'] || '').toUpperCase()
  var mch = v.match(/IP\d+/)
  return mch ? mch[0] : v
}
function pdaNfcText(m) {
  var v = m.params['工作频率'] || m.params['NFC/工作频率'] || ''
  if (!v || v.indexOf('不支持') !== -1) return 'no'
  return v.includes('选配') ? 'optional' : 'yes'
}
function pdaBluetoothValue(m) {
  var v = (m.params['蓝牙'] || '').trim()
  var match = v.match(/BT\s*(\d+(?:\.\d+)?)/i)
  return match ? 'BT' + match[1] : v
}
function pdaOsValue(m) {
  var v = (m.params['操作系统'] || '').match(/Android\s*V?(\d+(?:\.\d+)?)/i)
  return v ? 'Android ' + v[1] : (m.params['操作系统'] || '').trim()
}
function pdaScreenValue(m) {
  var v = (m.params['显示屏'] || '').match(/(\d+(?:\.\d+)?)英寸/)
  return v ? v[1] + '英寸' : ''
}
function pdaCpuValue(m) {
  var v = (m.params['处理器'] || '').match(/(\d+\.\d+)\s*GHz/)
  return v ? v[1] + 'GHz' : ''
}
function pdaOcrText(m) {
  var v = (m.params['OCR'] || '').trim()
  if (!v || v.indexOf('不支持') !== -1) return 'no'
  return 'yes'
}
function pdaBatteryValue(m) {
  var v = (m.params['电池'] || '').match(/(\d+)\s*mAh/)
  return v ? v[1] + 'mAh' : ''
}

const filterDefs = [
  { key: 'series', label: 'pdaSeries', get: function (m) { return m.main } },
  { key: 'ip', label: 'pdaIp', get: pdaIpValue },
  { key: 'nfc', label: 'pdaNfc', get: pdaNfcText, values: [['yes', 'pdaSupported'], ['no', 'pdaNotSupported']] },
  { key: 'bluetooth', label: 'pdaBluetooth', get: pdaBluetoothValue },
  { key: 'os', label: 'pdaOs', get: pdaOsValue },
  { key: 'screen', label: 'pdaScreen', get: pdaScreenValue },
  { key: 'cpu', label: 'pdaCpu', get: pdaCpuValue },
  { key: 'ocr', label: 'pdaOcr', get: pdaOcrText, values: [['yes', 'pdaSupported'], ['no', 'pdaNotSupported']] },
  { key: 'battery', label: 'pdaBattery', get: pdaBatteryValue }
]

const filters = reactive(Object.fromEntries(filterDefs.map(f=>[f.key,''])))

const filterOptions = computed(() => {
  var models = (pdaData.value && pdaData.value.models) || []
  var out = {}
  filterDefs.forEach(function (f) {
    var vals = []
    models.forEach(function (m) {
      var v = f.get(m)
      if (!v) return
      if (Array.isArray(v)) {
        v.forEach(function (x) { if (x && vals.indexOf(x) === -1) vals.push(x) })
      } else if (vals.indexOf(v) === -1) {
        vals.push(v)
      }
    })
    out[f.key] = vals
  })
  return out
})

const filteredModels = computed(() => {
  var data = pdaData.value
  if (!data) return []
  return data.models.filter(function (m) {
    if (!m.sub.toLowerCase().includes(query.value.toLowerCase())) return false
    for (var i = 0; i < filterDefs.length; i++) {
      var f = filterDefs[i]
      var val = filters[f.key]
      if (!val) continue
      var mv = f.get(m)
      if (Array.isArray(mv)) {
        if (mv.indexOf(val) === -1) return false
      } else if (mv !== val) {
        return false
      }
    }
    return true
  })
})

const en = computed(() => currentLang.value === 'en')
const labels = computed(() => en.value ? ['Models','All specs','Compare'] : ['型号列表','全部参数','自由对比'])
const mode = ref(0), more = ref(false), sheet = ref(false), query = ref('')
const selected = ref([]), diffOnly = ref(false), closed = ref([])
const drawer = ref(null), detail = ref(null)
const basic = ['series','ip','nfc','bluetooth','ocr']
const ordered = [...basic.map(k=>filterDefs.find(f=>f.key===k)), ...filterDefs.filter(f=>!basic.includes(f.key))]
const active = computed(()=>ordered.filter(f=>filters[f.key]))
function options(f) {
  if (f.key==='nfc') return [['yes',t('pdaSupported')],['optional',en.value?'Optional':'选配'],['no',t('pdaNotSupported')]]
  if (f.values) return f.values.map(([v,k])=>[v,t(k)])
  return (filterOptions.value[f.key]||[]).map(v=>[v,v])
}
function resetFilters() {
  query.value=''
  for (const f of filterDefs) filters[f.key]=''
}
const cols = computed(()=>en.value?['OS','Screen','RAM / ROM','Bluetooth','NFC','IP','Battery']:['系统','屏幕','运行 / 存储','蓝牙','NFC','防护','电池'])
function summary(m) {
  return [pdaOsValue(m),pdaScreenValue(m).replace('英寸','″'),m.params['内存']?.replace(/RAM |ROM /g,'').replace('，',' / '),pdaBluetoothValue(m),options(filterDefs[2]).find(x=>x[0]===pdaNfcText(m))[1],pdaIpValue(m),pdaBatteryValue(m)]
}
const shown = computed(()=>mode.value===2 ? selected.value.map(s=>pdaData.value.models.find(m=>m.sub===s)) : filteredModels.value)
watch(selected, list=>{if(list.length<2 && mode.value===2) mode.value=0})
function locked(m) {return selected.value.length>=4 && !selected.value.includes(m.sub)}
function open(m) {detail.value=m; drawer.value.showModal(); drawer.value.scrollTop=0}
function differs(p) {return new Set(shown.value.map(m=>m.params[p]||'')).size>1}
const sections = computed(()=>{
  const keys=pdaData.value?.paramOrder||[]
  const names=en.value?['Scanning','Hardware','NFC','Power & ports','Connectivity','Environment','Safety & certification']:['读码性能','硬件配置','NFC 读写','接口与电池','通信与定位','结构与环境','安全与认证']
  const starts=[0,6,17,20,22,26,33]
  return starts.map((start,i)=>({title:names[i],keys:keys.slice(start,starts[i+1])}))
})
const groups=computed(()=>sections.value.map(g=>({...g,keys:g.keys.filter(p=>mode.value!==2||!diffOnly.value||differs(p))})).filter(g=>g.keys.length))
function toggle(title) {
  closed.value=closed.value.includes(title)?closed.value.filter(x=>x!==title):[...closed.value,title]
}
function exportCsv() {
  const rows=[[t('pdaModelCol'),...shown.value.map(m=>m.sub)],...groups.value.flatMap(g=>g.keys.map(p=>[p,...shown.value.map(m=>m.params[p]||'—')]))]
  const csv=rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}))
  a.download='PDA-comparison.csv'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
</script>
<style scoped>
.pd{
  --action:#ac4300;
  --caption:#506176;
  --hover:#edf3fb;
  --highlight:#fff3e7;
  display:flex;flex-direction:column;min-width:0;flex:1;position:relative;
  background:var(--bg-card);border:1px solid var(--border-light);border-radius:16px;
  color:var(--text-primary);overflow:hidden;font-size:14px;line-height:1.5;
  font-variant-numeric:tabular-nums;container-type:inline-size;
}
.dark .pd{--action:#ffac72;--caption:#b0bfd0;--hover:#203047;--highlight:#392719}
header,.tools,footer,.chips,label,.link{display:flex;align-items:center;gap:10px}
header,footer{padding:14px 18px;flex-wrap:wrap;justify-content:space-between;background:var(--bg-card)}
h2{font-size:20px;line-height:1.35}
.pd .be-segments button{font-size:13px}
.pd .be-segments button[aria-pressed=true]{color:var(--text-primary);font-weight:700}
button,select,input{font:inherit;color:inherit;cursor:pointer}
button{border:0;background:none;padding:7px 10px;font-weight:600;border-radius:20px}
button:disabled{opacity:.45;cursor:not-allowed}
button:enabled:hover,.link{color:var(--action)}
label{font:inherit;color:inherit;letter-spacing:normal;text-transform:none;margin:0}
input[type=search],select{border:1px solid var(--border);background-color:var(--bg-card);border-radius:9px;padding:8px 10px;min-width:0}
select{padding-right:28px}
input[type=search]{width:min(240px,32%);cursor:text;background:var(--bg-panel)}
input[type=checkbox]{appearance:auto;-webkit-appearance:checkbox;padding:0;width:16px;height:16px;flex:none;accent-color:var(--brand-red)}
thead label{color:#fff;font-size:14px;font-weight:600}
.fields{display:grid;grid-template-columns:1.4fr repeat(4,1fr) auto;padding:12px 18px;background:var(--bg-panel);gap:12px;align-items:end}
.fields label{display:grid;min-width:0;gap:6px;font-size:13px;font-weight:600;color:var(--caption)}
.fields select{font-size:14px;color:var(--text-primary);font-weight:400}
select.applied{border-color:var(--brand-red)}
.mobile,small{display:none}
.tools{padding:7px 18px;min-height:44px;overflow:auto;white-space:nowrap;flex:none}
.tools b{margin-right:auto}
.chip,.chips button{background:var(--bg-panel);font-size:13px;white-space:nowrap}
.scroll,.chips{overflow:auto;min-width:0}
.scroll{flex:1}
.pd *{scrollbar-width:none}
.pd *::-webkit-scrollbar{display:none}
.line{display:grid;grid-template-columns:2.3fr 1fr .65fr 1.25fr .7fr .65fr .6fr .95fr .7fr;align-items:center;gap:8px;padding:14px 16px;border-bottom:1px solid var(--border-light);overflow-wrap:anywhere}
.line label{min-width:0;cursor:pointer}
.head,thead th{background:var(--navy-2);color:white;position:sticky;top:0;z-index:2;font-weight:600}
.item:nth-child(odd){background:var(--bg-panel)}
.line strong{font-size:15px;font-weight:600;color:var(--text-primary)}
.head{font-size:13px;padding-block:12px}
.item{color:var(--text-secondary)}
.item:hover:not(.picked){background:var(--hover)}
.item.picked,.different td,.different th{background:var(--highlight);color:var(--text-primary)}
.different th,.group button{color:var(--action)}
.item :is(.link,strong){line-height:1.45}
.item.picked,.different th{box-shadow:inset 3px 0 var(--brand-red)}
.link{gap:3px;padding:0}
.link :deep(svg){width:14px}
footer{border-top:1px solid var(--border);box-shadow:0 -4px 16px #0a162809;flex:none}
.chips{flex:1}
button.primary,button.primary:hover{background:var(--brand-red);color:#0a1628;padding:10px 16px;font-weight:700}
table{border-spacing:0;table-layout:fixed;width:100%;text-align:left}
td,th,.spec{padding:12px;border-bottom:1px solid var(--border);overflow-wrap:anywhere;white-space:pre-line;line-height:1.6}
th:first-child{width:128px;position:sticky;left:0}
thead th:first-child{z-index:3}
tbody th{background:var(--bg-panel)}
.group th{padding:3px;background:var(--bg-panel);color:var(--brand-red-dk)}
.group button{position:sticky;left:6px}
dialog{margin:0 0 0 auto;border:none;width:min(480px,100%);height:100dvh;max-height:100%;max-width:100%;background:var(--bg-card);color:inherit}
dialog::backdrop,.filters.sheet{background:#0a162866;backdrop-filter:blur(8px)}
dialog header,dialog footer{position:sticky;top:0;bottom:0}
dialog header{background:var(--navy-2);color:white;font-size:16px;overflow-wrap:anywhere}
dialog header button:hover{color:#ffbc8a}
summary{padding:14px;background:var(--bg-panel);cursor:pointer;font-weight:bold}
.spec{display:grid;grid-template-columns:32% 1fr;gap:14px}
.spec b{color:var(--text-secondary)}
.empty{text-align:center;padding:40px 10px}
@media(prefers-reduced-motion:no-preference){
dialog[open]{animation:slide .35s cubic-bezier(.32,.72,0,1)}
.item,.sheet .fields,details[open] .spec{animation:be-in .2s var(--be-out)}
@keyframes slide{from{transform:translateX(100%)}}
}
@container(max-width:960px){
.head{display:none}
.list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,345px),1fr));gap:10px;padding:10px;align-content:start;background:var(--bg-panel)}
.item{grid-template-columns:repeat(3,1fr);border:1px solid var(--border);border-radius:14px;gap:12px 6px;font-size:14px;color:var(--text-primary)}
.item:not(.picked):not(:hover){background:var(--bg-card)}
.item label{grid-column:1/-1;padding-bottom:10px;border-bottom:1px solid var(--border-light)}
small{display:block;color:var(--caption);font-size:12px;margin-bottom:3px}
.link{grid-column:3;justify-self:end}
.fields{grid-template-columns:repeat(3,1fr);max-height:32vh;overflow:auto}
}
@container(max-width:380px){
  .item{grid-template-columns:repeat(2,minmax(0,1fr))}
  .link{grid-column:2}
}
@container(max-width:700px){
.mobile{display:block}
header,footer{padding:10px;gap:6px}
h2{font-size:17px}
header .be-segments{order:3;width:100%}
.be-segments button{flex:1;padding:7px 2px}
input[type=search]{width:40%;flex:1}
.filters{display:none}
.filters.sheet{position:absolute;inset:0;display:flex;align-items:end;z-index:5}
.fields{width:100%;grid-template-columns:repeat(2,minmax(0,1fr));max-height:90%;border-radius:16px 16px 0 0;padding:14px}
.fields .expand{display:none}
.fields .extra{display:grid!important}
.chips{order:-1;flex-basis:100%}
.tools{padding:6px 10px}
th:first-child{width:96px}
}
</style>
