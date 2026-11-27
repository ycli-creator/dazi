<template>
<view class="page-shell page-shell--run safe-top screen summary">
  <text class="watermark">FINISH</text>
  <view class="content">
    <view class="nav row between"><text class="back" @tap="back">‹</text><image src="/static/typography/TYP-02.png" mode="aspectFit" /><text class="pill" @tap="share">晒战绩 ↗</text></view>
    <view class="map card">
      <image class="map-photo" src="/static/photos/IMG-02.png" mode="aspectFill" /><view class="lake" /><view class="streets" /><view class="field" />
      <view class="drawing"><view v-for="(line,i) in lines" :key="i" class="segment" :style="line" /><view class="pin start" /><view class="pin end" /></view>
      <view class="badges row between"><text>● {{ run.routeName }}</text><text class="time">{{ run.timeRange }}</text></view>
      <view class="achievement row between"><view><view class="row muted">本次有效里程 <text v-if="run.pb" class="chip">PB 个人最佳</text></view><view class="total"><text class="kinetic-num">{{ run.distanceKm.toFixed(2) }}</text> km</view></view>
        <view class="burn"><text class="muted">消耗热量</text><view class="kinetic-num">{{ run.calories }} kcal</view></view></view>
    </view>
    <view class="card award row between"><view><view class="heading">{{ run.qualified ? '✓ 今日校园跑已达标！' : '✓ 本次自由跑已记录' }}</view><text>计入本学期阳光体育成绩 · 积分 +45</text></view><image src="/static/mascot/ILL-02.png" mode="aspectFit" /></view>
    <view class="grid"><view v-for="item in metrics" :key="item.label" class="metric card row">
      <view class="symbol" :style="{background:item.bg,color:item.color}">{{ item.icon }}</view><view><view class="muted">{{ item.label }}</view><view class="kinetic-num">{{ item.value }}</view></view>
    </view></view>
    <view class="card splits"><view class="row between"><text class="heading">每公里分段配速</text><text v-if="fastest" class="chip">最快 {{ fastest.pace }} / km</text></view>
      <view class="chart"><view v-for="s in run.splits" :key="s.km" class="column"><view class="bar" :class="{best:s===fastest}" :style="{height:s.pct+'%'}" /><text>{{ s.km }}</text></view></view>
    </view>
  </view>
  <view class="footer row"><text class="save" @tap="save">保存长图</text><view class="cta-black" @tap="sync">同步战绩到搭子圈 ↗</view></view>
</view>
</template>

