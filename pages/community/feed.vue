<template>
	<view class="page-shell page-shell--social safe-top screen">
		<text class="watermark">PLAY!</text>
		<view class="content">
			<view class="between">
				<image class="art" src="/static/typography/TYP-04.png" mode="aspectFit" />
				<view class="row">
					<view class="bell center" @tap="go('/pages/social/inbox')">🔔</view>
					<text class="pill black launch" @tap="go('/pages/community/create-meetup')">✎ 发组局</text>
				</view>
			</view>
			<view class="between online">
				<text class="strong">在线运动搭子 · 128人在线</text>
				<text class="small" @tap="filter = '全部'">全部 ›</text>
			</view>
			<scroll-view scroll-x>
				<view class="people between">
					<view
						v-for="p in people"
						:key="p.name"
						class="person"
						:style="{ '--accent': p.accent, '--tint': p.tint }"
					>
						<image class="portrait" :src="p.avatar" mode="aspectFill" />
						<text class="strong">{{ p.name }}</text>
						<text class="status">{{ p.status }}</text>
					</view>
				</view>
			</scroll-view>
			<view class="bentos">
				<view
					v-for="(b, i) in bentos"
					:key="b.label"
					class="bento between"
					:class="{ big: i < 2, active: filter === b.filter }"
					:style="{ background: b.bg }"
					@tap="choose(b.filter)"
				>
					<view>
						<text class="strong">{{ b.label }}</text>
						<text class="note">{{ b.sub }}</text>
					</view>
					<image :src="b.icon" mode="aspectFit" />
				</view>
			</view>
			<view class="posters">
				<view v-for="m in posters" :key="m.id" class="poster" @tap="open(m)">
					<view class="scene">
						<image class="photo" :src="m.poster" mode="aspectFill" />
						<view class="shade"></view>
						<text class="pill badge" :class="m.sport === '飞盘' ? 'lime' : 'black'">
							{{ m.sport === '飞盘' ? '报名中' : '🔥 热门' }}
						</text>
						<view class="caption">
							<image :src="m.titleArt" mode="aspectFit" />
							<text>{{ m.desc.split('！')[0] }}</text>
						</view>
						<text class="when">
							📍 {{ m.sport === '飞盘' ? '本部大草坪' : '田径场南门' }} · {{ m.shortTime }}
						</text>
					</view>
					<view class="between wants">
						<text>{{ m.wantsCount }}人想去</text>
						<text class="heart" @tap.stop="like(m)">{{ m.liked ? '♥' : '♡' }}</text>
					</view>
				</view>
			</view>
			<view v-for="m in extra" :key="m.id" class="listing row" @tap="open(m)">
				<image :src="m.poster" mode="aspectFill" />
				<view class="flex">
					<text class="strong">{{ m.title }}</text>
					<text class="note">{{ m.shortTime }} · {{ m.location }}</text>
				</view>
				<text>{{ m.joinedCount }}/{{ m.maxCount }} ›</text>
			</view>
			<view class="invite between" @tap="go('/pages/social/chat')">
				<view>
					<text class="strong">小饼干约 19:30 田径场慢跑 5km</text>
					<text class="note">距你 320m · 配速 6′00″ 轻松聊</text>
				</view>
				<text class="pill">一起</text>
			</view>
		</view>
		<FloatingTabBar current="community" />
	</view>
</template>

