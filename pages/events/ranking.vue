<template>
	<view class="page-shell page-shell--event safe-top">
		<view class="top-nav">
			<view class="back-pill" @tap="goBack">‹ 返回</view>
			<text class="page-title">校园榜单</text>
			<view class="spacer"></view>
		</view>

		<!-- 前三领奖台 -->
		<view class="podium-card">
			<view class="podium-item" v-for="item in topThree" :key="item.rank" :class="'rank-' + item.rank">
				<text class="podium-crown">NO.{{ item.rank }}</text>
				<image class="podium-avatar" :src="item.avatar" mode="aspectFill" />
				<text class="podium-name">{{ item.name }}</text>
				<text class="podium-km">{{ item.km }} km</text>
			</view>
		</view>

		<!-- 完整榜单 -->
		<view class="rank-list glass-card">
			<view
				v-for="item in appStore.rankings"
				:key="item.rank"
				class="rank-row"
				:class="{ 'is-me': item.isMe }"
			>
				<text class="rank-no">{{ item.rank }}</text>
				<image class="rank-avatar" :src="item.avatar" mode="aspectFill" />
				<view class="rank-info">
					<text class="rank-name">{{ item.name }}{{ item.isMe ? '（我）' : '' }}</text>
					<text class="rank-college">{{ item.college }}</text>
				</view>
				<text class="rank-km">{{ item.km }} km</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed } from 'vue'
import { appStore } from '@/store/appStore.js'

const topThree = computed(() => {
	const r = appStore.rankings
	return [r[1], r[0], r[2]].filter(Boolean)
})

function goBack() {
	uni.navigateBack({ fail: () => uni.reLaunch({ url: '/pages/events/square' }) })
}
</script>

<style scoped>
.top-nav {
	padding: 0 32rpx 24rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.back-pill {
	font-size: 26rpx;
	font-weight: 700;
	color: #1B1538;
	background: rgba(255, 255, 255, 0.8);
	padding: 12rpx 24rpx;
	border-radius: 999rpx;
}

.page-title {
	font-size: 38rpx;
	font-weight: 900;
	color: #1B1538;
	font-style: italic;
}

.spacer {
	width: 110rpx;
}

.podium-card {
	margin: 10rpx 32rpx 28rpx;
	padding: 36rpx 24rpx 32rpx;
	border-radius: 44rpx;
	background: linear-gradient(135deg, #1B1538 0%, #34216B 100%);
	display: flex;
	align-items: flex-end;
	justify-content: space-around;
	color: #ffffff;
}

.podium-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10rpx;
}

.podium-item.rank-1 {
	transform: translateY(-16rpx);
}

.podium-crown {
	font-size: 22rpx;
	font-weight: 800;
	color: #B8F22C;
}

.podium-avatar {
	width: 104rpx;
	height: 104rpx;
	border-radius: 50%;
	border: 4rpx solid rgba(255, 255, 255, 0.85);
}

.podium-item.rank-1 .podium-avatar {
	width: 128rpx;
	height: 128rpx;
	border-color: #B8F22C;
}

.podium-name {
	font-size: 26rpx;
	font-weight: 700;
}

.podium-km {
	font-size: 24rpx;
	color: #CBE7FF;
}

.rank-list {
	margin: 0 32rpx;
	padding: 16rpx 24rpx;
}

.rank-row {
	padding: 22rpx 12rpx;
	display: flex;
	align-items: center;
	gap: 20rpx;
	border-bottom: 2rpx solid rgba(27, 21, 56, 0.06);
}

.rank-row:last-child {
	border-bottom: none;
}

.rank-row.is-me {
	background: rgba(108, 60, 233, 0.08);
	border-radius: 24rpx;
	padding: 22rpx 18rpx;
}

.rank-no {
	width: 44rpx;
	text-align: center;
	font-size: 30rpx;
	font-weight: 900;
	color: #6C3CE9;
}

.rank-avatar {
	width: 76rpx;
	height: 76rpx;
	border-radius: 50%;
}

.rank-info {
	flex: 1;
	display: flex;
	flex-direction: column;
	gap: 4rpx;
}

.rank-name {
	font-size: 28rpx;
	font-weight: 700;
	color: #1B1538;
}

.rank-college {
	font-size: 22rpx;
	color: var(--ink-secondary);
}

.rank-km {
	font-size: 30rpx;
	font-weight: 800;
	color: #1B1538;
}
</style>
