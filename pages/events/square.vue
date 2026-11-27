<template>
	<view class="page-shell page-shell--event safe-top">
		<view class="header-row">
			<image class="art-title" src="/static/typography/TYP-03.png" mode="heightFix" />
			<view class="rank-pill" @tap="go('/pages/events/ranking')">校园榜单 ›</view>
		</view>

		<!-- 主视觉赛事 Hero 卡 [IMG-03] -->
		<view class="event-hero" @tap="openDetail(featuredEvent.id)">
			<image class="event-hero-img" :src="featuredEvent.cover" mode="aspectFill" />
			<view class="event-hero-scrim"></view>
			<view class="event-hero-body">
				<view class="hero-top-row">
					<view class="live-badge">LIVE · 夜场焦点战</view>
					<image class="emblem-sm" :src="featuredEvent.emblem" mode="aspectFit" />
				</view>
				<view>
					<text class="hero-title">{{ featuredEvent.title }}</text>
					<text class="hero-sub">{{ featuredEvent.subtitle }}</text>
					<view class="hero-foot">
						<text class="hero-time">{{ featuredEvent.time }}</text>
						<view class="hero-cta">查看赛况</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 赛事盾徽快览 [EMB-01 ~ EMB-04] -->
		<view class="section-head">
			<text class="section-title">热门校园联赛</text>
			<text class="section-sub">冰川蓝 × 电光紫频道</text>
		</view>

		<view class="event-list">
			<view
				v-for="evt in otherEvents"
				:key="evt.id"
				class="event-card"
				@tap="openDetail(evt.id)"
			>
				<image class="event-cover" :src="evt.cover" mode="aspectFill" />
				<view class="event-scrim"></view>
				<view class="event-overlay">
					<image class="event-emblem" :src="evt.emblem" mode="aspectFit" />
					<view class="event-texts">
						<text class="event-name">{{ evt.title }}</text>
						<text class="event-desc">{{ evt.subtitle }}</text>
						<text class="event-meta">{{ evt.participants }} 人已关注 · {{ evt.joined ? '已报名' : '可报名' }}</text>
					</view>
				</view>
			</view>
		</view>

		<FloatingTabBar current="events" />
	</view>
</template>

<script setup>
import { computed } from 'vue'
import FloatingTabBar from '@/components/FloatingTabBar.vue'
import { appStore } from '@/store/appStore.js'

const featuredEvent = computed(() => appStore.events[0])
const otherEvents = computed(() => appStore.events.slice(1))

function go(url) {
	uni.navigateTo({ url })
}

function openDetail(id) {
	uni.navigateTo({ url: `/pages/events/detail?id=${id}` })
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
	height: 82rpx;
	width: 260rpx;
}

.rank-pill {
	font-size: 24rpx;
	font-weight: 700;
	color: #ffffff;
	background: #1B1538;
	padding: 14rpx 26rpx;
	border-radius: 999rpx;
}

.event-hero {
	margin: 8rpx 32rpx 30rpx;
	height: 360rpx;
	border-radius: 40rpx;
	overflow: hidden;
	position: relative;
	box-shadow: 0 18rpx 42rpx rgba(27, 21, 56, 0.22);
}

.event-hero-img {
	width: 100%;
	height: 100%;
	position: absolute;
	inset: 0;
}

.event-hero-scrim {
	position: absolute;
	inset: 0;
	background: linear-gradient(180deg, rgba(27, 21, 56, 0.2) 0%, rgba(27, 21, 56, 0.88) 100%);
}

.event-hero-body {
	position: relative;
	z-index: 2;
	height: 100%;
	padding: 28rpx 30rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}

.hero-top-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.live-badge {
	background: #B8F22C;
	color: #1B1538;
	font-size: 22rpx;
	font-weight: 800;
	padding: 8rpx 20rpx;
	border-radius: 999rpx;
}

.emblem-sm {
	width: 72rpx;
	height: 72rpx;
}

.hero-title {
	display: block;
	font-size: 40rpx;
	font-weight: 800;
	color: #ffffff;
}

.hero-sub {
	display: block;
	font-size: 24rpx;
	color: rgba(255, 255, 255, 0.82);
	margin-top: 8rpx;
}

.hero-foot {
	margin-top: 20rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.hero-time {
	font-size: 22rpx;
	color: #CBE7FF;
}

.hero-cta {
	background: #6C3CE9;
	color: #ffffff;
	font-size: 24rpx;
	font-weight: 700;
	padding: 12rpx 26rpx;
	border-radius: 999rpx;
}

.section-head {
	margin: 0 32rpx 20rpx;
	display: flex;
	justify-content: space-between;
	align-items: baseline;
}

.section-title {
	font-size: 34rpx;
	font-weight: 800;
	color: #1B1538;
}

.section-sub {
	font-size: 22rpx;
	color: #6C3CE9;
	font-weight: 600;
}

.event-list {
	padding: 0 32rpx;
	display: flex;
	flex-direction: column;
	gap: 24rpx;
}

.event-card {
	height: 248rpx;
	border-radius: 36rpx;
	overflow: hidden;
	position: relative;
	box-shadow: var(--shadow-soft);
}

.event-cover {
	width: 100%;
	height: 100%;
	position: absolute;
	inset: 0;
}

.event-scrim {
	position: absolute;
	inset: 0;
	background: linear-gradient(90deg, rgba(27, 21, 56, 0.9) 0%, rgba(27, 21, 56, 0.45) 62%, rgba(27, 21, 56, 0.1) 100%);
}

.event-overlay {
	position: relative;
	z-index: 2;
	height: 100%;
	padding: 28rpx;
	display: flex;
	align-items: center;
	gap: 24rpx;
}

.event-emblem {
	width: 96rpx;
	height: 96rpx;
	flex-shrink: 0;
}

.event-texts {
	flex: 1;
	display: flex;
	flex-direction: column;
	gap: 8rpx;
}

.event-name {
	font-size: 32rpx;
	font-weight: 800;
	color: #ffffff;
}

.event-desc {
	font-size: 24rpx;
	color: rgba(255, 255, 255, 0.8);
}

.event-meta {
	font-size: 22rpx;
	color: #B8F22C;
	font-weight: 600;
	margin-top: 6rpx;
}
</style>
