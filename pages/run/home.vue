<template>
	<view class="page-shell page-shell--run safe-top">
		<view class="header-row">
			<image class="art-title" src="/static/typography/TYP-01.png" mode="heightFix" />
			<view class="header-user" @tap="go('/pages/profile/index', true)">
				<view class="campus-pill">东北师大 · 净月校区</view>
				<image class="user-avatar" :src="appStore.user.avatar" mode="aspectFill" />
			</view>
		</view>

		<!-- 顶部邀请搭子组队开跑 Banner [IMG-01] -->
		<view class="hero-banner" @tap="go('/pages/community/feed', true)">
			<image class="hero-img" src="/static/photos/IMG-01.png" mode="aspectFill" />
			<view class="hero-scrim"></view>
			<view class="hero-content">
				<text class="hero-tag">今日晨跑搭子在线 38 人</text>
				<text class="hero-title">约个同校搭子\n一起冲 5 公里</text>
				<view class="hero-btn">去组队开跑 →</view>
			</view>
		</view>

		<!-- 首页金刚区 5 枚 [ICO-01 ~ ICO-05] -->
		<view class="kingkong-row glass-card">
			<view class="kk-item" v-for="item in quickEntries" :key="item.label" @tap="handleQuick(item)">
				<view class="kk-icon-box">
					<image class="kk-icon" :src="item.icon" mode="aspectFit" />
				</view>
				<text class="kk-label">{{ item.label }}</text>
			</view>
		</view>

		<!-- 学期阳光跑主卡片 + 松鼠小明 [ILL-01] -->
		<view class="run-main-card">
			<view class="run-card-top">
				<view>
					<text class="run-card-kicker">本学期阳光校园跑进度</text>
					<view class="run-km-row">
						<text class="run-km-num">{{ appStore.user.totalKm }}</text>
						<text class="run-km-unit">/ {{ appStore.user.semesterGoalKm }} km</text>
					</view>
				</view>
				<image class="mascot-runner" src="/static/mascot/ILL-01.png" mode="aspectFit" />
			</view>

			<view class="progress-track">
				<view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
			</view>

			<view class="run-meta-row">
				<text class="run-meta-text">已完成 {{ appStore.user.runsCount }} 次有效打卡</text>
				<text class="run-meta-accent">进度 {{ progressPercent }}%</text>
			</view>

			<view class="run-actions">
				<view class="btn-start-run" @tap="go('/pages/run/hud')">
					<text class="btn-start-text">立即开始校园跑</text>
				</view>
				<view class="btn-last-summary" @tap="go('/pages/run/summary')">
					<text>上次结算</text>
				</view>
			</view>
		</view>

		<!-- 推荐路线卡片 [IMG-02] -->
		<view class="section-head">
			<text class="section-title">校园热跑路线</text>
			<text class="section-more" @tap="go('/pages/events/ranking')">看校园榜单 ›</text>
		</view>

		<view class="route-card glass-card" @tap="go('/pages/run/hud')">
			<image class="route-thumb" src="/static/photos/IMG-02.png" mode="aspectFill" />
			<view class="route-info">
				<view class="route-badge">热门 5km 环线</view>
				<text class="route-name">净月湖畔青春环线</text>
				<text class="route-sub">平缓塑胶道 · 清晨林荫 · 今日 142 人打卡</text>
			</view>
		</view>

		<FloatingTabBar current="run" />
	</view>
</template>

<script setup>
import { computed } from 'vue'
import FloatingTabBar from '@/components/FloatingTabBar.vue'
import { appStore } from '@/store/appStore.js'

const progressPercent = computed(() => {
	const pct = Math.round((appStore.user.totalKm / appStore.user.semesterGoalKm) * 100)
	return Math.min(100, Math.max(0, pct))
})

const quickEntries = [
	{ label: '找搭子', icon: '/static/icons_glass/ICO-01.png', url: '/pages/community/feed', relaunch: true },
	{ label: '校园赛', icon: '/static/icons_glass/ICO-02.png', url: '/pages/events/square', relaunch: true },
	{ label: '热路线', icon: '/static/icons_glass/ICO-03.png', url: '/pages/run/hud', relaunch: false },
	{ label: '排行榜', icon: '/static/icons_glass/ICO-04.png', url: '/pages/events/ranking', relaunch: false },
	{ label: '领福利', icon: '/static/icons_glass/ICO-05.png', toast: '连续晨跑 7 天可领限定校园周边' }
]

function go(url, relaunch = false) {
	if (relaunch) {
		uni.reLaunch({ url })
	} else {
		uni.navigateTo({ url })
	}
}

function handleQuick(item) {
	if (item.toast) {
		uni.showToast({ title: item.toast, icon: 'none' })
		return
	}
	go(item.url, item.relaunch)
}
</script>

