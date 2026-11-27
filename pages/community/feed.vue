<template>
	<view class="page-shell page-shell--community safe-top">
		<view class="header-row">
			<image class="art-title" src="/static/typography/TYP-04.png" mode="heightFix" />
			<view class="create-btn" @tap="go('/pages/community/create-meetup')">+ 发起组局</view>
		</view>

		<!-- Bento 社区快捷入口 [ICO-06 ~ ICO-10] -->
		<view class="bento-strip">
			<view class="bento-chip glass-card" v-for="b in bentoItems" :key="b.label" @tap="selectSport(b.sport)">
				<image class="bento-icon" :src="b.icon" mode="aspectFit" />
				<text class="bento-label">{{ b.label }}</text>
			</view>
		</view>

		<!-- 双列主题海报卡 [IMG-06 + TYP-05] & [IMG-07 + TYP-06] -->
		<view class="poster-grid">
			<view
				v-for="item in posterMeetups"
				:key="item.id"
				class="poster-card"
				@tap="openMeetup(item.id)"
			>
				<image class="poster-img" :src="item.poster" mode="aspectFill" />
				<view class="poster-top">
					<image v-if="item.titleArt" class="poster-art" :src="item.titleArt" mode="widthFix" />
					<text v-else class="poster-fallback-title">{{ item.title }}</text>
				</view>
				<view class="poster-foot">
					<text class="poster-meta">{{ item.time }}</text>
					<text class="poster-count">{{ item.joinedCount }}/{{ item.maxCount }} 人</text>
				</view>
			</view>
		</view>

		<!-- 最新校园组局列表 -->
		<view class="section-head">
			<text class="section-title">最新搭子组局</text>
			<text class="section-filter" @tap="activeSport = '全部'">{{ activeSport === '全部' ? '共 ' + filteredMeetups.length + ' 局' : '清除筛选' }}</text>
		</view>

		<view class="meetup-list">
			<view
				v-for="m in filteredMeetups"
				:key="m.id"
				class="meetup-card glass-card"
				@tap="openMeetup(m.id)"
			>
				<image class="meetup-thumb" :src="m.poster" mode="aspectFill" />
				<view class="meetup-body">
					<view class="meetup-tags">
						<text class="sport-tag">{{ m.sport }}</text>
						<text class="count-tag">{{ m.joinedCount }}/{{ m.maxCount }} 人</text>
					</view>
					<text class="meetup-title">{{ m.title }}</text>
					<text class="meetup-loc">{{ m.time }} · {{ m.location }}</text>
					<view class="meetup-host">
						<image class="host-avatar" :src="m.hostAvatar" mode="aspectFill" />
						<text class="host-name">局主 {{ m.hostName }}</text>
						<text class="join-state">{{ m.joined ? '已加入' : '去看看 ›' }}</text>
					</view>
				</view>
			</view>
		</view>

		<FloatingTabBar current="community" />
	</view>
</template>

<script setup>
import { ref, computed } from 'vue'
import FloatingTabBar from '@/components/FloatingTabBar.vue'
import { appStore } from '@/store/appStore.js'

const activeSport = ref('全部')

const bentoItems = [
	{ label: '极速找搭', icon: '/static/icons_glass/ICO-06.png', sport: '全部' },
	{ label: '周末主题局', icon: '/static/icons_glass/ICO-07.png', sport: '飞盘' },
	{ label: '部落大厅', icon: '/static/icons_glass/ICO-08.png', sport: '全部' },
	{ label: '打卡挑战', icon: '/static/icons_glass/ICO-09.png', sport: '跑步' },
	{ label: '约球广场', icon: '/static/icons_glass/ICO-10.png', sport: '篮球' }
]

const posterMeetups = computed(() => appStore.meetups.slice(0, 2))
const filteredMeetups = computed(() => {
	if (activeSport.value === '全部') return appStore.meetups
	return appStore.meetups.filter((m) => m.sport === activeSport.value)
})

function selectSport(sport) {
	activeSport.value = sport
}

function go(url) {
	uni.navigateTo({ url })
}

function openMeetup(id) {
	uni.navigateTo({ url: `/pages/community/meetup-detail?id=${id}` })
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

.create-btn {
	background: #141619;
	color: #A7F3D0;
	font-size: 26rpx;
	font-weight: 700;
	padding: 14rpx 28rpx;
	border-radius: 999rpx;
}

.bento-strip {
	padding: 0 32rpx 24rpx;
	display: flex;
	gap: 14rpx;
	overflow-x: auto;
}

.bento-chip {
	flex: 1;
	min-width: 124rpx;
	padding: 18rpx 10rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 8rpx;
}

.bento-icon {
	width: 72rpx;
	height: 72rpx;
}

.bento-label {
	font-size: 21rpx;
	font-weight: 700;
	color: var(--ink-primary);
	white-space: nowrap;
}

.poster-grid {
	padding: 0 32rpx 28rpx;
	display: flex;
	gap: 20rpx;
}

.poster-card {
	flex: 1;
	height: 396rpx;
	border-radius: 36rpx;
	overflow: hidden;
	position: relative;
	box-shadow: var(--shadow-soft);
}

.poster-img {
	width: 100%;
	height: 100%;
	position: absolute;
	inset: 0;
}

.poster-top {
	position: relative;
	z-index: 2;
	padding: 24rpx 20rpx 0;
}

.poster-art {
	width: 100%;
}

.poster-fallback-title {
	font-size: 34rpx;
	font-weight: 900;
	color: #ffffff;
}

.poster-foot {
	position: absolute;
	left: 16rpx;
	right: 16rpx;
	bottom: 16rpx;
	z-index: 2;
	background: rgba(20, 22, 25, 0.72);
	backdrop-filter: blur(12px);
	border-radius: 24rpx;
	padding: 14rpx 18rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.poster-meta {
	font-size: 22rpx;
	color: #ffffff;
}

.poster-count {
	font-size: 22rpx;
	font-weight: 700;
	color: #A7F3D0;
}

.section-head {
	margin: 0 32rpx 18rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.section-title {
	font-size: 34rpx;
	font-weight: 800;
	color: var(--ink-primary);
}

.section-filter {
	font-size: 24rpx;
	color: #059669;
	font-weight: 600;
}

.meetup-list {
	padding: 0 32rpx;
	display: flex;
	flex-direction: column;
	gap: 20rpx;
}

.meetup-card {
	padding: 20rpx;
	display: flex;
	gap: 20rpx;
}

.meetup-thumb {
	width: 184rpx;
	height: 184rpx;
	border-radius: 26rpx;
	flex-shrink: 0;
}

.meetup-body {
	flex: 1;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}

.meetup-tags {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.sport-tag {
	font-size: 20rpx;
	font-weight: 700;
	color: #047857;
	background: rgba(167, 243, 208, 0.65);
	padding: 6rpx 16rpx;
	border-radius: 999rpx;
}

.count-tag {
	font-size: 22rpx;
	font-weight: 700;
	color: var(--ink-secondary);
}

.meetup-title {
	font-size: 32rpx;
	font-weight: 800;
	color: var(--ink-primary);
}

.meetup-loc {
	font-size: 23rpx;
	color: var(--ink-secondary);
}

.meetup-host {
	display: flex;
	align-items: center;
	gap: 10rpx;
}

.host-avatar {
	width: 40rpx;
	height: 40rpx;
	border-radius: 50%;
}

.host-name {
	font-size: 22rpx;
	color: var(--ink-secondary);
	flex: 1;
}

.join-state {
	font-size: 24rpx;
	font-weight: 700;
	color: #10B981;
}
</style>
