<template>
<view class="page-shell page-shell--social safe-top screen health">
  <text class="watermark">HEALTH</text>
  <view class="content">
    <view class="row between"><view><view class="title">运动健康</view><text class="muted">{{ health.watchConnected ? '状态满分 · Apple Watch 实时同步' : 'Apple Watch 尚未连接' }}</text></view>
      <text class="pill" @tap="profile">⌚ {{ health.watchConnected ? '已连接' : '未连接' }}</text></view>
    <view class="vital card row between"><view><view class="row"><text class="chip">活力指数 <text class="score">{{ health.vitalityScore }}</text></text><text class="advice">适宜中高强度有氧</text></view><view class="muted">建议今日完成 5km 节奏跑或飞盘有氧</view></view>
      <image class="avatar" :src="appStore.user.avatar" mode="aspectFill" @tap="profile" /></view>
    <view class="grid">
      <view class="card metric"><view class="row between">今日步数<text class="icon energy">ϟ</text></view>
        <view class="row steps"><view class="ring" :style="{background:ring}"><view /></view><view><view class="count">{{ health.steps.toLocaleString() }}</view><text class="note">目标 {{ health.stepsGoal.toLocaleString() }}</text></view></view>
      </view>
      <view class="card metric"><view class="row between">静息心率<text class="icon heart">♡</text></view><view class="kinetic-num value">{{ health.restingHr }} bpm</view>
        <view class="wave"><view v-for="(segment,i) in pulse" :key="i" :style="segment" /></view>
      </view>
      <view class="card metric"><view class="row between">睡眠恢复<text class="icon moon">☾</text></view><view class="kinetic-num value">{{ health.sleepHours }} h</view>
        <view class="sleep"><view /></view><text class="note purple">深睡 {{ health.deepSleepHours }}h · 恢复优秀</text></view>
      <view class="card metric"><view class="row between">活动消耗<text class="icon fire">♨</text></view><view class="kinetic-num value">{{ health.activeKcal }} kcal</view><text class="note orange">已超每日目标 121%</text></view>
    </view>
    <view class="card checks"><view class="row between"><text class="heading">今日健康打卡</text><text class="chip">{{ completed }} / {{ health.checkins.length }} 完成</text></view>
      <view v-for="item in health.checkins" :key="item.id" class="task row" :class="{done:item.done}" @tap="toggle(item)">
        <view class="check">{{ item.done ? '✓' : '' }}</view><view class="copy"><view>{{ item.title }}</view><text class="note">{{ item.id==='hc1' && !item.done ? '运动后及时补水' : item.sub }}</text></view><text class="pts">{{ item.pts }}</text>
      </view>
    </view>
  </view>
  <FloatingTabBar current="health" />
</view>
</template>

<script setup>
import { computed } from 'vue'
import FloatingTabBar from '@/components/FloatingTabBar.vue'
import { appStore, toggleHealthCheckin } from '@/store/appStore.js'
const health = appStore.health
const completed = computed(() => health.checkins.filter(item => item.done).length)
const ring = computed(() => 'conic-gradient(#0dbb81 '+Math.min(100,health.steps/health.stepsGoal*100)+'%, #e4f2ea 0)')
const points = [[0,35],[46,35],[65,5],[84,48],[102,20],[125,35],[174,35],[192,2],[211,45],[230,24],[265,32]]
const pulse = points.slice(1).map(([x,y], i) => {
  const [px,py] = points[i]
  return {left:uni.upx2px(px)+'px', top:uni.upx2px(py)+'px',width:uni.upx2px(Math.hypot(x-px,y-py)+2)+'px', transform:'rotate('+Math.atan2(y-py,x-px)+'rad)'}
})
function toggle(item) {
  appStore.user.points += Number(item.pts) * (item.done ? -1 : 1)
  toggleHealthCheckin(item.id)
}
function profile() { uni.navigateTo({url:'/pages/profile/index'}) }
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

.health { background:radial-gradient(ellipse 75% 22% at 18% 0%,#cef8e6,transparent),radial-gradient(ellipse 80% 25% at 85% 5%,#d9edff,transparent),#f5f8fa; }
.health .watermark { color:#137ac8; right:-14rpx; }
.title { font-size:52rpx; font-weight:900; line-height:1.15; }.vital { margin:22rpx 0; padding:26rpx 30rpx; background:linear-gradient(170deg,#fff,#ebfaf4); }.vital .muted { margin-top:7rpx; }.advice { font-size:21rpx; color:#009167; font-weight:750; }.score { font-size:24rpx; }.vital .chip { background:linear-gradient(110deg,#bcf343,#dcff86); }.avatar { width:78rpx; height:78rpx; border:4rpx solid white; border-radius:28rpx; }
.grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:24rpx; }.metric { padding:26rpx 24rpx; overflow:hidden; }.metric>.row:first-child { color:#465673; font-weight:700; font-size:23rpx; }.icon { display:flex; align-items:center; justify-content:center; border-radius:17rpx; width:54rpx; height:54rpx; font-size:38rpx; }.energy { background:#d9f8de; color:#07903e; }.heart { background:#ffe7ed; color:#ff245a; }.moon { background:#eeeaff; color:#723cff; }.fire { background:#fff1d9; color:#ed7900; }
.steps { margin:22rpx 0 7rpx; gap:16rpx; }.ring { width:120rpx; height:120rpx; padding:14rpx; border-radius:50%; flex-shrink:0; }.ring view { border-radius:50%; height:100%; background:white; }.count { font-size:40rpx; font-weight:850; }.note { font-size:19rpx; color:#63738f; }.value { font-size:40rpx; margin:18rpx 0; }.wave { height:50rpx; position:relative; overflow:hidden; }.wave view { position:absolute; height:4rpx; background:#ff355c; transform-origin:0 50%; }.sleep { width:100%; height:5rpx; background:#eee9ff; margin:-6rpx 0 7rpx; border-radius:10rpx; }.sleep view { width:31%; height:100%; background:#9469fb; }.purple { color:#7747de; }.orange { color:#ce6a00; }
.checks { margin-top:24rpx; padding:24rpx 28rpx; }.task { padding:15rpx 18rpx; background:#f7f9fc; border-radius:25rpx; margin-top:16rpx; gap:18rpx; font-size:23rpx; font-weight:700; }.task.done { background:#f4faf6; }.check { width:41rpx; height:41rpx; border-radius:50%; background:#e3e9f0; text-align:center; line-height:41rpx; }.done .check { background:#141619; color:#ccff4e; }.copy { flex:1; }.copy .note { font-weight:500; }.pts { color:#98a6b9; }.done .pts { color:#00b873; }
</style>