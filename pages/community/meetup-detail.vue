<template>
	<view class="page-shell page-shell--social screen">
		<view class="hero">
			<image class="photo" :src="m.poster" mode="aspectFill" />
			<view class="shade"></view>
			<view class="safe-top">
				<SubNavBar dark right-text="⇧" fallback-url="/pages/community/feed" @right-tap="share" />
			</view>
			<view class="hero-copy">
				<view class="row">
					<text class="pill lime">热报中 · 仅剩 {{ seats }} 位</text>
					<text class="pill black">免费参与</text>
				</view>
				<view class="headline">{{ m.title }}</view>
			</view>
		</view>
		<view class="content">
			<view class="card info">
				<view class="row">
					<text class="symbol">▦</text>
					<view>
						<text class="strong">{{ m.time }}</text>
						<text class="note">{{ frisbee ? '提前 10 分钟签到热身 · 雨天自动顺延' : m.desc }}</text>
					</view>
				</view>
				<view class="row">
					<text class="symbol pin">⌖</text>
					<view class="flex">
						<text class="strong">{{ m.location }}</text>
						<text class="note">{{ m.distanceText }}</text>
					</view>
					<text class="pill soft" @tap="directions">导航</text>
				</view>
			</view>
			<view class="card">
				<view class="row">
					<image class="avatar host" :src="m.hostAvatar" />
					<view class="flex">
						<text class="strong">{{ m.hostName }} · 发起人</text>
						<text class="pill soft">{{ m.hostCollege }}</text>
						<text class="note">{{ m.hostStats }}</text>
					</view>
					<text class="pill follow" @tap="follow">{{ followed ? '已关注' : '关注' }}</text>
				</view>
				<view class="between members">
					<text class="strong">已加入同校搭子 {{ m.joinedCount }} / {{ m.maxCount }}</text>
					<text v-if="frisbee" class="small">男女比例 7:6 ›</text>
				</view>
				<view class="row">
					<image v-for="src in m.members" :key="src" class="avatar" :src="src" />
					<text v-if="m.joinedCount > m.members.length" class="more center">
						+{{ m.joinedCount - m.members.length }}
					</text>
					<text v-if="frisbee" class="pill soft">零基础友好</text>
				</view>
			</view>
			<view class="card">
				<text class="title">活动节奏 &amp; 装备贴士</text>
				<view class="row schedule">
					<view v-for="s in m.schedule" :key="s.time" class="flex">
						<text>{{ s.time }}</text>
						<view>{{ s.label }}</view>
					</view>
				</view>
			</view>
		</view>
		<view class="dock">
			<view class="action secondary" @tap="chat">💬 群聊</view>
			<view class="action primary" @tap="join">
				{{ m.joined ? '已加入 · 退出本局' : seats ? '立即加入这局' : '本局已满' }}
				<text class="pill seats">仅余{{ seats }}席</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import SubNavBar from '@/components/SubNavBar.vue'
import { appStore, toggleJoinMeetup, persistStore } from '@/store/appStore.js'
const id = ref('mtp-frisbee')
onLoad((o) => {
	if (o.id) id.value = o.id
})
const m = computed(
	() =>
		appStore.meetups.find((x) => x.id === id.value) ||
		appStore.meetups.find((x) => x.id === 'mtp-frisbee') ||
		appStore.meetups[0]
)
const frisbee = computed(() => m.value.id === 'mtp-frisbee')
const seats = computed(() => Math.max(0, m.value.maxCount - m.value.joinedCount))
const followed = computed(() => !!m.value.followed)
function follow() {
	const value = !followed.value
	appStore.meetups
		.filter((x) => x.hostName === m.value.hostName)
		.forEach((x) => {
			x.followed = value
		})
	persistStore()
}
function join() {
	if (!m.value.joined && !seats.value) return
	if (!m.value.joined && m.value.campusOnly && !appStore.auth.verified) {
		uni.navigateTo({ url: '/pages/auth/verify' })
		return
	}
	toggleJoinMeetup(m.value.id)
}
function chat() {
	uni.navigateTo({ url: '/pages/social/chat' })
}
function directions() {
	uni.showModal({
		title: '集合地点',
		content: m.value.location + '\n' + m.value.distanceText,
		confirmText: '复制地点',
		success: (r) => {
			if (r.confirm) uni.setClipboardData({ data: m.value.location })
		},
	})
}
function share() {
	uni.setClipboardData({ data: [m.value.title, m.value.time, m.value.location].join('\n') })
}
</script>

