<template>
	<view class="page-shell page-shell--event safe-top screen">
		<text class="watermark">LEAGUE</text>
		<view class="content">
			<view class="row">
				<view class="search row flex">
					<text class="lens"></text>
					<input v-model="query" class="flex" placeholder="搜学院足球杯 / 羽毛球赛 / 两校联赛" />
				</view>
				<view class="bell center" @tap="go('/pages/social/inbox')">🔔</view>
			</view>
			<image class="art" src="/static/typography/TYP-03.png" mode="aspectFit" />
			<text class="small">燃出热爱，为你的学院呐喊助威</text>
			<view class="club" @tap="go('/pages/events/ranking')">
				<view class="between club-head">
					<view class="row">
						<image class="crest" src="/static/emblems/EMB-07.png" mode="aspectFit" />
						<text class="title">东师田径俱乐部</text>
						<text class="pill lime">Lv.6</text>
					</view>
					<text>328位同校成员 ›</text>
				</view>
				<view class="between stats">
					<view v-for="stat in stats" :key="stat[0]">
						<text class="kinetic-num">{{ stat[0] }}</text>
						<text>{{ stat[1] }}</text>
					</view>
				</view>
			</view>
			<view class="between heading">
				<view class="row">
					<text class="title">校园热赛日历</text>
					<text class="pill live">LIVE</text>
				</view>
				<text class="small" @tap="allEvents">全部赛事 ›</text>
			</view>
			<view v-for="group in groups" :key="group.date" class="calendar">
				<view class="date">
					<text>{{ group.date }}</text>
					<text class="note">{{ group.day }}</text>
					<view class="dot"></view>
				</view>
				<view class="tiles">
					<view
						v-for="event in group.items"
						:key="event.id"
						class="tile"
						:class="{ main: event.homeTeam }"
						@tap="open(event)"
					>
						<image class="photo" :src="event.cover" mode="aspectFill" />
						<view class="shade"></view>
						<view class="tile-head between">
							<image class="crest" :src="event.emblem" mode="aspectFit" />
							<text class="pill lime">
								{{ event.homeTeam ? '报名中' : event.id === 'evt-inter-league' ? '热报中' : '即将开赛' }}
							</text>
						</view>
						<view class="copy">
							<text class="name">{{ event.title }}</text>
							<text>{{ event.subtitle }}</text>
						</view>
						<view v-if="event.homeTeam" class="foot between">
							<text>{{ event.participants }}位校友已助威</text>
							<text class="pill enter">进实况直播 ›</text>
						</view>
					</view>
				</view>
			</view>
			<view v-if="!groups.length" class="card center">暂无匹配赛事</view>
		</view>
		<FloatingTabBar current="events" />
	</view>
</template>

<script setup>
import { ref, computed } from 'vue'
import FloatingTabBar from '@/components/FloatingTabBar.vue'
import { appStore } from '@/store/appStore.js'
const query = ref('')
const stats = [
	['532.6', '本月里程(km)'],
	['18', '进行中赛事'],
	['No.23', '我的学院排名'],
]
const groups = computed(() => {
	const matches = appStore.events.filter((e) =>
		(e.title + e.league + e.subtitle).toLowerCase().includes(query.value.trim().toLowerCase())
	)
	return [
		{ date: '05.18', day: '周六', items: matches.filter((e) => e.homeTeam) },
		{ date: '05.25', day: '周日', items: matches.filter((e) => !e.homeTeam) },
	].filter((group) => group.items.length)
})
function go(url) {
	uni.navigateTo({ url })
}
function open(event) {
	go('/pages/events/detail?id=' + event.id)
}
function allEvents() {
	query.value = ''
	uni.showActionSheet({
		itemList: appStore.events.map((e) => e.title),
		success: (r) => open(appStore.events[r.tapIndex]),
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
.screen {
	background-color: #f4f5fb;
	color: #1b1538;
}
.watermark {
	color: #7041db;
	right: -28rpx;
}
.search,
.bell {
	background: rgba(255, 255, 255, 0.89);
	border-radius: 40rpx;
	height: 66rpx;
}
.search {
	padding: 0 28rpx;
}
.search input {
	font-size: 22rpx;
}
.bell {
	width: 66rpx;
	font-size: 32rpx;
}
.lens {
	width: 24rpx;
	height: 24rpx;
	border: 3rpx solid #667690;
	border-radius: 50%;
	position: relative;
}
.lens:after {
	content: '';
	position: absolute;
	width: 14rpx;
	height: 3rpx;
	background: #667690;
	transform: rotate(45deg);
	right: -10rpx;
	bottom: -4rpx;
}
.art {
	display: block;
	width: 236rpx;
	height: 76rpx;
	margin: 23rpx 0 0;
}
.club {
	margin: 24rpx 0;
	padding: 26rpx 32rpx;
	border-radius: 43rpx;
	color: white;
	background: linear-gradient(30deg, #302889, #6c3ce9);
	box-shadow: 0 15rpx 30rpx #35256b30;
}
.club-head {
	font-size: 18rpx;
	padding-bottom: 20rpx;
	border-bottom: 2rpx solid #ffffff35;
}
.club-head .row {
	gap: 7rpx;
}
.crest {
	width: 49rpx;
	height: 49rpx;
}
.club .crest {
	width: 40rpx;
	height: 40rpx;
}
.stats {
	padding-top: 20rpx;
	font-size: 19rpx;
}
.stats text {
	display: block;
}
.stats .kinetic-num {
	font-size: 45rpx;
}
.stats > view:last-child .kinetic-num {
	color: #c6fa4b;
}
.heading {
	margin: 20rpx 0;
}
.live {
	background: #6c3ce9;
	color: white;
}
.calendar {
	display: flex;
	gap: 18rpx;
	margin-bottom: 24rpx;
}
.date {
	width: 78rpx;
	text-align: center;
	font-weight: 700;
	position: relative;
}
.dot {
	width: 14rpx;
	height: 14rpx;
	background: #6c3ce9;
	border-radius: 50%;
	margin: 9rpx auto;
}
.calendar:has(.main) .date:after {
	content: '';
	position: absolute;
	top: 82rpx;
	bottom: 32rpx;
	width: 3rpx;
	background: #d3daea;
	left: 50%;
}
.tiles {
	flex: 1;
	display: flex;
	gap: 16rpx;
}
.tile {
	position: relative;
	flex: 1;
	min-width: 0;
	height: 223rpx;
	overflow: hidden;
	border-radius: 34rpx;
	color: white;
	background: #24203a;
}
.main {
	height: 250rpx;
}
.tile-head,
.copy,
.foot {
	position: absolute;
	left: 22rpx;
	right: 22rpx;
}
.tile-head {
	top: 17rpx;
}
.copy {
	bottom: 21rpx;
	font-size: 19rpx;
}
.name {
	display: block;
	font-weight: 850;
	font-size: 25rpx;
	line-height: 1.18;
	margin-bottom: 6rpx;
}
.main .copy {
	top: 27rpx;
	bottom: auto;
	left: 24rpx;
	right: 130rpx;
}
.main .name {
	font-size: 30rpx;
}
.main .tile-head {
	justify-content: flex-end;
}
.main .crest {
	position: absolute;
	right: 0;
	top: 48rpx;
}
.foot {
	bottom: 24rpx;
	font-size: 20rpx;
	font-weight: 700;
}
.enter {
	background: white;
	color: #1b1538;
}
</style>
