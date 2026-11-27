<template>
	<view class="page-shell page-shell--event screen">
		<view class="hero">
			<image class="photo" :src="event.cover" mode="aspectFill" />
			<view class="shade"></view>
			<view class="safe-top">
				<SubNavBar dark right-text="⇧" fallback-url="/pages/events/square" @right-tap="share" />
			</view>
			<view class="hero-copy">
				<view class="row">
					<text class="pill lime">{{ event.homeTeam ? '● 直播中 · 68′' : '校园赛事' }}</text>
					<text>{{ event.league }}</text>
				</view>
				<text class="headline">{{ event.fullTitle }}</text>
				<text>📍 {{ event.venue }} · {{ event.viewers }}位同校同学正在围观</text>
			</view>
		</view>
		<view class="content">
			<view v-if="event.homeTeam" class="card scorecard">
				<view class="between match">
					<view class="team" @tap="side = 'home'">
						<image :src="event.homeTeam.emblem" mode="aspectFit" />
						<text>{{ event.homeTeam.name }}</text>
					</view>
					<view class="mid">
						<text class="pill half">下半场 68′</text>
						<text class="kinetic-num score">{{ event.homeTeam.score }} : {{ event.awayTeam.score }}</text>
						<text class="sync">● 实时同步</text>
					</view>
					<view class="team" @tap="side = 'away'">
						<image :src="event.awayTeam.emblem" mode="aspectFit" />
						<text>{{ event.awayTeam.name }}</text>
					</view>
				</view>
				<view class="between votes">
					<text @tap="side = 'home'">政法助威 {{ event.homeTeam.cheers.toLocaleString() }}</text>
					<text class="note">校园人气 PK</text>
					<text @tap="side = 'away'">{{ event.awayTeam.cheers.toLocaleString() }} 音乐助威</text>
				</view>
				<view class="meter"><view :style="{ width: percent + '%' }"></view></view>
			</view>
			<view v-if="event.homeTeam" class="card">
				<view class="between">
					<text class="title">赛况数据 &amp; 关键事件</text>
					<text class="link" @tap="showStats">技术统计 ›</text>
				</view>
				<view class="row metrics">
					<view v-for="metric in metrics" :key="metric[0]" class="between flex">
						<text class="small">{{ metric[0] }}</text>
						<text class="strong">{{ metric[1] }}</text>
					</view>
				</view>
				<view v-for="(goal, i) in event.timeline" :key="goal.min" class="row goal">
					<text class="pill" :class="i ? 'blue' : 'red'">{{ goal.min }}</text>
					<text class="strong flex">{{ goal.desc }}</text>
					<text class="small">{{ goal.team }}</text>
				</view>
			</view>
			<view v-if="event.gallery">
				<view class="between">
					<text class="title">现场纪实图集</text>
					<text class="small">体育记者团实拍</text>
				</view>
				<view class="row gallery">
					<view v-for="(src, i) in event.gallery" :key="src" class="shot flex" @tap="preview(src)">
						<image class="photo" :src="src" mode="aspectFill" />
						<view class="shade"></view>
						<text>真实抓拍 · {{ i ? '看台助威' : '边路突破' }}</text>
					</view>
				</view>
			</view>
			<view v-if="!event.homeTeam" class="card scorecard">
				<view class="row">
					<image class="avatar" :src="event.emblem" mode="aspectFit" />
					<view>
						<text class="title">{{ event.league }}</text>
						<text class="note">{{ event.subtitle }}</text>
					</view>
				</view>
				<view class="goal">{{ event.time }} · {{ event.participants }}人已参与</view>
			</view>
			<view v-if="comments.length" class="card">
				<text class="title">现场弹幕</text>
				<view v-for="(comment, i) in comments" :key="i" class="goal">
					{{ appStore.user.name }}　{{ comment }}
				</view>
			</view>
		</view>
		<view class="dock">
			<view v-if="event.homeTeam" class="action secondary" @tap="comment">💬 发弹幕</view>
			<view v-if="event.homeTeam" class="action cheer" @tap="cheerEventTeam(event.id, side)">
				为{{ side === 'home' ? '政法学院' : '音乐学院' }}助威
				<text class="pill lime">+1</text>
			</view>
			<view v-else class="action cheer" @tap="toggleJoinEvent(event.id)">
				{{ event.joined ? '已报名 · 取消报名' : '报名观赛' }}
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import SubNavBar from '@/components/SubNavBar.vue'
import { appStore, cheerEventTeam, toggleJoinEvent } from '@/store/appStore.js'
const id = ref('evt-soccer-cup')
const side = ref('home')
const comments = ref([])
const metrics = [
	['控球率', '54% / 46%'],
	['射门数', '9 / 7'],
]
onLoad((options) => {
	if (options.id) id.value = options.id
})
const event = computed(() => appStore.events.find((e) => e.id === id.value) || appStore.events[0])
const percent = computed(() => {
	const { homeTeam, awayTeam } = event.value
	return homeTeam ? (100 * homeTeam.cheers) / (homeTeam.cheers + awayTeam.cheers || 1) : 0
})
function share() {
	uni.setClipboardData({ data: event.value.fullTitle + ' · ' + event.value.venue })
}
function preview(src) {
	uni.previewImage({ current: src, urls: event.value.gallery })
}
function showStats() {
	uni.showModal({
		title: '技术统计 · 下半场 68′',
		content: '政法学院 / 音乐学院\n控球率　54% / 46%\n射门数　9 / 7',
		showCancel: false,
	})
}
function comment() {
	uni.showModal({
		title: '发弹幕',
		editable: true,
		placeholderText: '为场上的同学加油…',
		success: (r) => {
			if (r.confirm && r.content?.trim()) comments.value.push(r.content.trim())
		},
	})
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
.lime {
	background: #c6fa4b;
	color: #151619;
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
.photo,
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
.dock {
	position: fixed;
	z-index: 8;
	bottom: calc(24rpx + env(safe-area-inset-bottom));
	left: 32rpx;
	right: 32rpx;
	display: flex;
	gap: 18rpx;
}
.action {
	height: 90rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 14rpx;
	border-radius: 99rpx;
	font-size: 25rpx;
	font-weight: 800;
}
.secondary {
	background: white;
	border: 2rpx solid #eaecf0;
	padding: 0 40rpx;
}
.screen {
	background-color: #f4f5fb;
}
.hero {
	position: relative;
	height: calc(396rpx + var(--status-bar-height, 0rpx));
	background: #211c44;
	color: white;
}
.hero .shade {
	background: linear-gradient(180deg, #17133955, #17133944 36%, #131427ae 74%, #f4f5fb);
}
.hero-copy {
	position: absolute;
	bottom: 82rpx;
	left: 32rpx;
	right: 32rpx;
	font-size: 20rpx;
}
.headline {
	display: block;
	font-size: 40rpx;
	font-weight: 900;
	margin: 9rpx 0;
}
.scorecard {
	position: relative;
	margin-top: -62rpx;
	padding: 30rpx 36rpx;
	box-shadow: 0 12rpx 30rpx #25254e12;
}
.team,
.mid {
	display: flex;
	align-items: center;
	flex-direction: column;
	gap: 10rpx;
}
.match {
	justify-content: space-around;
}
.team {
	font-weight: 800;
}
.team image {
	width: 80rpx;
	height: 80rpx;
}
.half {
	background: #efe8ff;
	color: #6532ca;
}
.score {
	font-size: 68rpx;
	line-height: 1.14;
}
.sync {
	color: #06ad78;
	font-size: 19rpx;
	font-weight: 700;
}
.votes {
	border-top: 2rpx solid #eff0f5;
	margin-top: 24rpx;
	padding: 18rpx 0 10rpx;
	font-size: 20rpx;
	font-weight: 750;
	color: #fa345b;
}
.votes text:last-child {
	color: #0098de;
}
.votes .note {
	margin: 0;
	font-weight: 500;
}
.meter {
	height: 15rpx;
	border-radius: 99rpx;
	overflow: hidden;
	background: #30b9fc;
}
.meter view {
	background: #ff496a;
	height: 100%;
}
.metrics {
	margin: 18rpx 0;
}
.metrics > view {
	padding: 14rpx 21rpx;
	background: #f5f6fb;
	border-radius: 22rpx;
}
.link {
	color: #733aff;
	font-size: 21rpx;
}
.goal {
	margin-top: 14rpx;
	font-size: 22rpx;
}
.red {
	background: #fff0f4;
	color: #fa3159;
}
.blue {
	background: #ecf9ff;
	color: #039ada;
}
.gallery {
	margin-top: 18rpx;
}
.shot {
	position: relative;
	height: 160rpx;
	overflow: hidden;
	border-radius: 28rpx;
	border: 3rpx solid white;
}
.shot text {
	position: absolute;
	left: 18rpx;
	bottom: 18rpx;
	color: white;
	font-size: 20rpx;
	font-weight: 700;
}
.cheer {
	flex: 1;
	background: linear-gradient(25deg, #4824b6, #7742fa);
	color: white;
}
</style>
