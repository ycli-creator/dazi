<template>
	<view class="sub-nav" :class="{ 'is-light-text': dark }">
		<view class="back-btn" :class="{ 'is-dark-bg': dark }" @tap="handleBack">
			<text class="back-arrow">‹</text>
		</view>
		<text class="nav-title">{{ title }}</text>
		<view class="right-slot" @tap="$emit('right-tap')">
			<text v-if="rightText" class="right-text" :style="rightColor ? { color: rightColor } : {}">{{ rightText }}</text>
		</view>
	</view>
</template>

<script setup>
const props = defineProps({
	title: { type: String, default: '' },
	rightText: { type: String, default: '' },
	rightColor: { type: String, default: '' },
	fallbackUrl: { type: String, default: '/pages/run/home' },
	dark: { type: Boolean, default: false }
})

defineEmits(['right-tap'])

function handleBack() {
	const pages = getCurrentPages()
	if (pages && pages.length > 1) {
		uni.navigateBack()
	} else {
		uni.reLaunch({ url: props.fallbackUrl })
	}
}
</script>

<style scoped>
.sub-nav {
	height: 92rpx;
	padding: 0 36rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	position: relative;
	z-index: 10;
}

.back-btn {
	width: 72rpx;
	height: 72rpx;
	border-radius: 50%;
	background: rgba(255, 255, 255, 0.86);
	border: 2rpx solid rgba(255, 255, 255, 0.96);
	box-shadow: 0 8rpx 20rpx rgba(20, 22, 25, 0.06);
	display: flex;
	align-items: center;
	justify-content: center;
}

.back-btn.is-dark-bg {
	background: rgba(255, 255, 255, 0.2);
	border-color: rgba(255, 255, 255, 0.28);
	color: #ffffff;
}

.back-arrow {
	font-size: 44rpx;
	line-height: 1;
	margin-top: -4rpx;
	font-weight: 500;
}

.nav-title {
	position: absolute;
	left: 50%;
	transform: translateX(-50%);
	font-size: 32rpx;
	font-weight: 800;
	color: #141619;
	max-width: 420rpx;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.is-light-text .nav-title {
	color: #ffffff;
}

.right-slot {
	min-width: 72rpx;
	display: flex;
	justify-content: flex-end;
	align-items: center;
}

.right-text {
	font-size: 26rpx;
	font-weight: 600;
	color: #475467;
}

.is-light-text .right-text {
	color: rgba(255, 255, 255, 0.9);
}
</style>
