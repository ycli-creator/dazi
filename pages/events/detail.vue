<template>
	<view class="page-shell page-shell--event">
		<view class="hero-wrap">
			<image class="hero-img" :src="eventItem.cover" mode="aspectFill" />
			<view class="hero-scrim"></view>
			<view class="top-bar safe-top">
				<view class="back-pill" @tap="goBack">‹ 返回赛事</view>
			</view>
			<view class="hero-title-box">
				<text class="hero-title">{{ eventItem.title }}</text>
				<text class="hero-time">{{ eventItem.time }}</text>
			</view>
		</view>

		<!-- 学院对阵比分卡 [EMB-05 / EMB-06] -->
		<view class="vs-card glass-card" v-if="eventItem.homeTeam">
			<view class="team-col">
				<image class="team-emblem" :src="eventItem.homeTeam.emblem" mode="aspectFit" />
				<text class="team-name">{{ eventItem.homeTeam.name }}</text>
			</view>
			<view class="score-col">
				<text class="score-num">{{ eventItem.homeTeam.score }} : {{ eventItem.awayTeam.score }}</text>
				<text class="score-tag">下半场 76'</text>
			</view>
			<view class="team-col">
				<image class="team-emblem" :src="eventItem.awayTeam.emblem" mode="aspectFit" />
				<text class="team-name">{{ eventItem.awayTeam.name }}</text>
			</view>
		</view>

		<!-- 赛场实况图 [IMG-09 / IMG-10] -->
		<view class="section-head">
			<text class="section-title">赛场实况图集</text>
			<text class="section-meta">{{ eventItem.participants }} 人已参与助威</text>
		</view>
		<view class="gallery-row">
			<image class="gallery-img" src="/static/photos/IMG-09.png" mode="aspectFill" />
			<image class="gallery-img" src="/static/photos/IMG-10.png" mode="aspectFill" />
		</view>

		<view class="detail-card glass-card">
			<text class="detail-title">赛事说明</text>
			<text class="detail-body">面向全校本科生与研究生开放观赛与助威打卡，入场签到可累计校园运动积分并解锁「足球杯助威官」限定玻璃勋章。</text>
		</view>

		<view class="fixed-cta">
			<view class="cta-btn" :class="{ 'is-joined': eventItem.joined }" @tap="handleJoin">
				<text>{{ eventItem.joined ? '已报名观赛 / 取消报名' : '一键报名观赛助威' }}</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { appStore, toggleJoinEvent } from '@/store/appStore.js'

const eventId = ref('evt-soccer-cup')

onLoad((options) => {
	if (options && options.id) {
		eventId.value = options.id
	}
})

const eventItem = computed(() => {
	return appStore.events.find((e) => e.id === eventId.value) || appStore.events[0]
})

function goBack() {
	uni.navigateBack({ fail: () => uni.reLaunch({ url: '/pages/events/square' }) })
}

function handleJoin() {
	toggleJoinEvent(eventItem.value.id)
	uni.showToast({
		title: eventItem.value.joined ? '报名成功，赛场见！' : '已取消报名',
		icon: 'none'
	})
}
</script>

<style scoped>
.hero-wrap {
	height: 440rpx;
	position: relative;
	overflow: hidden;
}

.hero-img {
	width: 100%;
	height: 100%;
}

.hero-scrim {
	position: absolute;
	inset: 0;
	background: linear-gradient(180deg, rgba(27, 21, 56, 0.35) 0%, rgba(27, 21, 56, 0.9) 100%);
}

.top-bar {
	position: absolute;
	top: 0;
	left: 32rpx;
	right: 32rpx;
	z-index: 3;
}

.back-pill {
	display: inline-block;
	color: #ffffff;
	font-size: 26rpx;
	font-weight: 700;
	background: rgba(255, 255, 255, 0.18);
	backdrop-filter: blur(12px);
	padding: 12rpx 24rpx;
	border-radius: 999rpx;
}

.hero-title-box {
	position: absolute;
	left: 32rpx;
	right: 32rpx;
	bottom: 34rpx;
	z-index: 3;
}

.hero-title {
	display: block;
	font-size: 42rpx;
	font-weight: 800;
	color: #ffffff;
}

.hero-time {
	display: block;
	font-size: 24rpx;
	color: #CBE7FF;
	margin-top: 8rpx;
}

.vs-card {
	margin: -24rpx 32rpx 28rpx;
	padding: 30rpx 24rpx;
	position: relative;
	z-index: 5;
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.team-col {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10rpx;
}

.team-emblem {
	width: 92rpx;
	height: 92rpx;
}

.team-name {
	font-size: 26rpx;
	font-weight: 700;
	color: #1B1538;
}

.score-col {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 6rpx;
}

.score-num {
	font-size: 52rpx;
	font-weight: 900;
	color: #1B1538;
}

.score-tag {
	font-size: 20rpx;
	font-weight: 700;
	color: #ffffff;
	background: #6C3CE9;
	padding: 6rpx 16rpx;
	border-radius: 999rpx;
}

.section-head {
	margin: 0 32rpx 18rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.section-title {
	font-size: 32rpx;
	font-weight: 800;
	color: #1B1538;
}

.section-meta {
	font-size: 24rpx;
	color: #6C3CE9;
	font-weight: 600;
}

.gallery-row {
	margin: 0 32rpx 24rpx;
	display: flex;
	gap: 20rpx;
}

.gallery-img {
	flex: 1;
	height: 210rpx;
	border-radius: 28rpx;
}

.detail-card {
	margin: 0 32rpx;
	padding: 28rpx;
}

.detail-title {
	display: block;
	font-size: 30rpx;
	font-weight: 800;
	color: #1B1538;
	margin-bottom: 12rpx;
}

.detail-body {
	font-size: 26rpx;
	line-height: 1.6;
	color: var(--ink-secondary);
}

.fixed-cta {
	position: fixed;
	left: 0;
	right: 0;
	bottom: 0;
	padding: 20rpx 32rpx calc(env(safe-area-inset-bottom, 0px) + 28rpx);
	background: rgba(244, 245, 251, 0.92);
	backdrop-filter: blur(16px);
}

.cta-btn {
	height: 98rpx;
	border-radius: 999rpx;
	background: #6C3CE9;
	color: #ffffff;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 32rpx;
	font-weight: 800;
}

.cta-btn.is-joined {
	background: #1B1538;
	color: #B8F22C;
}
</style>
