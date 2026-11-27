<template>
	<view class="page-shell page-shell--profile safe-top profile-page">
		<view class="profile-content">
			<view class="toolbar">
				<view
					v-for="action in shortcuts" :key="action.label" class="round-button"
					role="button" tabindex="0" :aria-label="action.label"
					@tap="go(action.url)" @keydown.enter.space.prevent="go(action.url)"
				>
					<view v-if="action.icon === 'bell'" class="bell" aria-hidden="true"></view>
					<text v-else class="gear" aria-hidden="true">⚙︎</text>
					<view v-if="action.icon === 'bell' && hasUnread" class="unread-dot"></view>
				</view>
			</view>

			<view class="identity">
				<view class="avatar-ring">
					<image class="avatar" :src="appStore.user.avatar" mode="aspectFill" :aria-label="appStore.user.name" />
				</view>
				<view class="identity-copy">
					<view class="name-line">
						<text class="user-name">{{ appStore.user.name }}</text>
						<text class="level">{{ appStore.user.level }}</text>
					</view>
					<text class="affiliation">{{ affiliation }}</text>
					<text class="signature">{{ appStore.user.bio }}</text>
				</view>
			</view>

			<view class="mileage-card">
				<view class="metrics">
					<view class="metric">
						<text class="metric-value kinetic-num lime">{{ appStore.user.totalKm }}</text>
						<text class="metric-label">学期里程(km)</text>
					</view>
					<view class="metric">
						<text class="metric-value kinetic-num">{{ appStore.user.streakDays }}</text>
						<text class="metric-label">连续打卡(天)</text>
					</view>
					<view class="metric">
						<text class="metric-value kinetic-num">{{ appStore.user.meetupsJoinedCount }}</text>
						<text class="metric-label">参与组局(场)</text>
					</view>
				</view>
				<view class="progress-copy">
					<text>阳光体育进度 · {{ progress }}%</text>
					<text class="next-level">{{ remainingKm > 0 ? '距 Lv.6 领跑官差 ' + remainingKm.toFixed(1) + ' km' : '已达成 Lv.6 领跑官里程目标' }}</text>
				</view>
				<view class="progress-track">
					<view class="progress-fill" :style="{ width: progress + '%' }"></view>
				</view>
			</view>

			<view class="glass-card honors">
				<view class="honors-heading" role="button" tabindex="0" @tap="showHonors" @keydown.enter.space.prevent="showHonors">
					<text class="section-title">我的荣誉勋章</text>
					<view class="honors-count">
						<text>已点亮 {{ appStore.user.badges.length }} / 12</text>
						<view class="chevron"></view>
					</view>
				</view>
				<view class="badge-list">
					<view v-for="badge in appStore.user.badges" :key="badge.id" class="badge">
						<view class="badge-face" :class="'face-' + badge.id">
							<image class="badge-art" :src="badge.icon" mode="aspectFit" :aria-label="badge.name" />
						</view>
						<text class="badge-name">{{ badge.name }}</text>
					</view>
				</view>
			</view>

			<view class="highlights">
				<view
					v-for="card in highlights" :key="card.title" class="highlight glass-card" :class="card.tone"
					role="button" tabindex="0" @tap="go('/pages/events/ranking')"
					@keydown.enter.space.prevent="go('/pages/events/ranking')"
				>
					<text class="highlight-title">{{ card.title }}</text>
					<text class="highlight-value kinetic-num">{{ card.value }}</text>
					<text class="highlight-note">{{ card.note }}</text>
				</view>
			</view>

			<view class="glass-card profile-menu">
				<view
					v-for="item in menu" :key="item.url" class="menu-row" role="button" tabindex="0"
					@tap="go(item.url)" @keydown.enter.space.prevent="go(item.url)"
				>
					<text class="menu-title">{{ item.title }}</text>
					<text class="menu-value" :class="{ connected: item.connected }">{{ item.value }}</text>
					<view class="chevron"></view>
				</view>
			</view>
		</view>
		<FloatingTabBar current="profile" />
	</view>
</template>

<script setup>
import { computed } from 'vue'
import FloatingTabBar from '@/components/FloatingTabBar.vue'
import { appStore } from '@/store/appStore.js'

const shortcuts = [
	{ label: '消息与通知', icon: 'bell', url: '/pages/social/inbox' },
	{ label: '设置与隐私', icon: 'gear', url: '/pages/profile/settings' }
]
const hasUnread = computed(() => appStore.inbox.notifications.some(item => item.unread > 0))
const affiliation = computed(() => appStore.auth.verified
	? appStore.user.college
	: appStore.user.college.split(' · ').slice(0, 2).join(' · '))
