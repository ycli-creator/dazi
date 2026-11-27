<template>
<view class="hud">
  <view class="map">
    <image class="map-photo" src="/static/photos/IMG-02.png" mode="aspectFill" /><view class="lake" /><view class="streets" /><view class="field" />
    <view class="drawing"><view class="remaining" /><view v-for="(line,i) in lines" :key="i" class="segment" :style="line" /><view class="pin start" /><view class="pin runner" /></view>
    <view class="top safe-top row between"><text class="gps">▂▄▆ GPS 强 · {{ route.id==='rt-lake' ? '净月湖环线' : route.name.split(' · ')[0] }}</text>
      <text class="pill" @tap="locked=!locked">{{ locked ? '🔓 解锁' : '🔒 锁屏' }}</text></view>
    <view class="friend row"><image src="/static/avatars/AVT-01.png" mode="aspectFill" />柠檬汽水 · 前方 120m</view>
  </view>
  <view class="panel">
    <view class="handle" /><view class="row muted">校园晨跑{{ running ? '进行中' : '已暂停' }}<text class="chip">目标 {{ progress }}%</text></view>
    <view class="row between reading"><view><text class="kinetic-num km">{{ distance.toFixed(2) }}</text> km</view><view class="heart"><view>♥ 有氧燃脂区</view><text class="kinetic-num">152 bpm</text></view></view>
    <view class="track"><view class="fill" :style="{width:progress+'%'}" /></view>
    <view class="row metrics"><view v-for="item in metrics" :key="item.label" class="metric"><view class="kinetic-num">{{ item.value }}</view>{{ item.label }}</view></view>
    <view class="controls row between" :class="{disabled:locked}">
      <view class="side" @tap="photo"><view class="orb camera">◎</view>拍沿途</view>
      <view class="pause" @tap="pause">{{ running ? 'Ⅱ' : '▶' }}</view>
      <view class="side" @tap="playlist"><view class="orb music">ϟ</view>{{ tempo ? tempo+' BPM' : '节拍歌单' }}</view>
    </view>
    <view class="finish" @tap="finish" @longpress="finish">{{ locked ? '已锁屏 · 解锁后操作' : '结束并结算' }}</view>
  </view>
</view>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { appStore, finishRunSession } from '@/store/appStore.js'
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
const lines = trace([130,111],[[191,29,320,25,375,100],[443,195,342,284,442,382]])
const route = appStore.routes.find(r => r.id===appStore.selectedRouteId) || appStore.routes[0]
const running = ref(true)
const locked = ref(false)
const elapsed = ref(886)
const tempo = ref(0)
let base = 886
let since = Date.now()
let settled = false
let beatTimer
function tick() {
  if (running.value) elapsed.value = base + Math.floor((Date.now()-since)/1000)
}
const timer = setInterval(tick,1000)
const distance = computed(() => 2.84+(elapsed.value-886)/312)
const calories = computed(() => Math.round(distance.value*65.5))
const pace = computed(() => {
  const seconds = Math.round(elapsed.value/distance.value)
  return String(Math.floor(seconds/60)).padStart(2,'0')+"'"+String(seconds%60).padStart(2,'0')+'"'
})
const progress = computed(() => Math.min(100,Math.round(distance.value/(appStore.user.todayGoalKm || 5)*100)))
const metrics = computed(() => [
  {label:'实时配速',value:pace.value},
  {label:'运动用时',value:Math.floor(elapsed.value/60)+':'+String(elapsed.value%60).padStart(2,'0')},
  {label:'消耗(kcal)',value:calories.value}
])
function pause() {
  if (locked.value || settled) return
  tick()
  base = elapsed.value
  since = Date.now()
  running.value = !running.value
}
function photo() {
  if (locked.value) return
  uni.chooseImage({count:1,sourceType:['camera'],success:result => uni.previewImage({urls:result.tempFilePaths})})
}
function playlist() {
  if (locked.value) return
  uni.showActionSheet({ itemList:['轻松跑 · 160 BPM','节奏跑 · 176 BPM','关闭节拍'],success:({tapIndex}) => {
    clearInterval(beatTimer)
    tempo.value = [160,176,0][tapIndex]
    if (tempo.value) beatTimer = setInterval(() => {
      if (running.value) uni.vibrateShort()
    },60000/tempo.value)
  }})
}
function finish() {
  if (locked.value) return
  if (!settled) {
    tick()
    settled = true
    running.value = false
    appStore.lastRun.routeName = route.name
    finishRunSession({distanceKm:distance.value,durationSec:elapsed.value,pace:pace.value,calories:calories.value})
  }
  uni.redirectTo({url:'/pages/run/summary'})
}
onUnmounted(() => { clearInterval(timer); clearInterval(beatTimer) })
</script>