<script setup>
import { computed } from 'vue'
import { appStore, persistStore } from '@/store/appStore.js'
// Sample the cubic route in map coordinates so it renders with native view tags.
function trace(start, curves) {
  const segments = []
  let previous = start
  for (const [cx, cy, dx, dy, x, y] of curves) {
    for (let step = 1; step <= 18; step++) {
      const t = step / 18
      const u = 1 - t
      const next = [u**3*start[0]+3*u*u*t*cx+3*u*t*t*dx+t**3*x,
        u**3*start[1]+3*u*u*t*cy+3*u*t*t*dy+t**3*y]
      const vx = next[0] - previous[0]
      const vy = next[1] - previous[1]
      segments.push({ left:uni.upx2px(previous[0])+'px', top:uni.upx2px(previous[1])+'px',
        width:uni.upx2px(Math.hypot(vx,vy)+2)+'px', transform:'rotate('+Math.atan2(vy,vx)+'rad)' })
      previous = next
    }
    start = [x,y]
  }
  return segments
}
const lines = trace([78,85],[[142,10,263,30,303,78],[351,134,304,229,429,225],[559,221,599,86,530,63],[485,47,426,77,383,120]])
const run = computed(() => appStore.lastRun)
const duration = computed(() => Math.floor(run.value.durationSec/60)+':'+String(run.value.durationSec%60).padStart(2,'0'))
const metrics = computed(() => [
  {label:'平均配速',value:run.value.pace,icon:'ϟ',bg:'#d8f8df',color:'#039747'},
  {label:'运动时长',value:duration.value,icon:'◷',bg:'#e1f2ff',color:'#0087cc'},
  {label:'平均心率',value:run.value.avgHr+' bpm',icon:'♡',bg:'#ffe7ec',color:'#ff1950'},
  {label:'平均步频',value:run.value.cadence+' spm',icon:'▥',bg:'#eee8ff',color:'#813afa'}
])
const fastest = computed(() => run.value.splits.reduce((best,s) => !best || s.pct>best.pct ? s : best,null))
function back() {
  if (getCurrentPages().length>1) uni.navigateBack()
  else uni.reLaunch({url:'/pages/run/home'})
}
function sync() {
  appStore.sharedRun = JSON.parse(JSON.stringify(run.value))
  persistStore()
  uni.navigateTo({url:'/pages/community/feed'})
}
function share() {
  uni.showActionSheet({itemList:['复制战绩','保存长图','同步到搭子圈'],success:({tapIndex}) => {
    if (tapIndex===0) uni.setClipboardData({data:run.value.routeName+' · '+run.value.distanceKm+' km · '+duration.value+' · 配速 '+run.value.pace})
    if (tapIndex===1) save()
    if (tapIndex===2) sync()
  }})
}
function save() {
  // #ifdef H5
  const canvas = document.createElement('canvas')
  canvas.width = 750
  canvas.height = 1100
  const ctx = canvas.getContext('2d')
  const wash = ctx.createLinearGradient(0,0,750,1000)
  wash.addColorStop(0,'#d9fa89')
  wash.addColorStop(.5,'#f4faed')
  wash.addColorStop(1,'#ddf5ec')
  ctx.fillStyle = wash
  ctx.fillRect(0,0,750,1100)
  function label(text,x,y,size,bold=false) {
    ctx.fillStyle = '#141619'
    ctx.font = (bold ? 'bold ' : '')+size+'px sans-serif'
    ctx.fillText(text,x,y)
  }
  label('运动结算',50,110,58,true)
  label(run.value.routeName+' · '+run.value.timeRange,50,175,25)
  label(run.value.distanceKm.toFixed(2)+' km',50,330,108,true)
  label('消耗 '+run.value.calories+' kcal',52,395,36)
  metrics.value.forEach((m,i) => {
    const x = 52+(i%2)*340
    const y = 510+Math.floor(i/2)*145
    label(m.label,x,y,26)
    label(m.value,x,y+58,44,true)
  })
  label('每公里分段配速',52,815,30,true)
  run.value.splits.forEach((s,i) => {
    const x = 52+i*133
    ctx.fillStyle = s===fastest.value ? '#18bf67' : '#c2ed81'
    ctx.fillRect(x,990-s.pct,87,s.pct)
    label(s.pace,x,980-s.pct,24)
    label(s.km,x,1030,24)
  })
  const link = document.createElement('a')
  link.download = '校园跑战绩.png'
  link.href = canvas.toDataURL('image/png')
  link.click()
  return
  // #endif
  // #ifdef APP-PLUS
  const bitmap = new plus.nativeObj.Bitmap('run-summary-'+Date.now())
  const failed = () => { bitmap.clear(); uni.showToast({title:'保存失败，请检查相册权限',icon:'none'}) }
  plus.webview.currentWebview().draw(bitmap,() => {
    bitmap.save('_doc/run-summary-'+Date.now()+'.png',{},event => {
      plus.gallery.save(event.target,() => {bitmap.clear(); uni.showToast({title:'已保存到相册'})},failed)
    },failed)
  },failed)
  return
  // #endif
  // #ifndef H5
  // #ifndef APP-PLUS
  uni.showToast({title:'请使用系统截屏保存战绩',icon:'none'})
  // #endif
  // #endif
}
</script>

