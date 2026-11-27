<template>
<view class="page-shell page-shell--run safe-top routes">
  <text class="watermark">ROUTE</text>
  <SubNavBar title="校园热路线" right-text="净月校区" />
  <view class="screen content">
    <view class="map card">
      <image class="map-photo" :src="selected.cover" mode="aspectFill" /><view class="pond" />
      <view class="drawing"><view v-for="(line,i) in lines" :key="i" class="segment" :style="line" /><view v-for="(pin,i) in pins" :key="'pin'+i" class="pin" :style="{left:pin[0]+'px',top:pin[1]+'px',background:colors[i]}" /></view>
      <text class="pill selection">当前选中：{{ selected.name.split(' · ')[0] }} · {{ selected.dist }}</text>
      <text class="runners">{{ selected.runners }} 位校友在跑</text>
    </view>
    <view class="row filters"><text v-for="tab in tabs" :key="tab" class="filter" :class="{on:tab===filter}" @tap="setFilter(tab)">{{ tab }}</text></view>
    <view v-for="route in visible" :key="route.id" class="card route row between" :class="{chosen:selected.id===route.id}" @tap="select(route)">
      <view><view class="row"><text class="heading">{{ route.name }}</text><text class="chip">{{ route.tag }}</text></view><view class="muted">{{ route.meta }}</view></view>
      <view class="right"><view class="kinetic-num">{{ route.dist }}</view><text class="small" @tap.stop="start(route)">去跑</text></view>
    </view>
    <view class="cta-black footer" @tap="start(selected)">按「{{ selected.name }}」立即开跑 ▶</view>
  </view>
</view>
</template>

<script setup>
import { computed, ref } from 'vue'
import SubNavBar from '@/components/SubNavBar.vue'
import { appStore, persistStore } from '@/store/appStore.js'

const tabs = ['全部热路线','湖畔林荫','夜跑照明佳','5K 进阶']
const filter = ref(tabs[0])
const visible = computed(() => appStore.routes.filter(r => filter.value===tabs[0] || r.category===filter.value))
const selected = computed(() => appStore.routes.find(r => r.id===appStore.selectedRouteId) || appStore.routes[0])
function select(route) {
  appStore.selectedRouteId = route.id
  persistStore()
}
function setFilter(tab) {
  filter.value = tab
  if (!visible.value.includes(selected.value) && visible.value.length) select(visible.value[0])
}
function start(route) {
  select(route)
  uni.navigateTo({url:'/pages/run/hud'})
}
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
const paths = {
  'rt-lake': [[68,242],[72,95,254,17,398,85],[505,136,569,53,608,110],[610,205,438,273,291,263],[178,247,115,277,68,242]],
  'rt-track': [[85,205],[72,139,113,105,180,100],[280,90,400,83,482,76],[594,61,623,197,500,217],[378,225,257,236,173,240],[128,243,99,238,85,205]],
  'rt-5k': [[66,227],[122,215,128,130,213,144],[320,168,265,61,393,72],[486,78,417,189,531,189],[569,189,596,151,612,139]]
}
const path = computed(() => paths[selected.value.id] || paths['rt-lake'])
const lines = computed(() => trace(path.value[0],path.value.slice(1)))
const pins = computed(() => [path.value[0],path.value[1].slice(-2),path.value[2].slice(-2)].map(point => point.map(n => uni.upx2px(n))))
const colors = ['#151719','#22c55e','#713df3']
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

.routes { padding-bottom:calc(150rpx + env(safe-area-inset-bottom)); }
.map { height:386rpx; background:linear-gradient(150deg,#e4f6ee,#d9f4ff); margin-top:12rpx; border-radius:48rpx; }
.map-photo { opacity:.12; }.pond { position:absolute; width:40%; height:42%; left:10%; bottom:23%; border-radius:50%; background:#bde1fc; }
.drawing { width:680rpx; height:310rpx; }.segment { height:9rpx; background:#62a900; box-shadow:0 0 8rpx #67b92c55; }
.selection,.runners { position:absolute; }.selection { top:24rpx; left:24rpx; font-size:20rpx; }.runners { right:20rpx; bottom:26rpx; border-radius:40rpx; background:white; color:#08af64; padding:7rpx 18rpx; font-size:21rpx; font-weight:750; }
.filters { margin:24rpx 0; gap:8rpx; }.filter { border-radius:40rpx; padding:12rpx 16rpx; font-size:22rpx; background:#fff; white-space:nowrap; }.filter.on,.chosen .small { background:#141619; color:#cefc50; }
.route { margin-bottom:24rpx; padding:25rpx 24rpx; min-height:152rpx; }.chosen { border:3rpx solid #141619; }.route .row { gap:8rpx; }.route .chip { font-size:18rpx; padding:4rpx 10rpx; background:#f1f4f6; }.chosen .chip { background:#e6faa9; }.muted { margin-top:8rpx; }.right { text-align:right; white-space:nowrap; }.right .kinetic-num { font-size:36rpx; }.small { display:inline-block; font-weight:700; border-radius:30rpx; background:#eff2f5; padding:5rpx 20rpx; font-size:22rpx; }.footer { position:fixed; bottom:calc(28rpx + env(safe-area-inset-bottom)); left:32rpx; right:32rpx; height:96rpx; }
</style>