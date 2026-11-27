<template>
<view class="page-shell page-shell--run safe-top screen">
  <text class="watermark">RUN!</text>
  <view class="content">
    <view class="row between">
      <text class="campus">东北师大 · {{ appStore.auth.campus }} ▾</text>
      <view class="row"><text class="pill">☀ 22° 适宜开跑</text><image class="avatar" :src="user.avatar" mode="aspectFill" @tap="go('/pages/profile/index')" /></view>
    </view>
    <image class="title" src="/static/typography/TYP-01.png" mode="aspectFit" />
    <view class="muted subtitle">发现校园新路线 · 今日已有 412 位校友开跑</view>
    <view class="goal card">
      <view class="mascot"><image src="/static/mascot/ILL-01.png" mode="aspectFit" /></view>
      <view class="row"><text class="heading">今日校园跑目标</text><text class="chip">已达标 {{ percent }}%</text></view>
      <view class="distance"><text class="kinetic-num">{{ user.todayKm.toFixed(2) }}</text> / {{ user.todayGoalKm.toFixed(1) }} km</view>
      <view class="track"><view class="fill" :style="{width:percent+'%'}" /></view>
      <view class="row"><text class="pill start" @tap="go('/pages/run/hud')">立即开跑 ▶</text><text class="muted">配速 5'18"</text></view>
    </view>
    <view class="week card">
      <view class="row between muted"><view class="row"><text class="chip">本周打卡</text>已连续打卡 4 天</view>11月 ›</view>
      <view class="row between days"><view v-for="(day,i) in days" :key="day" class="day" :class="{today:i===3,future:i>3}">
        <text>{{ day }}</text><text class="date">{{ 10+i }}</text><view class="dot" />
      </view></view>
    </view>
    <view class="shortcuts row between"><view v-for="item in entries" :key="item.label" class="shortcut" @tap="go(item.url)">
      <view class="tile" :style="{background:item.tint}"><image :src="item.icon" mode="aspectFit" /></view>{{ item.label }}
    </view></view>
    <view class="banner" @tap="go('/pages/community/feed')">
      <image src="/static/photos/IMG-01.png" mode="aspectFill" /><view class="scrim" />
      <view class="banner-copy"><view>邀请同校搭子</view><view class="green">组队晨跑赢勋章!</view><view class="detail">2人成团 · 阳光体育积分翻倍</view><text class="pill team">立即组队 ▶</text></view>
    </view>
    <view class="route card row" @tap="go('/pages/run/routes')">
      <image src="/static/photos/IMG-02.png" mode="aspectFill" /><view class="route-copy"><view class="heading">净月湖畔 · 青春环线</view><text class="muted">3.2 km · 爬升 12m · 89位校友正在跑</text></view><text class="go">去跑</text>
    </view>
  </view>
  <FloatingTabBar current="run" />
</view>
</template>

<script setup>
import { computed } from 'vue'
import FloatingTabBar from '@/components/FloatingTabBar.vue'
import { appStore } from '@/store/appStore.js'

const user = appStore.user
const percent = computed(() => Math.min(100, Math.round(user.todayKm / (user.todayGoalKm || 1) * 100)))
const days = ['一','二','三','今','五','六','日']
const entries = [
  {label:'找搭子', icon:'/static/icons_glass/ICO-01.png', tint:'#e3f7d5', url:'/pages/community/feed'},
  {label:'校园赛', icon:'/static/icons_glass/ICO-02.png', tint:'#e6eafa', url:'/pages/events/square'},
  {label:'热路线', icon:'/static/icons_glass/ICO-03.png', tint:'#dff5f6', url:'/pages/run/routes'},
  {label:'排行榜', icon:'/static/icons_glass/ICO-04.png', tint:'#f9f0da', url:'/pages/events/ranking'},
  {label:'领福利', icon:'/static/icons_glass/ICO-05.png', tint:'#fae9ed', url:'/pages/run/perks'}
]
function go(url) { uni.navigateTo({ url }) }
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

.campus { font-size:27rpx; font-weight:800; }
.avatar { width:46rpx; height:46rpx; border-radius:50%; border:3rpx solid white; }
.title { display:block; width:216rpx; height:76rpx; margin:22rpx 0 0; object-position:left center; }
.subtitle { margin:3rpx 0 28rpx; }
.goal { position:relative; padding:28rpx 30rpx 18rpx; background:rgba(255,255,255,.8); box-shadow:var(--shadow-card); }
.goal .heading { font-size:24rpx; }
.goal .chip { background:#d5fa80; }
.mascot { position:absolute; top:-30rpx; right:20rpx; width:30%; height:226rpx; border-radius:46rpx; border:3rpx solid white; background:linear-gradient(35deg,#dcf4bc,#fff4db); box-shadow:0 15rpx 24rpx #25300b14; }
.mascot image { width:114%; height:116%; margin:-18% -7% 0; }
.distance { margin:18rpx 0 10rpx; color:#576582; font-size:26rpx; font-weight:600; }
.distance text { color:#151719; font-size:68rpx; }
.goal .track { width:65%; margin-bottom:14rpx; }
.start { font-size:24rpx; padding:12rpx 28rpx; }
.week { padding:22rpx 26rpx; margin-top:24rpx; }
.days { margin-top:16rpx; gap:2rpx; }
.day { width:78rpx; padding:9rpx 0; border-radius:24rpx; display:flex; flex-direction:column; align-items:center; gap:4rpx; color:#8190a8; font-size:21rpx; }
.date { color:#141619; font-size:25rpx; font-weight:700; }
.dot { width:10rpx; height:10rpx; border-radius:50%; background:#19c365; }
.today { color:#d4ff59; background:#141619; }
.today .date { color:white; }.today .dot { background:#cbfa45; }.future .date { color:#9aaac0; }.future .dot { background:#e1e7ef; }
.shortcuts { margin:26rpx 0; }.shortcut { text-align:center; font-size:22rpx; font-weight:700; }
.tile { width:98rpx; height:98rpx; border:3rpx solid white; border-radius:32rpx; padding:13rpx; margin-bottom:8rpx; }.tile image { width:100%; height:100%; }
.banner { overflow:hidden; border:3rpx solid white; border-radius:40rpx; position:relative; }
.banner image,.scrim { position:absolute; inset:0; width:100%; height:100%; }.scrim { background:linear-gradient(90deg,#e0f9e9 0%,#e6fbdfef 30%,#e9fff0a0 55%,transparent 85%); }
.banner-copy { position:relative; padding:22rpx 28rpx 18rpx; font-size:30rpx; font-weight:850; line-height:1.5; }
.green { color:#118840; }.detail { color:#42642e; font-size:22rpx; font-weight:500; margin:3rpx 0; }.team { color:white; padding:7rpx 24rpx; }
.route { margin-top:24rpx; padding:16rpx 20rpx; border-radius:34rpx; gap:20rpx; }.route image { width:140rpx; height:98rpx; border-radius:24rpx; }.route-copy { flex:1; }.route .heading { font-size:24rpx; }.route .muted { font-size:20rpx; }.go { border-radius:30rpx; background:#eff5ea; padding:10rpx 18rpx; font-weight:700; }
</style>