<style scoped>
.page-shell { background-size:100% 540rpx; background-repeat:no-repeat; }
.screen { padding-left:32rpx; padding-right:32rpx; font-size:24rpx; color:#151719; }
.screen .watermark { top:calc(var(--status-bar-height, 0rpx) + 50rpx); color:#256845; }
.content { position:relative; }
.row { display:flex; align-items:center; gap:12rpx; }
.between { justify-content:space-between; }
.card { background:rgba(255,255,255,.94); border:2rpx solid white; border-radius:38rpx; }
.muted { color:#576582; font-size:22rpx; }
.chip, .pill { display:inline-flex; align-items:center; justify-content:center; border-radius:999rpx; font-weight:750; white-space:nowrap; }
.chip { background:#e4fba7; color:#31460d; padding:3rpx 15rpx; font-size:20rpx; }
.pill { background:#141619; color:#d2ff54; padding:10rpx 22rpx; font-size:22rpx; }
.heading { font-size:26rpx; font-weight:800; }
.track { height:15rpx; overflow:hidden; border-radius:20rpx; background:#e7ece3; }
.fill { height:100%; border-radius:inherit; background:linear-gradient(180deg,#b9f222,#15c765); }
.map { position:relative; overflow:hidden; background-color:#e7f3e5; }
.map-photo { position:absolute; inset:0; width:100%; height:100%; opacity:.09; }
.streets { position:absolute; inset:0; background:linear-gradient(85deg,transparent 61%,#fffffff2 61%,#fffffff2 63%,transparent 63%),linear-gradient(94deg,transparent 32%,#fffffff2 32%,#fffffff2 34%,transparent 34%),linear-gradient(175deg,transparent 20%,white 20%,white 22%,transparent 22%,transparent 51%,white 51%,white 53%,transparent 53%); }
.lake { position:absolute; right:1%; top:11%; width:38%; height:40%; border-radius:45% 60% 40% 55%; background:#c6eeec; }
.field { position:absolute; top:25%; left:5%; width:30%; height:18%; border:5rpx solid white; border-radius:100rpx; background:#dcf1d4; }
.drawing { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); }
.segment { position:absolute; height:10rpx; margin-top:-5rpx; border-radius:6rpx; transform-origin:0 50%; background:#0aba84; }
.pin { position:absolute; width:30rpx; height:30rpx; margin:-15rpx; border:5rpx solid #b7f12e; background:#151719; border-radius:50%; }

.summary { padding-bottom:calc(150rpx + env(safe-area-inset-bottom)); }.nav { height:85rpx; position:relative; }.nav image { width:220rpx; height:52rpx; position:absolute; left:50%; transform:translateX(-50%); }.back { width:62rpx; height:62rpx; line-height:53rpx; background:white; border-radius:50%; font-size:54rpx; text-align:center; }
.map { height:396rpx; margin-top:12rpx; border-radius:42rpx; }.drawing { width:640rpx; height:250rpx; top:31%; }.start { left:78rpx; top:85rpx; }.end { left:383rpx; top:120rpx; border-color:white; background:#0bb783; }.badges,.achievement { position:absolute; left:20rpx; right:20rpx; }.badges { top:18rpx; }.badges text { font-size:19rpx; padding:7rpx 18rpx; border-radius:40rpx; background:white; font-weight:750; }.badges .time { color:#d6ff59; background:#141619; }
.achievement { left:0; right:0; bottom:0; align-items:flex-end; padding:10rpx 26rpx 20rpx; background:linear-gradient(0deg,#f6faf6b8,transparent); }.achievement .chip { font-size:17rpx; padding:3rpx 10rpx; }.total { font-size:26rpx; font-weight:bold; color:#52627a; }.total text { font-size:65rpx; color:#141619; }.burn { text-align:right; }.burn .kinetic-num { font-size:30rpx; }.burn .muted { font-size:19rpx; }
.award { padding:20rpx 28rpx; margin:22rpx 0; background:linear-gradient(8deg,#e6fae5,white); }.award text { color:#00823b; font-size:21rpx; }.award image { width:105rpx; height:105rpx; border-radius:28rpx; background:linear-gradient(35deg,#ecffce,#fff5d2); }
.grid { display:grid; grid-template-columns:1fr 1fr; gap:18rpx; }.metric { padding:21rpx 22rpx; gap:20rpx; border-radius:32rpx; }.metric .kinetic-num { font-size:32rpx; margin-top:6rpx; }.metric .muted { font-size:19rpx; }.symbol { display:flex; align-items:center; justify-content:center; width:72rpx; height:72rpx; border-radius:22rpx; font-size:40rpx; font-weight:800; }
.splits { margin-top:22rpx; padding:24rpx 28rpx; }.chart { display:flex; height:172rpx; margin-top:18rpx; gap:6%; }.column { flex:1; position:relative; height:100%; display:flex; padding-bottom:35rpx; align-items:flex-end; justify-content:center; }.column text { position:absolute; bottom:0; font-size:20rpx; color:#576582; }.bar { width:100%; border-radius:17rpx; background:#dff8a8; animation:rise .5s ease-out; transform-origin:bottom; }.best { background:linear-gradient(90deg,#19c96c,#bbef22); }@keyframes rise { from { transform:scaleY(.12); } to { transform:scaleY(1); } }
.footer { position:fixed; left:32rpx; right:32rpx; bottom:calc(28rpx + env(safe-area-inset-bottom)); gap:20rpx; }.footer .cta-black { flex:1; height:90rpx; font-size:24rpx; box-shadow:none; }.save { padding:0 38rpx; line-height:90rpx; background:white; border:2rpx solid #e7ece6; border-radius:50rpx; font-weight:700; }
</style>