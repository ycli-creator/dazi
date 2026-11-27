<template>
	<view class="page-shell--social safe-top screen chat">
		<text class="watermark">SQUAD</text>
		<view class="header">
			<SubNavBar
				:title="'飞盘社交局 (' + members + ')'"
				right-text="小队详情"
				fallback-url="/pages/social/inbox"
				@right-tap="detail"
			/>
			<view class="meeting between">
				<view>
					<text class="strong">本周六 16:00 · 净月大草坪东侧</text>
					<text class="sub">距集合还有 18 小时 · {{ members }}/16 人已确认</text>
				</view>
				<text class="pill" @tap="locate">去集合点</text>
			</view>
		</view>
		<scroll-view class="history" scroll-y :scroll-into-view="anchor" scroll-with-animation>
			<view class="log">
				<view v-for="(m, i) in appStore.chatMessages" :id="'msg-' + i" :key="m.id + '-' + i" class="line">
					<view v-if="m.kind === 'system'" class="center">
						<text class="system">{{ m.text }}</text>
					</view>
					<view v-else class="message" :class="{ mine: m.kind === 'me' || m.sender === appStore.user.name }">
						<image class="avatar" :src="m.avatar" mode="aspectFill" />
						<view v-if="m.kind === 'location'" class="location row" @tap="locate">
							<text class="pin center">⌖</text>
							<view>
								<text class="strong">{{ m.title }}</text>
								<text class="note">{{ m.sub }}</text>
							</view>
						</view>
						<view v-else class="body">
							<view v-if="m.kind === 'other'" class="byline row">
								<text>{{ m.sender }}</text>
								<text v-if="m.role" class="role">{{ m.role }}</text>
							</view>
							<view class="bubble">{{ m.text }}</view>
						</view>
					</view>
				</view>
			</view>
		</scroll-view>
		<view class="composer">
			<view class="row shortcuts">
				<text v-for="(q, i) in quick" :key="q" @tap="shortcut(i)">{{ q }}</text>
			</view>
			<view class="row">
				<input
					v-model="draft"
					class="field flex"
					placeholder="聊点什么，或 @小队搭子…"
					confirm-type="send"
					@confirm="send"
				/>
				<view class="send center" @tap="send">发送</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, computed, nextTick, onMounted } from 'vue'
import SubNavBar from '@/components/SubNavBar.vue'
import { appStore, sendChatMessage, persistStore } from '@/store/appStore.js'
const quick = ['发集合定位', '一键签到', '约顺路同行', '发装备清单']
const draft = ref('')
const anchor = ref('')
const members = computed(() => appStore.meetups.find((m) => m.id === 'mtp-frisbee')?.joinedCount ?? 13)
function detail() {
	uni.navigateTo({ url: '/pages/community/meetup-detail?id=mtp-frisbee' })
}
function locate() {
	uni.showModal({
		title: '集合定位',
		content: '净月大草坪东侧 · 大草坪东口\n距当前位置 420m',
		confirmText: '复制地点',
		success: (r) => {
			if (r.confirm) uni.setClipboardData({ data: '净月大草坪东口' })
		},
	})
}
async function bottom() {
	await nextTick()
	anchor.value = 'msg-' + (appStore.chatMessages.length - 1)
}
onMounted(() => {
	if (appStore.chatMessages.length > 5) bottom()
})
function send() {
	if (!draft.value.trim()) return
	sendChatMessage(draft.value)
	draft.value = ''
	bottom()
}
function shortcut(i) {
	if (i === 0) {
		appStore.chatMessages.push({
			id: 'loc-' + Date.now(),
			kind: 'location',
			sender: appStore.user.name,
			avatar: appStore.user.avatar,
			title: '集合定位 · 净月大草坪东口',
			sub: '距你当前位置 420m · 点击路线导航',
		})
		persistStore()
	} else {
		sendChatMessage(
			[
				'',
				'已签到，我到集合点啦！',
				'有顺路的搭子吗？一起去集合点吧。',
				'装备清单：飞盘、运动鞋、饮用水和毛巾。',
			][i]
		)
	}
	bottom()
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
.chat {
	position: relative;
	background-color: #f3faf7;
	height: 100vh;
	height: 100dvh;
	display: flex;
	flex-direction: column;
	overflow: hidden;
}
.watermark {
	color: #579a67;
	right: 54rpx;
}
.header,
.composer {
	position: relative;
	flex-shrink: 0;
}
.meeting {
	background: white;
	margin: 12rpx 32rpx 8rpx;
	border: 2rpx solid #b0f0d6;
	border-radius: 32rpx;
	padding: 20rpx 25rpx;
}
.sub {
	display: block;
	font-size: 21rpx;
	color: #00ab76;
}
.meeting .pill,
.role,
.pin {
	background: #d0fae6;
	color: #086644;
}
.history {
	flex: 1;
	height: 0;
	min-height: 0;
}
.log {
	padding: 16rpx 32rpx 24rpx;
}
.line {
	margin-bottom: 26rpx;
}
.system {
	border-radius: 50rpx;
	background: #e8eeeb;
	color: #637188;
	font-size: 20rpx;
	padding: 7rpx 22rpx;
}
.message {
	display: flex;
	align-items: flex-start;
	gap: 18rpx;
}
.message.mine {
	flex-direction: row-reverse;
}
.body {
	max-width: 72%;
}
.avatar {
	width: 68rpx;
	height: 68rpx;
	flex-shrink: 0;
}
.byline {
	font-size: 19rpx;
	font-weight: 700;
	color: #475467;
	margin-bottom: 6rpx;
}
.role {
	border-radius: 30rpx;
	padding: 1rpx 12rpx;
	font-size: 17rpx;
}
.bubble {
	background: white;
	border-radius: 0 32rpx 32rpx 32rpx;
	line-height: 1.5;
	padding: 19rpx 26rpx;
	font-size: 24rpx;
	white-space: pre-wrap;
	overflow-wrap: anywhere;
}
.mine .bubble {
	background: #141619;
	color: white;
	border-radius: 32rpx 0 32rpx 32rpx;
}
.location {
	background: white;
	border: 2rpx solid #b0f0d6;
	padding: 19rpx 24rpx;
	border-radius: 32rpx;
}
.pin {
	width: 70rpx;
	height: 70rpx;
	border-radius: 22rpx;
	font-size: 37rpx;
}
.composer {
	background: #ffffffeb;
	padding: 18rpx 32rpx calc(28rpx + env(safe-area-inset-bottom));
	border-bottom: 8rpx solid #eff8f3;
}
.shortcuts {
	margin-bottom: 16rpx;
	gap: 9rpx;
}
.shortcuts text {
	background: #f1f5f9;
	color: #475467;
	padding: 6rpx 14rpx;
	border-radius: 28rpx;
	font-size: 19rpx;
	font-weight: 650;
}
.field,
.send {
	height: 68rpx;
	border-radius: 44rpx;
	font-size: 24rpx;
}
.field {
	background: #f3f6f8;
	padding: 0 25rpx;
}
.send {
	background: #141619;
	color: #a7f3d0;
	width: 116rpx;
	font-weight: 750;
}
</style>