<style scoped>
.screen {
	font-size: 24rpx;
	box-sizing: border-box;
	color: #141619;
	background-size: 100% 420rpx;
	background-repeat: no-repeat;
}
.content {
	position: relative;
	padding: 0 32rpx;
}
.row,
.between,
.center {
	display: flex;
	align-items: center;
}
.between {
	justify-content: space-between;
	gap: 12rpx;
}
.center {
	justify-content: center;
}
.row {
	gap: 14rpx;
}
.flex {
	flex: 1;
	min-width: 0;
}
.title {
	font-size: 28rpx;
	font-weight: 850;
}
.strong {
	font-weight: 750;
}
.small {
	font-size: 21rpx;
	color: #53617a;
}
.note {
	display: block;
	font-size: 19rpx;
	color: #687690;
	margin-top: 5rpx;
}
.pill {
	display: inline-block;
	padding: 5rpx 16rpx;
	border-radius: 99rpx;
	font-size: 19rpx;
	line-height: 1.4;
	font-weight: 750;
}
.lime {
	background: #c6fa4b;
	color: #151619;
}
.black {
	background: #141619;
	color: white;
}
.card {
	background: rgba(255, 255, 255, 0.96);
	border-radius: 38rpx;
	padding: 26rpx;
	margin: 24rpx 0;
}
.avatar {
	width: 68rpx;
	height: 68rpx;
	border-radius: 50%;
	background: #eef3f6;
}
.photo,
.shade {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
}
.shade {
	background: linear-gradient(
		180deg,
		rgba(12, 14, 30, 0.18),
		rgba(12, 14, 30, 0.08) 34%,
		rgba(12, 14, 30, 0.83)
	);
}
.dock {
	position: fixed;
	z-index: 8;
	bottom: calc(24rpx + env(safe-area-inset-bottom));
	left: 32rpx;
	right: 32rpx;
	display: flex;
	gap: 18rpx;
}
.action {
	height: 90rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 14rpx;
	border-radius: 99rpx;
	font-size: 25rpx;
	font-weight: 800;
}
.secondary {
	background: white;
	border: 2rpx solid #eaecf0;
	padding: 0 40rpx;
}
.primary {
	flex: 1;
	background: #141619;
	color: #c6fa4b;
}
.screen {
	background-color: #f3faf7;
}
.hero {
	position: relative;
	height: calc(475rpx + var(--status-bar-height, 0rpx));
	color: white;
	background: #126d61;
}
.hero .shade {
	background: linear-gradient(180deg, #062d3738, #10444010 40%, #092d309c 74%, #f3faf7);
}
.hero-copy {
	position: absolute;
	bottom: 91rpx;
	left: 32rpx;
	right: 32rpx;
}
.headline {
	font-size: 43rpx;
	font-weight: 900;
	margin-top: 8rpx;
}
.info {
	position: relative;
	margin-top: -68rpx;
	padding: 10rpx 30rpx;
}
.info > .row {
	min-height: 98rpx;
	padding: 14rpx 0;
}
.info > .row + .row {
	border-top: 2rpx solid #edf2ef;
}
.symbol,
.more {
	background: #dafbed;
	color: #05a773;
	font-weight: 800;
}
.symbol {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 66rpx;
	height: 66rpx;
	border-radius: 20rpx;
	font-size: 39rpx;
	flex-shrink: 0;
}
.pin {
	background: #e0f4fc;
	color: #009be5;
}
.soft {
	background: #e8faf2;
	color: #00815a;
	font-size: 17rpx;
}
.follow {
	background: #f1f5f3;
	color: #141619;
}
.host {
	width: 80rpx;
	height: 80rpx;
	border: 3rpx solid #0cbd83;
}
.members {
	border-top: 2rpx solid #eff2ef;
	margin: 22rpx 0 14rpx;
	padding-top: 17rpx;
	font-size: 22rpx;
}
.more {
	width: 66rpx;
	height: 66rpx;
	border-radius: 50%;
	font-size: 22rpx;
}
.schedule {
	margin-top: 15rpx;
	text-align: center;
}
.schedule > view {
	background: #f2f9f5;
	border-radius: 20rpx;
	padding: 13rpx 3rpx;
	font-size: 21rpx;
	font-weight: 700;
}
.schedule text {
	display: block;
	color: #00a775;
	margin-bottom: 4rpx;
}
.seats {
	background: white;
	color: #141619;
}
</style>
