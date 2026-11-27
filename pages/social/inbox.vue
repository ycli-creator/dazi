<template>
	<view class="page-shell page-shell--profile safe-top screen">
		<text class="watermark">INBOX</text>
		<SubNavBar
			title="消息与通知"
			right-text="全部已读"
			fallback-url="/pages/community/feed"
			@right-tap="markAllNotificationsRead"
		/>
		<view class="content">
			<view class="row filters">
				<text
					v-for="f in filters"
					:key="f[0]"
					class="filter"
					:class="{ active: filter === f[0] }"
					@tap="filter = f[0]"
				>
					{{ f[1] }}{{ f[0] === 'all' ? ' (' + unread + ')' : '' }}
				</text>
			</view>
			<view
				v-if="appStore.inbox.invitePending && (filter === 'all' || filter === 'invite')"
				class="card invitation"
			>
				<view class="row">
					<image class="avatar" src="/static/avatars/AVT-04.png" />
					<view>
						<text class="strong">阿飞 邀请你加入组局</text>
						<text class="subtitle">「周六下午净月大草坪 · 飞盘社交局」</text>
					</view>
				</view>
				<view class="row choices">
					<view class="choice flex" @tap="respond(false)">暂不参加</view>
					<view class="choice accept flex" @tap="respond(true)">同意加入并进群 ✓</view>
				</view>
			</view>
			<view v-if="messages.length" class="card messages">
				<view v-for="n in messages" :key="n.id" class="row message" @tap="open(n)">
					<image class="avatar" :class="{ badge: n.type === 'system' }" :src="n.avatar" mode="aspectFit" />
					<view class="flex">
						<text class="strong">{{ n.title }}</text>
						<text class="preview">{{ n.sub }}</text>
					</view>
					<view class="trail">
						<text class="note">{{ n.time }}</text>
						<text v-if="n.unread" class="count">{{ n.unread }}</text>
					</view>
				</view>
			</view>
			<view v-else-if="filter !== 'invite' || !appStore.inbox.invitePending" class="card center small">
				暂无新消息
			</view>
			<view class="card row push" @tap="settings">
				<view class="push-icon center">🔔</view>
				<view class="flex">
					<text class="strong">校园实时推送已{{ appStore.settings.pushEnabled ? '开启' : '关闭' }}</text>
					<text class="note">组局集合前 30 分钟自动提醒你</text>
				</view>
				<text class="pill manage">管理</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, computed } from 'vue'
import SubNavBar from '@/components/SubNavBar.vue'
import {
	appStore,
	markAllNotificationsRead,
	respondInvite,
	persistStore,
	toggleJoinMeetup,
} from '@/store/appStore.js'
const filters = [
	['all', '全部'],
	['invite', '组局邀约'],
	['chat', '小队群聊'],
	['event', '赛事提醒'],
]
const filter = ref('all')
const messages = computed(() =>
	appStore.inbox.notifications.filter((n) => filter.value === 'all' || n.type === filter.value)
)
const unread = computed(() => appStore.inbox.notifications.reduce((sum, n) => sum + n.unread, 0))
function respond(accept) {
	respondInvite(accept)
	if (accept) {
		const m = appStore.meetups.find((m) => m.id === 'mtp-frisbee')
		if (m && !m.joined && m.joinedCount < m.maxCount) toggleJoinMeetup(m.id)
		uni.navigateTo({ url: '/pages/social/chat' })
	}
}
function open(n) {
	n.unread = 0
	persistStore()
	uni.navigateTo({ url: n.targetUrl })
}
function settings() {
	uni.navigateTo({ url: '/pages/profile/settings' })
}
</script>

<style scoped>
.screen {
	font-size: 24rpx;
	box-sizing: border-box;
	color: #141619;
	background-size: 100% 420rpx;
	background-repeat: no-repeat;
}
.content {
	position: relative;
	padding: 0 32rpx;
}
.row,
.between,
.center {
	display: flex;
	align-items: center;
}
.between {
	justify-content: space-between;
	gap: 12rpx;
}
.center {
	justify-content: center;
}
.row {
	gap: 14rpx;
}
.flex {
	flex: 1;
	min-width: 0;
}
.title {
	font-size: 28rpx;
	font-weight: 850;
}
.strong {
	font-weight: 750;
}
.small {
	font-size: 21rpx;
	color: #53617a;
}
.note {
	display: block;
	font-size: 19rpx;
	color: #687690;
	margin-top: 5rpx;
}
.pill {
	display: inline-block;
	padding: 5rpx 16rpx;
	border-radius: 99rpx;
	font-size: 19rpx;
	line-height: 1.4;
	font-weight: 750;
}
.card {
	background: rgba(255, 255, 255, 0.96);
	border-radius: 38rpx;
	padding: 26rpx;
	margin: 24rpx 0;
}
.avatar {
	width: 68rpx;
	height: 68rpx;
	border-radius: 50%;
	background: #eef3f6;
}
.shade {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
}
.shade {
	background: linear-gradient(
		180deg,
		rgba(12, 14, 30, 0.18),
		rgba(12, 14, 30, 0.08) 34%,
		rgba(12, 14, 30, 0.83)
	);
}
.screen {
	background-color: #f5f7fa;
}
.watermark {
	right: 100rpx;
	color: #667690;
}
.filters {
	gap: 12rpx;
	margin-top: 12rpx;
}
.filter {
	background: #ffffffeb;
	border-radius: 50rpx;
	padding: 12rpx 21rpx;
	font-size: 21rpx;
	color: #475467;
	font-weight: 650;
}
.active {
	background: #141619;
	color: #c6fa4b;
}
.invitation {
	border: 2rpx solid #83eac2;
	padding: 30rpx;
}
.invitation .avatar,
.message .avatar {
	width: 82rpx;
	height: 82rpx;
}
.subtitle {
	display: block;
	color: #04ad76;
	font-size: 22rpx;
	margin-top: 5rpx;
}
.choices {
	margin-top: 22rpx;
	gap: 18rpx;
}
.choice {
	border-radius: 60rpx;
	text-align: center;
	padding: 15rpx 0;
	font-size: 22rpx;
	font-weight: 700;
	color: #55647b;
	background: #f1f5f9;
}
.accept {
	background: #141619;
	color: #a7f3d0;
}
.messages {
	padding: 14rpx 28rpx;
}
.message {
	min-height: 134rpx;
	gap: 20rpx;
}
.preview {
	display: block;
	font-size: 22rpx;
	color: #526079;
	line-height: 1.45;
	margin-top: 4rpx;
}
.trail {
	align-self: flex-start;
	padding-top: 25rpx;
	text-align: right;
}
.count {
	display: inline-block;
	margin-top: 7rpx;
	border-radius: 20rpx;
	background: #10b981;
	color: white;
	font-size: 18rpx;
	font-weight: 800;
	padding: 3rpx 12rpx;
}
.message .badge {
	border-radius: 22rpx;
	background: #ece9ff;
}
.push {
	padding: 28rpx 32rpx;
}
.push-icon {
	background: #d4fae8;
	border-radius: 20rpx;
	width: 64rpx;
	height: 64rpx;
	font-size: 35rpx;
}
.manage {
	background: #d0fae6;
	color: #087a57;
}
</style>
