<template>
	<view class="page-shell page-shell--run safe-top">
		<view class="top-nav">
			<view class="nav-back" @tap="goHome">‹ 返回首页</view>
			<image class="art-title" src="/static/typography/TYP-02.png" mode="heightFix" />
			<view class="nav-placeholder"></view>
		</view>

		<!-- 达标庆祝卡 [ILL-02] -->
		<view class="celebrate-card glass-card">
			<view class="cel-left">
				<view class="badge-pass">{{ run.qualified ? '本次校园跑已达标' : '自由跑已记录' }}</view>
				<text class="cel-distance">{{ run.distanceKm }} km</text>
				<text class="cel-route">{{ run.routeName }} · {{ run.dateText }}</text>
			</view>
			<image class="mascot-trophy" src="/static/mascot/ILL-02.png" mode="aspectFit" />
		</view>

		<!-- 轨迹缩略图卡 [IMG-02] -->
		<view class="map-card glass-card">
			<image class="map-img" src="/static/photos/IMG-02.png" mode="aspectFill" />
			<view class="map-badge">轨迹有效 · 配速稳定</view>
		</view>

		<!-- 核心数据三格 -->
		<view class="stats-grid glass-card">
			<view class="stat-item">
				<text class="stat-val">{{ durationText }}</text>
				<text class="stat-label">运动时长</text>
			</view>
			<view class="stat-item">
				<text class="stat-val">{{ run.pace }}</text>
				<text class="stat-label">平均配速</text>
			</view>
			<view class="stat-item">
				<text class="stat-val">{{ run.calories }} kcal</text>
				<text class="stat-label">热量消耗</text>
			</view>
		</view>

		<view class="bottom-actions">
			<view class="btn-dark" @tap="shareToFeed">分享到搭子圈</view>
			<view class="btn-lime" @tap="goHome">完成</view>
		</view>
	</view>
</template>

<script setup>
import { computed } from 'vue'
import { appStore } from '@/store/appStore.js'

const run = computed(() => appStore.lastRun)

const durationText = computed(() => {
	const sec = run.value.durationSec || 0
	const m = String(Math.floor(sec / 60)).padStart(2, '0')
	const s = String(sec % 60).padStart(2, '0')
	return `${m}:${s}`
})

function goHome() {
	uni.reLaunch({ url: '/pages/run/home' })
}

function shareToFeed() {
	uni.showToast({ title: '已生成战报卡片（前端演示）', icon: 'none' })
}
</script>

<style scoped>
.top-nav {
	padding: 0 32rpx 20rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.nav-back {
	font-size: 26rpx;
	font-weight: 700;
	color: var(--ink-primary);
	background: rgba(255, 255, 255, 0.78);
	padding: 12rpx 22rpx;
	border-radius: 999rpx;
}

.art-title {
	height: 70rpx;
	width: 240rpx;
}

.nav-placeholder {
	width: 120rpx;
}

.celebrate-card {
	margin: 12rpx 32rpx 24rpx;
	padding: 28rpx 28rpx 28rpx 34rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.cel-left {
	display: flex;
	flex-direction: column;
	gap: 10rpx;
}

.badge-pass {
	align-self: flex-start;
	font-size: 22rpx;
	font-weight: 700;
	color: #141619;
	background: #C6FA4B;
	padding: 8rpx 20rpx;
	border-radius: 999rpx;
}

.cel-distance {
	font-size: 72rpx;
	font-weight: 900;
	color: var(--ink-primary);
	line-height: 1.05;
}

.cel-route {
	font-size: 24rpx;
	color: var(--ink-secondary);
}

.mascot-trophy {
	width: 180rpx;
	height: 180rpx;
	flex-shrink: 0;
}

.map-card {
	margin: 0 32rpx 24rpx;
	height: 320rpx;
	overflow: hidden;
	position: relative;
}

.map-img {
	width: 100%;
	height: 100%;
}

.map-badge {
	position: absolute;
	left: 24rpx;
	bottom: 24rpx;
	background: rgba(20, 22, 25, 0.84);
	color: #C6FA4B;
	font-size: 24rpx;
	font-weight: 700;
	padding: 10rpx 22rpx;
	border-radius: 999rpx;
}

.stats-grid {
	margin: 0 32rpx 36rpx;
	padding: 32rpx 20rpx;
	display: flex;
	justify-content: space-around;
}

.stat-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 8rpx;
}

.stat-val {
	font-size: 38rpx;
	font-weight: 800;
	color: var(--ink-primary);
}

.stat-label {
	font-size: 24rpx;
	color: var(--ink-secondary);
}

.bottom-actions {
	margin: 0 32rpx;
	display: flex;
	gap: 20rpx;
}

.btn-dark {
	flex: 1;
	height: 96rpx;
	border-radius: 999rpx;
	background: #141619;
	color: #ffffff;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 30rpx;
	font-weight: 700;
}

.btn-lime {
	flex: 1;
	height: 96rpx;
	border-radius: 999rpx;
	background: #C6FA4B;
	color: #141619;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 30rpx;
	font-weight: 800;
}
</style>
