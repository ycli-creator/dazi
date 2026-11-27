<template>
	<view class="page-shell page-shell--community">
		<view class="cover-wrap">
			<image class="cover-img" :src="meetup.poster" mode="aspectFill" />
			<view class="cover-scrim"></view>
			<view class="top-bar safe-top">
				<view class="back-pill" @tap="goBack">‹ 返回搭子圈</view>
			</view>
			<view class="cover-info">
				<view class="sport-badge">{{ meetup.sport }}组局</view>
				<text class="cover-title">{{ meetup.title }}</text>
			</view>
		</view>

		<view class="info-card glass-card">
			<view class="meta-row">
				<text class="meta-label">活动时间</text>
				<text class="meta-val">{{ meetup.time }}</text>
			</view>
			<view class="meta-row">
				<text class="meta-label">集合地点</text>
				<text class="meta-val">{{ meetup.location }}</text>
			</view>
			<view class="meta-row">
				<text class="meta-label">人数进度</text>
				<text class="meta-val">{{ meetup.joinedCount }} / {{ meetup.maxCount }} 人</text>
			</view>
		</view>

		<view class="info-card glass-card">
			<view class="host-header">
				<image class="host-avatar" :src="meetup.hostAvatar" mode="aspectFill" />
				<view>
					<text class="host-name">局主 · {{ meetup.hostName }}</text>
					<text class="host-sub">实名同校认证 · 好评率 100%</text>
				</view>
			</view>
			<text class="desc-text">{{ meetup.desc }}</text>
		</view>

		<view class="fixed-cta">
			<view class="cta-btn" :class="{ 'is-joined': meetup.joined }" @tap="handleJoin">
				<text>{{ meetup.joined ? '已加入本局 · 点击退出' : '申请加入这个搭子局' }}</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { appStore, toggleJoinMeetup } from '@/store/appStore.js'

const meetupId = ref('mtp-frisbee')

onLoad((options) => {
	if (options && options.id) {
		meetupId.value = options.id
	}
})

const meetup = computed(() => {
	return appStore.meetups.find((m) => m.id === meetupId.value) || appStore.meetups[0]
})

function goBack() {
	uni.navigateBack({ fail: () => uni.reLaunch({ url: '/pages/community/feed' }) })
}

function handleJoin() {
	toggleJoinMeetup(meetup.value.id)
	uni.showToast({
		title: meetup.value.joined ? '加入成功，记得准时集合！' : '已退出该组局',
		icon: 'none'
	})
}
</script>

<style scoped>
.cover-wrap {
	height: 460rpx;
	position: relative;
	overflow: hidden;
}

.cover-img {
	width: 100%;
	height: 100%;
}

.cover-scrim {
	position: absolute;
	inset: 0;
	background: linear-gradient(180deg, rgba(20, 22, 25, 0.25) 0%, rgba(20, 22, 25, 0.85) 100%);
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
	background: rgba(255, 255, 255, 0.2);
	backdrop-filter: blur(12px);
	padding: 12rpx 24rpx;
	border-radius: 999rpx;
}

.cover-info {
	position: absolute;
	left: 32rpx;
	right: 32rpx;
	bottom: 36rpx;
	z-index: 3;
}

.sport-badge {
	display: inline-block;
	background: #A7F3D0;
	color: #141619;
	font-size: 22rpx;
	font-weight: 800;
	padding: 8rpx 20rpx;
	border-radius: 999rpx;
	margin-bottom: 12rpx;
}

.cover-title {
	display: block;
	font-size: 44rpx;
	font-weight: 900;
	color: #ffffff;
}

.info-card {
	margin: 24rpx 32rpx 0;
	padding: 28rpx 30rpx;
}

.meta-row {
	display: flex;
	justify-content: space-between;
	padding: 14rpx 0;
	border-bottom: 2rpx solid rgba(20, 22, 25, 0.06);
}

.meta-row:last-child {
	border-bottom: none;
}

.meta-label {
	font-size: 26rpx;
	color: var(--ink-secondary);
}

.meta-val {
	font-size: 26rpx;
	font-weight: 700;
	color: var(--ink-primary);
}

.host-header {
	display: flex;
	align-items: center;
	gap: 20rpx;
	margin-bottom: 20rpx;
}

.host-avatar {
	width: 84rpx;
	height: 84rpx;
	border-radius: 50%;
}

.host-name {
	display: block;
	font-size: 30rpx;
	font-weight: 800;
	color: var(--ink-primary);
}

.host-sub {
	display: block;
	font-size: 22rpx;
	color: #10B981;
	margin-top: 4rpx;
}

.desc-text {
	font-size: 28rpx;
	line-height: 1.65;
	color: var(--ink-secondary);
}

.fixed-cta {
	position: fixed;
	left: 0;
	right: 0;
	bottom: 0;
	padding: 20rpx 32rpx calc(env(safe-area-inset-bottom, 0px) + 28rpx);
	background: rgba(243, 250, 247, 0.92);
	backdrop-filter: blur(16px);
}

.cta-btn {
	height: 98rpx;
	border-radius: 999rpx;
	background: #141619;
	color: #A7F3D0;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 32rpx;
	font-weight: 800;
}

.cta-btn.is-joined {
	background: #10B981;
	color: #ffffff;
}
</style>
