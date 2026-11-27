<template>
	<view class="page-shell page-shell--profile safe-top">
		<!-- 顶部个人档案 -->
		<view class="profile-head">
			<image class="avatar-lg" :src="appStore.user.avatar" mode="aspectFill" />
			<view class="profile-meta">
				<text class="user-name">{{ appStore.user.name }}</text>
				<text class="user-college">{{ appStore.user.college }}</text>
			</view>
			<image class="club-crest" src="/static/emblems/EMB-07.png" mode="aspectFit" />
		</view>

		<!-- 磨砂黑卡运动资产卡 -->
		<view class="black-card">
			<view class="bc-head">
				<text class="bc-title">2026 校园运动护照</text>
				<text class="bc-tag">LV.6 活力跑者</text>
			</view>
			<view class="bc-stats">
				<view class="bc-col">
					<text class="bc-num">{{ appStore.user.totalKm }}</text>
					<text class="bc-label">累计里程 (km)</text>
				</view>
				<view class="bc-col">
					<text class="bc-num">{{ appStore.user.runsCount }}</text>
					<text class="bc-label">有效跑步次数</text>
				</view>
				<view class="bc-col">
					<text class="bc-num">{{ appStore.user.buddiesCount }}</text>
					<text class="bc-label">同校好搭子</text>
				</view>
			</view>
		</view>

		<!-- 荣誉玻璃勋章 [ICO-11 ~ ICO-14] -->
		<view class="section-head">
			<text class="section-title">我的轻玻璃荣誉勋章</text>
			<text class="section-meta">{{ appStore.user.badges.length }} / 4 已点亮</text>
		</view>
		<view class="badge-grid glass-card">
			<view class="badge-item" v-for="b in appStore.user.badges" :key="b.id">
				<image class="badge-icon" :src="b.icon" mode="aspectFit" />
				<text class="badge-name">{{ b.name }}</text>
			</view>
		</view>

		<!-- 快捷功能入口 -->
		<view class="menu-card glass-card">
			<view class="menu-row" @tap="go('/pages/run/summary')">
				<text class="menu-label">最近一次运动结算记录</text>
				<text class="menu-val">{{ appStore.lastRun.distanceKm }} km ›</text>
			</view>
			<view class="menu-row" @tap="go('/pages/events/ranking')">
				<text class="menu-label">校园跑量排行榜</text>
				<text class="menu-val">第 3 名 ›</text>
			</view>
			<view class="menu-row" @tap="go('/pages/community/create-meetup')">
				<text class="menu-label">发起新的校园组局</text>
				<text class="menu-val">去发布 ›</text>
			</view>
		</view>

		<FloatingTabBar current="profile" />
	</view>
</template>

<script setup>
import FloatingTabBar from '@/components/FloatingTabBar.vue'
import { appStore } from '@/store/appStore.js'

function go(url) {
	uni.navigateTo({ url })
}
</script>

<style scoped>
.profile-head {
	padding: 12rpx 32rpx 28rpx;
	display: flex;
	align-items: center;
	gap: 24rpx;
}

.avatar-lg {
	width: 128rpx;
	height: 128rpx;
	border-radius: 50%;
	border: 6rpx solid #ffffff;
	box-shadow: var(--shadow-soft);
}

.profile-meta {
	flex: 1;
	display: flex;
	flex-direction: column;
	gap: 8rpx;
}

.user-name {
	font-size: 42rpx;
	font-weight: 900;
	color: var(--ink-primary);
}

.user-college {
	font-size: 24rpx;
	color: var(--ink-secondary);
}

.club-crest {
	width: 76rpx;
	height: 76rpx;
}

.black-card {
	margin: 0 32rpx 30rpx;
	padding: 34rpx 32rpx;
	border-radius: 44rpx;
	background: linear-gradient(135deg, #141619 0%, #262A32 100%);
	color: #ffffff;
	box-shadow: 0 20rpx 46rpx rgba(20, 22, 25, 0.18);
}

.bc-head {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 30rpx;
}

.bc-title {
	font-size: 28rpx;
	font-weight: 700;
	color: rgba(255, 255, 255, 0.88);
}

.bc-tag {
	font-size: 22rpx;
	font-weight: 800;
	color: #141619;
	background: #B8F22C;
	padding: 8rpx 20rpx;
	border-radius: 999rpx;
}

.bc-stats {
	display: flex;
	justify-content: space-between;
}

.bc-col {
	display: flex;
	flex-direction: column;
	gap: 8rpx;
}

.bc-num {
	font-size: 46rpx;
	font-weight: 900;
	color: #ffffff;
}

.bc-label {
	font-size: 22rpx;
	color: rgba(255, 255, 255, 0.62);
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
	color: var(--ink-primary);
}

.section-meta {
	font-size: 24rpx;
	color: #10B981;
	font-weight: 600;
}

.badge-grid {
	margin: 0 32rpx 28rpx;
	padding: 26rpx 16rpx;
	display: flex;
	justify-content: space-between;
}

.badge-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 12rpx;
}

.badge-icon {
	width: 96rpx;
	height: 96rpx;
}

.badge-name {
	font-size: 22rpx;
	font-weight: 700;
	color: var(--ink-primary);
	text-align: center;
}

.menu-card {
	margin: 0 32rpx;
	padding: 10rpx 28rpx;
}

.menu-row {
	padding: 28rpx 0;
	display: flex;
	justify-content: space-between;
	align-items: center;
	border-bottom: 2rpx solid rgba(20, 22, 25, 0.06);
}

.menu-row:last-child {
	border-bottom: none;
}

.menu-label {
	font-size: 28rpx;
	font-weight: 600;
	color: var(--ink-primary);
}

.menu-val {
	font-size: 26rpx;
	color: var(--ink-secondary);
}
</style>
