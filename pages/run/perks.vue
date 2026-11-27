<template>
<view class="page-shell page-shell--perks safe-top perks">
  <text class="watermark">PERKS</text>
  <SubNavBar title="校园福利社" right-text="兑换记录" @right-tap="records" />
  <view class="screen content">
    <view class="wallet">
      <view>可用阳光运动积分</view><view class="kinetic-num balance">{{ appStore.user.points.toLocaleString() }}</view>
      <text class="chip">本周跑步 +420 分 · 组局翻倍</text>
      <image src="/static/mascot/ILL-02.png" mode="aspectFit" />
    </view>
    <view class="card streak">
      <view class="row between"><text class="heading">连续运动打卡领礼</text><text class="claimed" @tap="claim">{{ appStore.user.checkedInToday ? '今日已签到 +30' : '今日签到 +30' }}</text></view>
      <view class="week row"><view v-for="(award,i) in rewards" :key="award" class="day" :class="{past:i<3,active:i===3}" @tap="i===3 && claim()">
        <view>{{ i===3 ? '今' : 'D'+(i+1) }}</view><text>{{ award }}</text>
      </view></view>
    </view>
    <view class="heading section">校内限定好礼 · 实时可兑</view>
    <view class="grid"><view v-for="item in appStore.perks" :key="item.id" class="card product">
      <view class="art" :style="{background:item.tint}"><image :src="item.icon" mode="aspectFit" /></view>
      <view class="name">{{ item.title }}</view>
      <view class="row between"><view><view class="cost">{{ item.cost.toLocaleString() }} 积分</view><view class="muted">{{ item.stock }}</view></view>
        <text class="pill" :class="{used:item.redeemed}" @tap="redeem(item)">{{ item.redeemed ? '已兑换' : '兑换' }}</text>
      </view>
    </view></view>
  </view>
</view>
</template>

<script setup>
import SubNavBar from '@/components/SubNavBar.vue'
import { appStore, persistStore, redeemPerk } from '@/store/appStore.js'
const rewards = ['+10','+15','+20','+30','+35','+40','礼盒']
function redeem(item) {
  const result = redeemPerk(item.id)
  uni.showToast({ title:result.msg, icon:'none' })
}
function claim() {
  if (appStore.user.checkedInToday) return
  appStore.user.checkedInToday = true
  appStore.user.points += 30
  persistStore()
}
function records() {
  const redeemed = appStore.perks.filter(p => p.redeemed)
  uni.showModal({title:'兑换记录', content:redeemed.map(p => p.title+' · '+p.cost+' 积分').join('\n') || '暂无兑换记录',showCancel:false})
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

.perks { padding-bottom:50rpx; }.watermark { color:#ba773c; }
.wallet { position:relative; overflow:hidden; background:#141619; border-radius:48rpx; padding:34rpx 36rpx; margin:12rpx 0 26rpx; color:#c1c1bf; }
.wallet image { position:absolute; right:16rpx; top:7%; width:33%; height:86%; }.balance { font-size:86rpx; color:#c9fb49; line-height:1.15; margin:14rpx 0 12rpx; }
.wallet .chip { background:#313c20; color:#d1fc5e; padding:6rpx 18rpx; }
.streak { padding:26rpx 28rpx; }.claimed,.cost { color:#0bbb63; font-weight:750; }.claimed { font-size:20rpx; }
.week { gap:8rpx; margin-top:20rpx; }.day { flex:1; text-align:center; padding:12rpx 0; border-radius:26rpx; background:#f4f6f8; font-weight:750; font-size:22rpx; }.day text { font-size:19rpx; display:block; margin-top:5rpx; }.past { background:#e7fba9; }.active { background:#141619; color:#d8ff5d; }.active text { color:white; }
.section { margin:24rpx 0; }.grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:24rpx; }.product { padding:24rpx; border-radius:44rpx; }.art { height:144rpx; border-radius:32rpx; display:flex; align-items:center; justify-content:center; }.art image { width:85rpx; height:85rpx; }.name { font-weight:800; margin:16rpx 0; font-size:24rpx; }.product .muted { font-size:19rpx; }.product .pill { padding:7rpx 17rpx; font-size:20rpx; }.used { color:#54604c; background:#edf3e8; }
</style>