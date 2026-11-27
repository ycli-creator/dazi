<template>
	<view class="tabbar-wrap">
		<view class="tabbar-pill">
			<view
				v-for="tab in tabs"
				:key="tab.key"
				class="tab-item"
				:class="{ 'is-active': current === tab.key }"
				@tap="switchTab(tab)"
			>
				<view class="tab-dot" :style="current === tab.key ? { background: tab.accent } : {}"></view>
				<text class="tab-label">{{ tab.label }}</text>
			</view>
		</view>
	</view>
</template>

<script setup>
const props = defineProps({
	current: {
		type: String,
		default: 'run'
	}
})

const tabs = [
	{ key: 'run', label: '校园跑', path: '/pages/run/home', accent: '#C6FA4B' },
	{ key: 'events', label: '赛事', path: '/pages/events/square', accent: '#6C3CE9' },
	{ key: 'community', label: '搭子圈', path: '/pages/community/feed', accent: '#10B981' },
	{ key: 'profile', label: '我的', path: '/pages/profile/index', accent: '#C6FA4B' }
]

function switchTab(tab) {
	if (tab.key === props.current) return
	uni.reLaunch({ url: tab.path })
}
</script>

<style scoped>
.tabbar-wrap {
	position: fixed;
	left: 0;
	right: 0;
	bottom: 0;
	padding: 0 32rpx calc(env(safe-area-inset-bottom, 0px) + 28rpx);
	z-index: 99;
	pointer-events: none;
}

.tabbar-pill {
	pointer-events: auto;
	height: 112rpx;
	background: rgba(20, 22, 25, 0.92);
	backdrop-filter: blur(20px);
	border-radius: 999rpx;
	padding: 12rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	box-shadow: 0 18rpx 44rpx rgba(20, 22, 25, 0.22);
}

.tab-item {
	flex: 1;
	height: 88rpx;
	border-radius: 999rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 6rpx;
	color: rgba(255, 255, 255, 0.62);
	transition: all 0.2s ease;
}

.tab-item.is-active {
	background: rgba(255, 255, 255, 0.14);
	color: #ffffff;
}

.tab-dot {
	width: 12rpx;
	height: 12rpx;
	border-radius: 50%;
	background: rgba(255, 255, 255, 0.26);
}

.tab-label {
	font-size: 24rpx;
	font-weight: 600;
	letter-spacing: 1rpx;
}
</style>