<script setup>
import { ref, computed } from 'vue'
import FloatingTabBar from '@/components/FloatingTabBar.vue'
import { appStore, persistStore } from '@/store/appStore.js'
const people = [
	['柠檬汽水', '晨跑中', '#10b981', '#d9f9e8'],
	['智慧树', '差1人', '#7c3aed', '#eee7fc'],
	['小学生', '约球中', '#fa3561', '#ffe3ea'],
	['阿飞', '飞盘局', '#e78a12', '#fff1cf'],
	['星星眼', '夜跑', '#009ada', '#dff5ff'],
].map(([name, status, accent, tint], i) => ({
	name,
	status,
	accent,
	tint,
	avatar: '/static/avatars/AVT-0' + (i + 1) + '.png',
}))
const bentos = [
	['极速找搭', '3秒匹配同配速', '附近', '#eaf5fc'],
	['周末主题局', '飞盘 / 露营 / 骑行', '周末', '#f0ebfc'],
	['部落大厅', '同院同好', '全部', '#e8faef'],
	['打卡挑战', '限定称号', '跑步', '#fbf5df'],
	['约球广场', '组班开拼场', '篮球', '#fceff3'],
].map(([label, sub, filter, bg], i) => ({
	label,
	sub,
	filter,
	bg,
	icon: '/static/icons_glass/ICO-' + String(i + 6).padStart(2, '0') + '.png',
}))
const filter = ref('')
const featured = ['mtp-frisbee', 'mtp-night-run']
const visible = computed(() =>
	appStore.meetups.filter((m) => {
		if (filter.value === '附近') return parseInt(m.distanceText.match(/\d+/)?.[0] || '0') <= 500
		if (filter.value === '周末') return /周六|周日|周末/.test(m.time)
		return !filter.value || filter.value === '全部' || m.sport === filter.value
	})
)
const posters = computed(() => featured.map((id) => visible.value.find((m) => m.id === id)).filter(Boolean))
const extra = computed(() =>
	visible.value.filter((m) => !featured.includes(m.id) && (filter.value || m.id !== 'mtp-basketball'))
)
function choose(value) {
	filter.value = filter.value === value ? '' : value
}
function go(url) {
	uni.navigateTo({ url })
}
function open(m) {
	go('/pages/community/meetup-detail?id=' + m.id)
}
function like(m) {
	m.liked = !m.liked
	m.wantsCount += m.liked ? 1 : -1
	persistStore()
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
.black {
	background: #141619;
	color: white;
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
.screen {
	background-color: #f3faf7;
}
.watermark {
	color: #188955;
}
.art {
	width: 226rpx;
	height: 78rpx;
}
.launch {
	padding: 11rpx 24rpx;
}
.bell {
	width: 52rpx;
	height: 52rpx;
	background: #ffffffbc;
	border-radius: 50%;
	font-size: 24rpx;
}
.online {
	margin: 24rpx 0 14rpx;
}
.people {
	min-width: 100%;
	gap: 16rpx;
}
.person {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 5rpx;
	font-size: 20rpx;
}
.portrait {
	width: 90rpx;
	height: 90rpx;
	border-radius: 50%;
	border: 4rpx solid var(--accent);
	background: white;
}
.status {
	color: var(--accent);
	background: var(--tint);
	border-radius: 40rpx;
	font-size: 17rpx;
	font-weight: bold;
	padding: 3rpx 12rpx;
}
.bentos {
	display: flex;
	flex-wrap: wrap;
	gap: 16rpx;
	margin: 22rpx 0;
}
.bento {
	position: relative;
	flex: 1 1 28%;
	min-width: 0;
	height: 90rpx;
	border: 3rpx solid white;
	border-radius: 28rpx;
	padding: 12rpx 15rpx;
	overflow: hidden;
}
.bento.big {
	flex-basis: 46%;
	height: 135rpx;
	padding: 20rpx;
}
.bento image {
	width: 46rpx;
	height: 50rpx;
	flex-shrink: 0;
}
.bento.big image {
	width: 78rpx;
	height: 78rpx;
}
.bento .strong {
	font-size: 22rpx;
}
.bento.big .strong {
	font-size: 26rpx;
}
.bento .note {
	font-size: 17rpx;
}
.bento.active {
	border-color: #13b981;
}
.posters {
	display: flex;
	gap: 18rpx;
}
.poster {
	width: calc(50% - 9rpx);
	background: white;
	overflow: hidden;
	border-radius: 32rpx;
	border: 2rpx solid #e7f0eb;
}
.scene {
	height: 325rpx;
	position: relative;
	background: #163e47;
}
.badge {
	position: absolute;
	left: 18rpx;
	top: 18rpx;
}
.caption {
	position: absolute;
	top: 40%;
	left: 10rpx;
	right: 10rpx;
	text-align: center;
	color: #edffad;
	font-size: 18rpx;
	font-weight: 700;
}
.caption image {
	display: block;
	width: 100%;
	height: 62rpx;
	filter: drop-shadow(0 3rpx 5rpx #192d2c);
}
.when {
	position: absolute;
	bottom: 18rpx;
	left: 16rpx;
	color: white;
	font-size: 17rpx;
}
.wants {
	padding: 10rpx 20rpx;
	font-size: 21rpx;
	color: #475467;
}
.heart {
	font-size: 28rpx;
	color: #ff365e;
}
.invite,
.listing {
	background: white;
	padding: 16rpx 22rpx;
	border-radius: 30rpx;
	margin-top: 20rpx;
	font-size: 22rpx;
}
.invite {
	position: sticky;
	bottom: 180rpx;
	border: 2rpx solid #a7efd5;
}
.invite .pill {
	background: #10b981;
	color: white;
	padding: 8rpx 22rpx;
}
.listing image {
	width: 90rpx;
	height: 80rpx;
	border-radius: 18rpx;
}
</style>
