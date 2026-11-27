<template>
	<view class="hud-page safe-top">
		<view class="hud-top">
			<view class="back-btn" @tap="handleBack">‹ 退出</view>
			<view class="gps-pill">
				<view class="gps-dot"></view>
				<text>GPS 信号强 · 净月湖畔环线</text>
			</view>
		</view>

		<view class="hud-main">
			<text class="hud-label">当前运动里程 (公里)</text>
			<text class="hud-distance">{{ distanceKm.toFixed(2) }}</text>
			<view class="hud-status-pill">
				<text>{{ running ? '校园自由跑进行中' : '已暂停 · 点击继续' }}</text>
			</view>
		</view>

		<view class="hud-metrics">
			<view class="metric-box">
				<text class="metric-val">{{ formattedTime }}</text>
				<text class="metric-name">运动时长</text>
			</view>
			<view class="metric-box">
				<text class="metric-val">{{ paceText }}</text>
				<text class="metric-name">实时配速</text>
			</view>
			<view class="metric-box">
				<text class="metric-val">{{ calories }}</text>
				<text class="metric-name">消耗千卡</text>
			</view>
		</view>

		<view class="hud-track-preview">
			<image class="track-bg" src="/static/photos/IMG-02.png" mode="aspectFill" />
			<view class="track-overlay">
				<text class="track-title">模拟 GPS 轨迹记录中</text>
				<text class="track-sub">纯前端演示模式 · 每秒自动推进里程</text>
			</view>
		</view>

		<view class="hud-controls">
			<view class="ctrl-secondary" @tap="togglePause">
				<text>{{ running ? '暂停' : '继续' }}</text>
			</view>
			<view class="ctrl-finish" @tap="handleFinish">
				<text>结束并结算</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { finishRunSession } from '@/store/appStore.js'

const running = ref(true)
const elapsedSec = ref(128)
const distanceKm = ref(2.14)
let timer = null

const formattedTime = computed(() => {
	const m = String(Math.floor(elapsedSec.value / 60)).padStart(2, '0')
	const s = String(elapsedSec.value % 60).padStart(2, '0')
	return `${m}:${s}`
})

const paceText = computed(() => {
	if (distanceKm.value <= 0.05) return "0'00\""
	const secPerKm = Math.round(elapsedSec.value / distanceKm.value)
	const pm = Math.floor(secPerKm / 60)
	const ps = String(secPerKm % 60).padStart(2, '0')
	return `${pm}'${ps}"`
})

const calories = computed(() => Math.round(distanceKm.value * 66))

onMounted(() => {
	timer = setInterval(() => {
		if (running.value) {
			elapsedSec.value += 1
			distanceKm.value = Number((distanceKm.value + 0.015).toFixed(3))
		}
	}, 1000)
})

onUnmounted(() => {
	if (timer) clearInterval(timer)
})

function togglePause() {
	running.value = !running.value
}

function handleBack() {
	uni.navigateBack({ fail: () => uni.reLaunch({ url: '/pages/run/home' }) })
}

function handleFinish() {
	finishRunSession({
		distanceKm: distanceKm.value,
		durationSec: elapsedSec.value,
		pace: paceText.value,
		calories: calories.value
	})
	uni.redirectTo({ url: '/pages/run/summary' })
}
</script>

<style scoped>
.hud-page {
	min-height: 100vh;
	background:
		radial-gradient(circle at 50% 18%, rgba(198, 250, 75, 0.24) 0%, rgba(20, 22, 25, 0) 55%),
		#141619;
	color: #ffffff;
	padding: 0 36rpx 60rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}

.hud-top {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.back-btn {
	font-size: 28rpx;
	color: rgba(255, 255, 255, 0.8);
	padding: 12rpx 22rpx;
	border-radius: 999rpx;
	background: rgba(255, 255, 255, 0.1);
}

.gps-pill {
	display: flex;
	align-items: center;
	gap: 10rpx;
	font-size: 22rpx;
	color: #C6FA4B;
	background: rgba(198, 250, 75, 0.12);
	padding: 10rpx 22rpx;
	border-radius: 999rpx;
}

.gps-dot {
	width: 14rpx;
	height: 14rpx;
	border-radius: 50%;
	background: #C6FA4B;
}

.hud-main {
	margin-top: 40rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
}

.hud-label {
	font-size: 26rpx;
	color: rgba(255, 255, 255, 0.62);
}

.hud-distance {
	font-size: 148rpx;
	font-weight: 900;
	color: #C6FA4B;
	line-height: 1.05;
	margin: 12rpx 0;
}

.hud-status-pill {
	font-size: 24rpx;
	color: #141619;
	background: #B2F5EA;
	padding: 10rpx 26rpx;
	border-radius: 999rpx;
	font-weight: 700;
}

.hud-metrics {
	margin-top: 40rpx;
	background: rgba(255, 255, 255, 0.08);
	border: 2rpx solid rgba(255, 255, 255, 0.12);
	border-radius: 36rpx;
	padding: 32rpx 20rpx;
	display: flex;
	justify-content: space-around;
}

.metric-box {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 8rpx;
}

.metric-val {
	font-size: 44rpx;
	font-weight: 800;
	color: #ffffff;
}

.metric-name {
	font-size: 22rpx;
	color: rgba(255, 255, 255, 0.6);
}

.hud-track-preview {
	margin-top: 32rpx;
	height: 220rpx;
	border-radius: 32rpx;
	overflow: hidden;
	position: relative;
}

.track-bg {
	width: 100%;
	height: 100%;
	opacity: 0.45;
}

.track-overlay {
	position: absolute;
	inset: 0;
	padding: 28rpx;
	display: flex;
	flex-direction: column;
	justify-content: flex-end;
	background: linear-gradient(180deg, rgba(20, 22, 25, 0.1) 0%, rgba(20, 22, 25, 0.85) 100%);
}

.track-title {
	font-size: 30rpx;
	font-weight: 700;
	color: #C6FA4B;
}

.track-sub {
	font-size: 24rpx;
	color: rgba(255, 255, 255, 0.72);
	margin-top: 6rpx;
}

.hud-controls {
	margin-top: 44rpx;
	display: flex;
	gap: 24rpx;
}

.ctrl-secondary {
	flex: 1;
	height: 108rpx;
	border-radius: 999rpx;
	background: rgba(255, 255, 255, 0.14);
	color: #ffffff;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 32rpx;
	font-weight: 700;
}

.ctrl-finish {
	flex: 1.4;
	height: 108rpx;
	border-radius: 999rpx;
	background: #C6FA4B;
	color: #141619;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 32rpx;
	font-weight: 800;
}
</style>