const remainingKm = computed(() => Math.max(0, appStore.user.semesterGoalKm - appStore.user.totalKm))
const progress = computed(() => appStore.user.semesterGoalKm > 0
	? Math.min(100, Math.round(appStore.user.totalKm * 100 / appStore.user.semesterGoalKm))
	: 0)
const pendingCount = computed(() => appStore.meetups.filter(item => item.joined).length
	+ appStore.events.filter(item => item.joined && item.id !== 'evt-soccer-cup').length)
const highlights = computed(() => [
	{ tone: 'mint', title: '本周运动消耗', value: appStore.user.weeklyKcal.toLocaleString('en-US') + ' kcal', note: '较上周 +18%' },
	{ tone: 'ice', title: '校园活跃排名', value: appStore.user.activeRankPct, note: '全校第 ' + appStore.user.schoolRankNo + ' 名' }
])
const menu = computed(() => [
	{ title: '我的赛事报名与组局', value: pendingCount.value + ' 场待参加', url: '/pages/profile/schedule' },
	{ title: '智能手表与健康数据同步', value: appStore.health.watchConnected ? 'Apple Watch 已连' : '未连接', connected: appStore.health.watchConnected, url: '/pages/health/dashboard' },
	{ title: '学院认证与隐私设置', value: appStore.auth.verified ? '已实名认证' : '待实名认证', url: '/pages/profile/settings' }
])

function go(url) {
	uni.navigateTo({ url })
}

function showHonors() {
	uni.showModal({
		title: '我的荣誉勋章',
		content: '已点亮 ' + appStore.user.badges.length + ' / 12\n' + appStore.user.badges.map(badge => badge.name).join(' · '),
		showCancel: false,
		confirmText: '知道了'
	})
}
</script>

