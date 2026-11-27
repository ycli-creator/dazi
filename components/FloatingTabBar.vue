<template>
	<view class="dock-wrap">
		<view class="dock-bar" :class="isDark ? 'dock-dark' : 'dock-light'">
			<!-- Tab 1: 首页 -->
			<view class="dock-item" :class="{ active: current === 'run' }" @tap="go('/pages/run/home', 'run')">
				<text class="dock-icon">🏃</text>
				<text class="dock-label" :style="labelStyle('run')">首页</text>
			</view>

			<!-- Tab 2: 赛事 -->
			<view class="dock-item" :class="{ active: current === 'events' }" @tap="go('/pages/events/square', 'events')">
				<text class="dock-icon">🏆</text>
				<text class="dock-label" :style="labelStyle('events')">赛事</text>
			</view>

			<!-- Center Protruding Glowing Orb -->
			<view class="dock-center-slot" @tap="handleCenter">
				<view class="dock-orb" :class="'orb--' + current">
					<text class="orb-text">{{ centerText }}</text>
				</view>
			</view>

			<!-- Tab 3: 搭子 -->
			<view class="dock-item" :class="{ active: current === 'community' }" @tap="go('/pages/community/feed', 'community')">
				<text class="dock-icon">👥</text>
				<text class="dock-label" :style="labelStyle('community')">搭子</text>
			</view>

			<!-- Tab 4: 健康 / 我的 -->
			<view
				v-if="current === 'profile'"
				class="dock-item active"
				@tap="go('/pages/profile/index', 'profile')"
			>
				<text class="dock-icon">👤</text>
				<text class="dock-label" :style="labelStyle('profile')">我的</text>
			</view>
			<view
				v-else
				class="dock-item"
				:class="{ active: current === 'health' }"
				@tap="go('/pages/health/dashboard', 'health')"
			>
				<text class="dock-icon">💚</text>
				<text class="dock-label" :style="labelStyle('health')">健康</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
	current: {
		type: String,
		default: 'run' // 'run' | 'events' | 'community' | 'health' | 'profile'
	}
})

const isDark = computed(() => props.current === 'run')

const centerText = computed(() => {
	if (props.current === 'run') return 'RUN'
	if (props.current === 'community') return '+'
	return 'GO'
})

function labelStyle(key) {
	if (props.current !== key) {
		return { color: isDark.value ? 'rgba(255,255,255,0.52)' : '#667085' }
	}
	const colorMap = {
		run: '#C6FA4B',
		events: '#6C3CE9',
		community: '#10B981',
		health: '#10B981',
		profile: '#141619'
	}
	return { color: colorMap[key] || '#141619', fontWeight: '800' }
}

function go(path, key) {
	if (key === props.current) return
	uni.reLaunch({ url: path })
}

function handleCenter() {
	if (props.current === 'community') {
		uni.navigateTo({ url: '/pages/community/create-meetup' })
	} else {
		uni.navigateTo({ url: '/pages/run/hud' })
	}
}
</script>

<style scoped>
.dock-wrap {
	position: fixed;
	left: 0;
	right: 0;
	bottom: 0;
	padding: 28rpx 28rpx calc(env(safe-area-inset-bottom, 0px) + 24rpx);
	z-index: 99;
	pointer-events: none;
}

.dock-bar {
	pointer-events: auto;
	height: 118rpx;
	border-radius: 999rpx;
	padding: 0 18rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	position: relative;
}

.dock-dark {
	background: rgba(20, 22, 25, 0.94);
	backdrop-filter: blur(20px);
	box-shadow: 0 20rpx 48rpx rgba(20, 22, 25, 0.28);
}

.dock-light {
	background: rgba(255, 255, 255, 0.92);
	border: 2rpx solid rgba(255, 255, 255, 0.98);
	backdrop-filter: blur(22px);
	box-shadow: 0 18rpx 44rpx rgba(15, 23, 42, 0.12);
}

.dock-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 4rpx;
	padding: 10rpx 0;
}

.dock-icon {
	font-size: 34rpx;
	line-height: 1.1;
}

.dock-label {
	font-size: 20rpx;
	font-weight: 600;
}

.dock-center-slot {
	width: 132rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-top: -42rpx;
}

.dock-orb {
	width: 116rpx;
	height: 116rpx;
	border-radius: 50%;
	border: 6rpx solid #ffffff;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 12rpx 28rpx rgba(34, 197, 94, 0.35);
}

.orb--run,
.orb--health,
.orb--profile {
	background: linear-gradient(135deg, #C6FA4B 0%, #4ADE80 100%);
	color: #141619;
}

.orb--events {
	background: linear-gradient(135deg, #6C3CE9 0%, #9333EA 100%);
	color: #B8F22C;
	box-shadow: 0 12rpx 28rpx rgba(108, 60, 233, 0.38);
}

.orb--community {
	background: linear-gradient(135deg, #10B981 0%, #C6FA4B 100%);
	color: #141619;
	box-shadow: 0 12rpx 28rpx rgba(16, 185, 129, 0.36);
}

.orb-text {
	font-family: "Barlow Condensed", "DIN Alternate", -apple-system, sans-serif;
	font-size: 36rpx;
	font-weight: 900;
	font-style: italic;
	letter-spacing: 1rpx;
}
</style>