<style scoped>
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

.hud { min-height:100vh; display:flex; flex-direction:column; background:#e7f3e5; }
.map { flex:1; min-height:max(520rpx,51vh); }.top { position:relative; padding-left:32rpx; padding-right:32rpx; }.gps,.friend { background:#fffffff2; border-radius:50rpx; padding:12rpx 20rpx; font-size:21rpx; font-weight:750; }.top .pill { font-size:20rpx; }.drawing { width:730rpx; height:470rpx; }.remaining { position:absolute; left:351rpx; top:72rpx; width:265rpx; height:317rpx; border:6rpx dashed #b8c8cd; border-left-color:transparent; border-radius:48%; transform:rotate(18deg); }.start { left:130rpx; top:111rpx; }.runner { left:442rpx; top:382rpx; width:36rpx; height:36rpx; margin:-18rpx; border-color:white; box-shadow:0 0 0 12rpx #c4fb55,0 0 0 33rpx #c4fb5566; }.friend { position:absolute; top:39%; right:8%; border:2rpx solid #83dec7; padding:9rpx 18rpx 9rpx 9rpx; }.friend image { width:42rpx; height:42rpx; border-radius:50%; }
.panel { position:relative; padding:26rpx 42rpx calc(32rpx + env(safe-area-inset-bottom)); border-radius:62rpx 62rpx 0 0; background:linear-gradient(95deg,#f8fbeded,#ffffffec); backdrop-filter:blur(26rpx); box-shadow:0 -13rpx 45rpx #183c1f18; }.handle { width:76rpx; height:8rpx; border-radius:8rpx; background:#d5dbd8; margin:0 auto 30rpx; }.reading { margin:16rpx 0 20rpx; color:#495774; font-weight:bold; }.km { font-size:105rpx; line-height:1.2; color:#141619; }.heart { background:#fff0f3; color:#ec2654; font-size:19rpx; border-radius:30rpx; padding:12rpx 22rpx; text-align:center; }.heart text { color:#141619; font-size:33rpx; }.metrics { margin:30rpx 0 40rpx; gap:18rpx; }.metric { flex:1; text-align:center; border-radius:32rpx; border:2rpx solid #eff1ed; background:white; padding:22rpx 0; font-size:22rpx; color:#566483; }.metric .kinetic-num { color:#141619; margin-bottom:5rpx; font-size:38rpx; }
.controls { justify-content:space-around; }.side { text-align:center; color:#42536d; font-size:20rpx; font-weight:700; }.orb,.pause { display:flex; justify-content:center; align-items:center; border-radius:50%; }.orb { width:92rpx; height:92rpx; margin:0 auto 8rpx; color:#162021; border:3rpx solid white; font-size:46rpx; }.camera { background:linear-gradient(45deg,#f3f5e9,#dff4ff); }.music { background:linear-gradient(45deg,#fff,#e5f9bd); }.pause { width:146rpx; height:146rpx; background:#141619; color:#cbfa45; border:7rpx solid #94b23c; box-shadow:0 12rpx 30rpx #627f343e; font-size:46rpx; font-weight:900; }.disabled { opacity:.5; }.finish { margin:21rpx auto 0; padding:12rpx 28rpx; width:fit-content; text-align:center; font-size:23rpx; color:#58635a; }
</style>