<style scoped>
.profile-page {
	padding-top: calc(max(88rpx, var(--status-bar-height, 0rpx), env(safe-area-inset-top, 0rpx)) + 22rpx);
	padding-bottom: calc(198rpx + env(safe-area-inset-bottom, 0rpx));
	background-color: #f5f7fa;
	background-image:
		radial-gradient(ellipse at 22% 20%, rgba(173, 249, 217, 0.58), transparent 48%),
		radial-gradient(ellipse at 46% 39%, rgba(218, 249, 165, 0.50), transparent 43%),
		radial-gradient(ellipse at 81% 30%, rgba(197, 226, 255, 0.68), transparent 51%);
	background-size: 100% 440rpx;
	background-repeat: no-repeat;
}
.profile-content { padding: 0 32rpx; }
.toolbar, .identity, .name-line, .metrics, .progress-copy, .honors-heading,
.honors-count, .badge-list, .highlights, .menu-row {
	display: flex;
	align-items: center;
}
.toolbar { justify-content: flex-end; gap: 16rpx; }
.round-button {
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 64rpx;
	height: 64rpx;
	border-radius: 50%;
	border: 2rpx solid rgba(255, 255, 255, 0.94);
	background: rgba(255, 255, 255, 0.82);
}
.round-button::before { content: ''; position: absolute; inset: -8rpx; }
.bell {
	position: relative;
	width: 25rpx;
	height: 26rpx;
	border: 3.5rpx solid var(--ink-primary);
	border-radius: 16rpx 16rpx 4rpx 4rpx;
}
.bell::before, .bell::after { position: absolute; content: ''; }
.bell::before { left: -6rpx; right: -6rpx; bottom: -3rpx; height: 4rpx; border-radius: 4rpx; background: var(--ink-primary); }
.bell::after { left: 6rpx; bottom: -10rpx; width: 7rpx; height: 4rpx; border-radius: 0 0 8rpx 8rpx; background: var(--ink-primary); }
.unread-dot { position: absolute; top: 10rpx; right: 10rpx; width: 12rpx; height: 12rpx; border: 2rpx solid white; border-radius: 50%; background: #ff5267; }
.gear { font-family: "Segoe UI Symbol", sans-serif; font-size: 34rpx; line-height: 1; color: #46515f; }
.identity { gap: 26rpx; margin: 26rpx 0; }
.avatar-ring {
	flex-shrink: 0;
	width: 124rpx;
	height: 124rpx;
	padding: 6rpx;
	border-radius: 50%;
	background: linear-gradient(35deg, #713cfa 12%, #b8f22c 80%);
	background: conic-gradient(from 30deg, #b8f22c, #a0cf84 25%, #7440ff 56%, #8871ba 75%, #b8f22c);
}
.avatar { display: block; width: 100%; height: 100%; border-radius: 50%; }
.identity-copy { flex: 1; min-width: 0; }
.name-line { gap: 14rpx; margin-bottom: 4rpx; }
.user-name { font-size: 44rpx; font-weight: 900; line-height: 54rpx; }
.level { padding: 0 16rpx; border-radius: 24rpx; background: #141619; color: #c6fa4b; font-size: 19rpx; line-height: 35rpx; font-weight: 750; }
.affiliation, .signature { display: block; font-size: 21rpx; line-height: 32rpx; }
.affiliation { color: var(--ink-secondary); font-weight: 550; }
.signature { color: var(--ink-muted); }
.mileage-card {
	padding: 34rpx 34rpx 30rpx;
	border-radius: 44rpx;
	color: white;
	background: linear-gradient(26deg, #252c37, #1c212a 54%, #15181f);
	box-shadow: 0 22rpx 38rpx -12rpx rgba(20, 24, 31, 0.34);
}
.metrics { padding-bottom: 22rpx; border-bottom: 2rpx solid rgba(255, 255, 255, 0.13); }
.metric { flex: 1; text-align: center; }
.metric-value, .highlight-value {
	display: block;
	font-family: "Barlow Condensed", Impact, "DIN Condensed", "Arial Narrow", sans-serif;
	font-style: italic;
	font-weight: 900;
}
.metric-value { font-size: 50rpx; line-height: 64rpx; letter-spacing: -1.5rpx; }
.lime, .next-level { color: #c6fa4b; }
.metric-label { display: block; color: #c5cfdb; font-size: 19rpx; line-height: 30rpx; }
.progress-copy { justify-content: space-between; gap: 8rpx; margin: 16rpx 0 8rpx; color: #d5dde5; font-size: 19rpx; line-height: 26rpx; }
.next-level { font-weight: 750; }
.progress-track { overflow: hidden; height: 12rpx; border-radius: 12rpx; background: rgba(255, 255, 255, 0.18); }
.progress-fill { height: 100%; border-radius: 12rpx; background: linear-gradient(180deg, #ccfc4c, #8eec59 45%, #35d5a3); }
.honors, .profile-menu, .highlight { box-shadow: none; }
.honors { margin-top: 26rpx; padding: 24rpx 30rpx 30rpx; border-radius: 40rpx; }
.honors-heading, .badge-list { justify-content: space-between; }
.honors-heading { min-height: 36rpx; }
.section-title { font-size: 27rpx; font-weight: 800; }
.honors-count { gap: 6rpx; color: var(--ink-muted); font-size: 21rpx; }
.chevron { flex-shrink: 0; width: 10rpx; height: 10rpx; border-top: 2.5rpx solid currentColor; border-right: 2.5rpx solid currentColor; transform: rotate(45deg); }
.badge-list { margin-top: 22rpx; }
.badge { display: flex; flex-direction: column; align-items: center; gap: 8rpx; }
.badge-face { width: 96rpx; height: 96rpx; border: 2rpx solid white; border-radius: 32rpx; overflow: hidden; box-shadow: 0 6rpx 12rpx rgba(30, 46, 61, 0.07); }
.face-ICO-11 { background: linear-gradient(40deg, #faf2df, #e4ffab); }
.face-ICO-12 { background: linear-gradient(40deg, #ecebf7, #ceecff); }
.face-ICO-13 { background: linear-gradient(40deg, #faeaf0, #e9e2ff); }
.face-ICO-14 { background: linear-gradient(40deg, #faecf2, #d5fae9); }
.badge-art { display: block; width: 100%; height: 100%; }
.badge-name { color: #243048; font-size: 20rpx; font-weight: 700; line-height: 30rpx; }
.highlights { align-items: stretch; gap: 18rpx; margin: 26rpx 0; }
.highlight { flex: 1; min-width: 0; padding: 18rpx 26rpx; border-radius: 34rpx; }
.highlight.mint { background: linear-gradient(40deg, #fff 4%, #e3faec); }
.highlight.ice { background: linear-gradient(40deg, #fff 4%, #e2f0fd); }
.highlight-title { display: block; font-size: 21rpx; line-height: 32rpx; font-weight: 750; color: #006447; }
.ice .highlight-title { color: #00568a; }
.highlight-value { font-size: 39rpx; line-height: 52rpx; letter-spacing: -1rpx; }
.highlight-note { display: block; color: var(--ink-muted); font-size: 19rpx; line-height: 28rpx; }
.profile-menu { padding: 4rpx 28rpx; border-radius: 36rpx; }
.menu-row { min-height: 76rpx; gap: 12rpx; color: #8fa1b8; }
.menu-row + .menu-row { border-top: 1rpx solid #edf0f4; }
.menu-title { flex: 1; color: var(--ink-primary); font-size: 24rpx; font-weight: 700; }
.menu-value { color: var(--ink-muted); font-size: 21rpx; font-weight: 600; }
.menu-value.connected { color: #009e70; }
.round-button:active, .highlight:active, .menu-row:active { opacity: 0.75; }
</style>
