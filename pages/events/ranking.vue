<template>
	<view class="screen page-shell page-shell--event safe-top">
		<text class="watermark">TOP 10</text>
		<SubNavBar
			title="校园榜单"
			right-text="规则"
			right-color="#6C3CE9"
			fallback-url="/pages/events/square"
			@right-tap="rules"
		/>
		<view class="content">
			<view class="tabs row">
				<view
					v-for="(label, i) in tabs"
					:key="label"
					class="flex"
					:class="{ selected: tab === i }"
					@tap="tab = i"
				>
					{{ label }}
				</view>
			</view>
			<view class="periods center">
				<text
					v-for="p in periods"
					:key="p"
					class="period"
					:class="{ selected: p === period }"
					@tap="period = p"
				>
					{{ p }}
				</text>
			</view>
			<view v-if="period === periods[0]">
				<view class="podium">
					<view v-for="item in podium" :key="item.name" class="place" :class="'place-' + item.rank">
						<text v-if="item.rank === 1" class="crown">👑</text>
						<image class="portrait" :src="item.avatar || item.emblem" mode="aspectFit" />
						<text class="strong">{{ item.name }}</text>
						<text class="note">{{ tab ? item.members + '位成员' : item.college }}</text>
						<view class="step center">
							<text class="pill">No.{{ item.rank }}</text>
							<text class="kinetic-num">{{ item.km }}{{ tab ? '分' : 'k' }}</text>
						</view>
					</view>
				</view>
				<view class="card list">
					<view v-for="item in rows.slice(3)" :key="item.name" class="row entry">
						<text class="kinetic-num index">{{ item.rank }}</text>
						<image class="avatar" :src="item.avatar || item.emblem" mode="aspectFit" />
						<view class="flex">
							<text class="strong">{{ item.name }}</text>
							<text class="note">
								{{ tab ? item.members + '位成员' : item.college + ' · 连续打卡 ' + item.streak + ' 天' }}
							</text>
						</view>
						<view class="numbers">
							<text class="kinetic-num">{{ item.km }} {{ tab ? '分' : 'km' }}</text>
							<text v-if="!tab" class="heart" :class="{ liked: item.liked }" @tap="like(item)">
								{{ item.liked ? '♥' : '♡' }} {{ item.likes }}
							</text>
						</view>
					</view>
				</view>
			</view>
			<view v-else class="card center empty">{{ period }}榜单尚未公布</view>
		</view>
		<view class="dock mine row" @tap="run">
			<text class="kinetic-num">23</text>
			<image class="avatar" :src="appStore.user.avatar" />
			<view class="flex">
				<text class="strong">{{ appStore.user.name }}（我）</text>
				<text class="note">本周 24.5 km · 距前20差 1.8km</text>
			</view>
			<text class="pill lime">去刷榜 ›</text>
		</view>
	</view>
</template>

<script setup>
import { computed, ref } from 'vue'
import SubNavBar from '@/components/SubNavBar.vue'
import { appStore, persistStore } from '@/store/appStore.js'
const tabs = ['个人跑量榜', '学院总分榜']
const periods = ['本周热榜', '本月', '本学期']
const tab = ref(0)
const period = ref(periods[0])
const rows = computed(() => (tab.value ? appStore.collegeRankings : appStore.rankings))
const podium = computed(() => [rows.value[1], rows.value[0], rows.value[2]].filter(Boolean))
function like(item) {
	item.liked = !item.liked
	item.likes += item.liked ? 1 : -1
	persistStore()
}
function rules() {
	uni.showModal({
		title: '校园榜单规则',
		content: '个人榜按周期累计跑量排序，学院榜汇总同院成员的运动成绩。',
		showCancel: false,
	})
}
function run() {
	uni.navigateTo({ url: '/pages/run/hud' })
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
.screen {
	background-color: #f4f5fb;
}
.watermark {
	color: #794fd7;
}
.tabs {
	background: #ffffffd9;
	border-radius: 60rpx;
	padding: 9rpx;
	margin: 12rpx 0 24rpx;
	text-align: center;
	font-size: 23rpx;
	font-weight: 750;
	color: #596680;
}
.tabs view {
	padding: 11rpx 0;
	border-radius: 50rpx;
}
.selected {
	background: #1b1538;
	color: white;
}
.periods {
	gap: 14rpx;
}
.period {
	font-size: 20rpx;
	font-weight: 700;
	border-radius: 50rpx;
	padding: 9rpx 21rpx;
	background: white;
}
.period.selected {
	background: #1b1538;
	color: #c6fa4b;
}
.podium {
	display: flex;
	gap: 16rpx;
	align-items: flex-end;
	margin: 24rpx 0;
}
.place {
	flex: 1;
	min-width: 0;
	text-align: center;
	display: flex;
	flex-direction: column;
	align-items: center;
	font-size: 23rpx;
}
.portrait {
	width: 90rpx;
	height: 90rpx;
	background: white;
	border-radius: 50%;
	border: 4rpx solid #93c5fd;
	margin: 8rpx 0;
}
.place-1 .portrait {
	width: 108rpx;
	height: 108rpx;
	border-color: #ffca27;
}
.place-3 .portrait {
	border-color: #ffb275;
}
.step {
	flex-direction: column;
	width: 100%;
	border: 3rpx solid white;
	border-radius: 34rpx;
	height: 148rpx;
	background: linear-gradient(50deg, #f6f7fb, #dceaff);
	gap: 8rpx;
	margin-top: 10rpx;
}
.step .pill {
	background: #d5e5ff;
	color: #205de3;
}
.step .kinetic-num {
	font-size: 38rpx;
}
.place-1 .step {
	height: 194rpx;
	background: linear-gradient(40deg, #e1f1d1, #fff4cb);
}
.place-1 .pill {
	color: #c6fa4b;
	background: #1b1538;
}
.place-3 .step {
	height: 124rpx;
	background: linear-gradient(45deg, #f5f6fa, #ffecd6);
}
.place-3 .pill {
	background: #ffedd5;
	color: #c64b14;
}
.list {
	padding: 8rpx 26rpx;
}
.entry {
	min-height: 110rpx;
	border-bottom: 2rpx solid #f2f3f7;
}
.entry:last-child {
	border: 0;
}
.index {
	font-size: 30rpx;
	color: #92a3ba;
}
.entry:first-child .index {
	color: #6c3ce9;
}
.numbers {
	text-align: right;
}
.numbers .kinetic-num {
	font-size: 28rpx;
}
.heart {
	display: block;
	font-size: 20rpx;
	color: #8799b4;
	padding: 4rpx;
}
.liked {
	color: #ff365f;
}
.empty {
	color: #67738a;
	height: 240rpx;
}
.mine {
	background: linear-gradient(120deg, #292051, #1b1538);
	color: white;
	border-radius: 40rpx;
	align-items: center;
	padding: 24rpx 28rpx;
	box-shadow: 0 16rpx 30rpx #251d4726;
}
.mine > .kinetic-num {
	color: #c6fa4b;
	font-size: 40rpx;
}
.mine .note {
	color: #c6c8dc;
}
.mine .avatar {
	width: 62rpx;
	height: 62rpx;
}
</style>
