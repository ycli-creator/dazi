<template>
	<view class="page-shell--full page-shell--run splash" @tap="openGuide">
		<view class="splash-layout safe-top">
			<text class="watermark splash-word" aria-hidden="true">DAHUO</text>
			<view class="masthead">
				<text class="edition">东北师大 · 校园运动版</text>
				<text class="version">v2.6</text>
			</view>

			<view class="identity">
				<view class="mascot-halo">
					<view class="speed-marks" aria-hidden="true"></view>
					<image class="mascot" src="/static/mascot/ILL-01.png" mode="aspectFit" aria-label="正在奔跑的松鼠小明" />
				</view>
				<text class="brand-tag">DAHUO CAMPUS SPORTS</text>
				<text class="brand-title">搭伙 · 运动校园</text>
				<text class="tagline">和同校好搭子，一起跑向青春热场</text>
				<view class="feature-list">
					<view v-for="feature in features" :key="feature.label" class="feature">
						<text class="feature-icon" aria-hidden="true">{{ feature.icon }}</text>
						<text>{{ feature.label }}</text>
					</view>
				</view>
			</view>

			<view class="loading-area">
				<view class="progress-track">
					<view class="progress-fill" :class="{ filling: running }"></view>
				</view>
				<text class="loading-copy">正在进入净月校区运动广场...</text>
				<view class="shortcuts">
					<view role="button" tabindex="0" @tap.stop="openGuide" @keydown.enter.prevent="openGuide">立即进入</view>
					<view class="shortcut-divider" aria-hidden="true"></view>
					<view role="button" tabindex="0" @tap.stop="openHome" @keydown.enter.prevent="openHome">直达首页</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue'
import { onHide, onShow, onUnload } from '@dcloudio/uni-app'

const features = [
	{ label: '阳光校园跑', icon: '🏃︎' },
	{ label: '同校找搭子', icon: '👥︎' },
	{ label: '学院热赛', icon: '🏆︎' }
]
const running = ref(false)
let timer
let leaving = false

function stopLoading() {
	clearTimeout(timer)
	running.value = false
}

function enter(directHome) {
	if (leaving) return
	leaving = true
	clearTimeout(timer)
	const fail = () => {
		leaving = false
		uni.showToast({ title: '请点击入口重试', icon: 'none' })
	}
	if (directHome) {
		uni.reLaunch({ url: '/pages/run/home', fail })
	} else {
		uni.redirectTo({ url: '/pages/auth/onboarding', fail })
	}
}

function openGuide() {
	enter(false)
}

function openHome() {
	enter(true)
}

onShow(() => {
	clearTimeout(timer)
	running.value = true
	timer = setTimeout(openGuide, 1800)
})
onHide(stopLoading)
onUnload(stopLoading)
</script>