<style scoped>
.header-row {
	padding: 0 32rpx 20rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.art-title {
	height: 84rpx;
	width: 260rpx;
}

.header-user {
	display: flex;
	align-items: center;
	gap: 14rpx;
}

.campus-pill {
	font-size: 22rpx;
	font-weight: 600;
	color: var(--ink-primary);
	background: rgba(255, 255, 255, 0.75);
	padding: 10rpx 20rpx;
	border-radius: 999rpx;
	border: 2rpx solid rgba(255, 255, 255, 0.9);
}

.user-avatar {
	width: 72rpx;
	height: 72rpx;
	border-radius: 50%;
	border: 4rpx solid #ffffff;
	box-shadow: 0 6rpx 16rpx rgba(20, 22, 25, 0.12);
}

.hero-banner {
	margin: 8rpx 32rpx 24rpx;
	height: 290rpx;
	border-radius: 40rpx;
	overflow: hidden;
	position: relative;
	box-shadow: var(--shadow-soft);
}

.hero-img {
	width: 100%;
	height: 100%;
	position: absolute;
	inset: 0;
}

.hero-scrim {
	position: absolute;
	inset: 0;
	background: linear-gradient(90deg, rgba(244, 248, 238, 0.92) 0%, rgba(244, 248, 238, 0.65) 46%, rgba(244, 248, 238, 0) 76%);
}

.hero-content {
	position: relative;
	z-index: 2;
	height: 100%;
	padding: 32rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	align-items: flex-start;
}

.hero-tag {
	font-size: 22rpx;
	font-weight: 600;
	color: #166534;
	background: rgba(198, 250, 75, 0.72);
	padding: 6rpx 18rpx;
	border-radius: 999rpx;
}

.hero-title {
	font-size: 38rpx;
	line-height: 1.28;
	font-weight: 800;
	color: var(--ink-primary);
}

.hero-btn {
	background: var(--ink-primary);
	color: #C6FA4B;
	font-size: 24rpx;
	font-weight: 700;
	padding: 14rpx 28rpx;
	border-radius: 999rpx;
}

.kingkong-row {
	margin: 0 32rpx 28rpx;
	padding: 24rpx 16rpx;
	display: flex;
	justify-content: space-between;
}

.kk-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10rpx;
}

.kk-icon-box {
	width: 92rpx;
	height: 92rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.kk-icon {
	width: 88rpx;
	height: 88rpx;
}

.kk-label {
	font-size: 24rpx;
	font-weight: 600;
	color: var(--ink-primary);
}

.run-main-card {
	margin: 0 32rpx 32rpx;
	padding: 34rpx 32rpx 32rpx;
	border-radius: 44rpx;
	background: #141619;
	color: #ffffff;
	position: relative;
	overflow: visible;
	box-shadow: 0 20rpx 48rpx rgba(20, 22, 25, 0.18);
}

.run-card-top {
	display: flex;
	justify-content: space-between;
	align-items: flex-end;
}

.run-card-kicker {
	font-size: 24rpx;
	color: rgba(255, 255, 255, 0.65);
}

.run-km-row {
	margin-top: 10rpx;
	display: flex;
	align-items: baseline;
	gap: 10rpx;
}

.run-km-num {
	font-size: 72rpx;
	font-weight: 800;
	color: #C6FA4B;
	line-height: 1;
}

.run-km-unit {
	font-size: 26rpx;
	color: rgba(255, 255, 255, 0.65);
}

.mascot-runner {
	width: 176rpx;
	height: 176rpx;
	margin-top: -56rpx;
	margin-right: -8rpx;
}

.progress-track {
	margin-top: 24rpx;
	height: 16rpx;
	border-radius: 999rpx;
	background: rgba(255, 255, 255, 0.14);
	overflow: hidden;
}

.progress-fill {
	height: 100%;
	border-radius: 999rpx;
	background: linear-gradient(90deg, #C6FA4B 0%, #22C55E 100%);
}

.run-meta-row {
	margin-top: 16rpx;
	display: flex;
	justify-content: space-between;
	font-size: 24rpx;
}

.run-meta-text {
	color: rgba(255, 255, 255, 0.68);
}

.run-meta-accent {
	color: #C6FA4B;
	font-weight: 700;
}

.run-actions {
	margin-top: 28rpx;
	display: flex;
	gap: 18rpx;
}

.btn-start-run {
	flex: 1;
	height: 96rpx;
	border-radius: 999rpx;
	background: #C6FA4B;
	color: #141619;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 32rpx;
	font-weight: 800;
}

.btn-last-summary {
	width: 184rpx;
	height: 96rpx;
	border-radius: 999rpx;
	background: rgba(255, 255, 255, 0.12);
	color: #ffffff;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 26rpx;
	font-weight: 600;
}

.section-head {
	margin: 0 32rpx 18rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.section-title {
	font-size: 34rpx;
	font-weight: 800;
	color: var(--ink-primary);
}

.section-more {
	font-size: 26rpx;
	color: var(--ink-secondary);
	font-weight: 600;
}

.route-card {
	margin: 0 32rpx;
	padding: 20rpx;
	display: flex;
	gap: 22rpx;
	align-items: center;
}

.route-thumb {
	width: 220rpx;
	height: 148rpx;
	border-radius: 26rpx;
	flex-shrink: 0;
}

.route-info {
	flex: 1;
	display: flex;
	flex-direction: column;
	gap: 10rpx;
}

.route-badge {
	align-self: flex-start;
	font-size: 20rpx;
	font-weight: 700;
	color: #15803D;
	background: rgba(198, 250, 75, 0.45);
	padding: 6rpx 16rpx;
	border-radius: 999rpx;
}

.route-name {
	font-size: 32rpx;
	font-weight: 800;
	color: var(--ink-primary);
}

.route-sub {
	font-size: 24rpx;
	color: var(--ink-secondary);
	line-height: 1.4;
}
</style>