<style scoped>
.splash {
	background:
		radial-gradient(ellipse 48% 22% at 25% 12%, rgba(201, 250, 86, .89), transparent 100%),
		radial-gradient(ellipse 46% 21% at 79% 28%, rgba(180, 247, 235, .76), transparent 100%),
		radial-gradient(ellipse 47% 19% at 33% 78%, rgba(210, 233, 251, .65), transparent 100%),
		var(--bg-run);
}
.splash-layout {
	position: relative;
	display: flex;
	flex-direction: column;
	width: 100%;
	max-width: 750rpx;
	min-height: 100vh;
	min-height: 100dvh;
	margin: 0 auto;
	padding: 132rpx 42rpx 0;
	padding-top: max(132rpx, calc(var(--status-bar-height, 0px) + 32rpx), calc(env(safe-area-inset-top, 0px) + 32rpx));
}
.masthead, .feature-list, .feature, .shortcuts {
	display: flex;
	align-items: center;
}
.masthead {
	z-index: 1;
	justify-content: space-between;
}
.edition, .version, .brand-tag, .feature {
	border-radius: var(--radius-pill);
	font-weight: 750;
}
.edition {
	padding: 0 24rpx;
	background: rgba(255, 255, 255, .95);
	font-size: 23rpx;
	line-height: 56rpx;
}
.version {
	padding: 0 20rpx;
	background: var(--ink-primary);
	color: var(--run-top);
	font-size: 22rpx;
	line-height: 46rpx;
}
.splash-word {
	top: 15.5%;
	right: 9%;
	color: #42651a;
	font-family: Impact, "Arial Narrow", sans-serif;
	font-size: 156rpx;
	line-height: 1;
	letter-spacing: -5rpx;
	transform: skewX(-5deg) scaleX(.92);
	transform-origin: right;
	opacity: .075;
}
.identity {
	position: relative;
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 48rpx 0;
	text-align: center;
}
.mascot-halo {
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 440rpx;
	height: 440rpx;
	border: 4rpx solid #fff;
	border-radius: 50%;
	background: linear-gradient(136deg, #f9ffe7 0%, #dbf8b6 46%, #c8f29e 100%);
	box-shadow: 0 22rpx 54rpx rgba(100, 196, 110, .16);
}
.mascot {
	position: relative;
	width: 92%;
	height: 92%;
}
.speed-marks, .speed-marks::after {
	position: absolute;
	width: 48rpx;
	height: 16rpx;
	border-bottom: 4rpx solid #ae58ff;
	border-radius: 50%;
	transform: rotate(17deg);
}
.speed-marks {
	left: 17%;
	top: 71%;
}
.speed-marks::after {
	content: "";
	left: 89rpx;
	top: 14rpx;
	width: 59rpx;
	transform: rotate(-3deg);
}
.brand-tag {
	margin-top: 40rpx;
	padding: 0 24rpx;
	background: var(--run-top);
	border: 2rpx solid #fff;
	font-size: 21rpx;
	line-height: 38rpx;
	letter-spacing: .4rpx;
}
.brand-title {
	margin-top: 15rpx;
	font-size: 64rpx;
	font-weight: 900;
	line-height: 1.2;
	letter-spacing: -2rpx;
}
.tagline {
	margin-top: 8rpx;
	color: var(--ink-secondary);
	font-size: 26rpx;
	font-weight: 550;
	line-height: 38rpx;
}
.feature-list {
	justify-content: center;
	gap: 16rpx;
	margin-top: 36rpx;
}
.feature {
	gap: 3rpx;
	padding: 0 23rpx;
	border: 2rpx solid #fff;
	background: rgba(255, 255, 255, .88);
	font-size: 22rpx;
	line-height: 52rpx;
	white-space: nowrap;
}
.feature-icon {
	color: #17172b;
	font-family: "Segoe UI Symbol", sans-serif;
	font-size: 33rpx;
	filter: grayscale(1) brightness(.38);
}
.loading-area {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding-bottom: 54rpx;
	padding-bottom: max(54rpx, env(safe-area-inset-bottom, 0px));
}
.progress-track {
	width: 316rpx;
	height: 12rpx;
	overflow: hidden;
	border-radius: var(--radius-pill);
	background: rgba(20, 22, 25, .10);
}
.progress-fill {
	height: 100%;
	border-radius: inherit;
	background: linear-gradient(90deg, var(--run-top), var(--run-energy));
	transform-origin: left center;
	transform: scaleX(0);
}
.filling {
	animation: fill-track 1.8s cubic-bezier(.24, .56, .58, 1) forwards;
}
@keyframes fill-track {
	to { transform: scaleX(1); }
}
.loading-copy {
	margin-top: 20rpx;
	color: var(--ink-muted);
	font-size: 22rpx;
	line-height: 32rpx;
}
.shortcuts {
	color: var(--ink-muted);
	font-size: 20rpx;
	line-height: 46rpx;
}
.shortcuts > view[role="button"] {
	padding: 0 16rpx;
}
.shortcut-divider {
	width: 2rpx;
	height: 16rpx;
	background: rgba(102, 112, 133, .32);
}
</style>
