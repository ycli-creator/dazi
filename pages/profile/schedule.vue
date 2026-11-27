<template>
	<view class="page-shell page-shell--event safe-top schedule-page">
		<view class="schedule-header">
			<text class="watermark kinetic-num" aria-hidden="true">PASS</text>
			<SubNavBar
				title="我的日程与票夹" :right-text="calendarOpen ? '列表视图' : '日历视图'"
				fallback-url="/pages/profile/index" @right-tap="calendarOpen = !calendarOpen"
			/>
		</view>

		<view class="schedule-content">
			<view v-if="!calendarOpen" class="segments" role="tablist" aria-label="日程分类">
				<view
					v-for="tab in tabs" :key="tab.id" class="segment" :class="{ selected: activeTab === tab.id }"
					role="tab" tabindex="0" :aria-selected="activeTab === tab.id"
					@tap="activeTab = tab.id" @keydown.enter.space.prevent="activeTab = tab.id"
				>
					<text>{{ tab.label }} ({{ tab.count }})</text>
				</view>
			</view>
			<view v-else class="week-card glass-card">
				<text class="week-title">本周日程</text>
				<view class="week-strip">
					<view
						v-for="day in calendarDays" :key="day" class="week-day" :class="{ selected: day === selectedDay }"
						role="button" tabindex="0" :aria-pressed="day === selectedDay"
						@tap="selectedDay = day" @keydown.enter.space.prevent="selectedDay = day"
					>
						<text>{{ day }}</text>
						<view class="day-dot" :class="{ occupied: daysWithPlans.has(day) }"></view>
					</view>
				</view>
			</view>

			<view v-if="showTicket" class="ticket">
				<view class="ticket-head">
					<image class="emblem" src="/static/emblems/EMB-01.png" mode="aspectFit" aria-label="阳光组校园足球杯盾徽" />
					<view class="ticket-heading">
						<text class="ticket-title">2026 阳光组校园足球杯</text>
						<text class="ticket-subtitle">政法学院 VS 音乐学院 · 观赛电子票</text>
					</view>
					<text class="time-tag">周五 19:30</text>
				</view>
				<view
					class="ticket-body" role="button" tabindex="0" aria-label="放大足球杯观赛电子票核销码"
					@tap="codeOpen = true" @keydown.enter.space.prevent="codeOpen = true"
				>
					<view class="ticket-details">
						<text class="venue">场地：南区标准草坪球场 · A区06排</text>
						<text class="ticket-code">核销码：{{ ticketCode }}</text>
						<text class="ticket-note">现场扫码助威即领 +100 阳光积分</text>
					</view>
					<view class="qr-paper" aria-hidden="true">
						<view class="qr-matrix">
							<view v-for="(line, index) in qrLines" :key="index" class="qr-line" :style="{ backgroundImage: line }"></view>
						</view>
					</view>
				</view>
			</view>

			<text class="list-heading">{{ listHeading }}</text>
			<view class="activity-list">
				<view
					v-for="activity in visibleActivities" :key="activity.id" class="activity glass-card"
					:role="activity.url ? 'button' : undefined" :tabindex="activity.url ? 0 : undefined"
					@tap="openActivity(activity)" @keydown.enter.space.prevent="openActivity(activity)"
				>
					<view class="activity-copy">
						<view class="activity-heading">
							<text class="activity-title">{{ activity.title }}</text>
							<text class="activity-tag" :class="{ green: activity.green }">{{ activity.tag }}</text>
						</view>
						<text class="activity-meta">{{ activity.meta }}</text>
					</view>
					<text v-if="activity.action" class="activity-action" :class="{ violet: activity.bracket }">{{ activity.action }}</text>
				</view>
				<view v-if="!visibleActivities.length" class="empty glass-card">
					<text>{{ calendarOpen ? '这一天没有搭子组局' : '暂无待参加的搭子组局' }}</text>
				</view>
			</view>
		</view>

		<view v-if="codeOpen" class="code-backdrop" @tap="codeOpen = false" @keydown.esc.prevent="codeOpen = false">
			<view class="code-dialog" role="dialog" aria-modal="true" aria-label="观赛电子票核销码" @tap.stop>
				<text class="dialog-title">观赛电子票核销码</text>
				<text class="dialog-subtitle">2026 阳光组校园足球杯 · 决赛</text>
				<view class="qr-paper qr-large" aria-hidden="true">
					<view class="qr-matrix">
						<view v-for="(line, index) in qrLines" :key="index" class="qr-line" :style="{ backgroundImage: line }"></view>
					</view>
				</view>
				<text class="dialog-code">{{ ticketCode }}</text>
				<text class="dialog-subtitle">入场时请向工作人员出示此码</text>
				<view class="close-code" role="button" tabindex="0" @tap="codeOpen = false" @keydown.enter.space.prevent="codeOpen = false">
					<text>收起核销码</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, ref } from 'vue'
import { onBackPress } from '@dcloudio/uni-app'
import SubNavBar from '@/components/SubNavBar.vue'
import { appStore } from '@/store/appStore.js'

const activeTab = ref('pending')
const calendarOpen = ref(false)
const selectedDay = ref('周五')
const codeOpen = ref(false)
const ticketCode = 'NENU-2026-0892'

// 此电子票使用固定码值。每行是一行 QR Version 1-M 模块，深浅连续区段由 CSS 绘制。
const qrModules = [
	'111111100011101111111', '100000101001101000001', '101110100111101011101',
	'101110100000001011101', '101110101010101011101', '100000100101001000001',
	'111111101010101111111', '000000000101100000000', '101010100000100010010',
	'010111000110110010010', '011110100000100011111', '110110000010010100011',
	'111111111100010010110', '000000001010100010110', '111111100000100010011',
	'100000100111010110011', '101110101110000011110', '101110100000101010010',
	'101110101110111011101', '100000100101010001010', '111111101010110100011'
]
const qrLines = qrModules.map(row => {
	let column = 0
	const stops = row.match(/0+|1+/g).map(run => {
		const color = run[0] === '1' ? '#1b1538' : '#fff'
		const start = column * 100 / row.length
		column += run.length
		return color + ' ' + start + '%, ' + color + ' ' + (column * 100 / row.length) + '%'
	})
	return 'linear-gradient(to right, ' + stops.join(', ') + ')'
})

const meetupDetails = {
	'mtp-frisbee': { title: '周六飞盘社交局', tag: '18h 后开始', time: '本周六 16:00', place: '净月大草坪东侧', day: '周六', action: '进小队群', url: '/pages/social/chat' },
	'mtp-night-run': { title: '操场荧光夜跑 5km', tag: '今晚集合', time: '今晚 20:30', place: '本部塑胶跑道 400m', day: '周五', action: '查看路线', url: '/pages/run/routes' }
}

function dayOf(time) {
	const match = String(time || '').match(/(?:周|星期)([一二三四五六日天])/)
	return match ? '周' + match[1].replace('天', '日') : '其他'
}

function meetupActivity(item) {
	const detail = meetupDetails[item.id] || {}
	const time = detail.time || item.shortTime
	return {
		id: item.id, title: detail.title || item.title, tag: detail.tag || '已加入', day: detail.day || dayOf(time),
		meta: [time, detail.place || item.location, item.joinedCount + '/' + item.maxCount + '人'].join(' · '),
		action: detail.action || '看组局', url: detail.url || '/pages/community/meetup-detail?id=' + encodeURIComponent(item.id)
	}
}

function eventActivity(item) {
	const badminton = item.id === 'evt-art-badminton'
	return {
		id: item.id, title: badminton ? '美院羽毛球公开赛' : item.title, tag: badminton ? '混双已过审' : '已报名',
		day: dayOf(item.time), meta: badminton ? '周日 14:00 · 综合体育馆 2F · B区 3 号场' : item.time,
		green: true, bracket: badminton, action: badminton ? '看签表' : '看赛事',
		url: '/pages/events/detail?id=' + encodeURIComponent(item.id)
	}
}

const hasTicket = computed(() => appStore.events.some(item => item.id === 'evt-soccer-cup' && item.joined))
const pending = computed(() => [
	...appStore.meetups.filter(item => item.joined).map(meetupActivity),
	...appStore.events.filter(item => item.joined && item.id !== 'evt-soccer-cup').map(eventActivity)
])

// 仓库保存新发起的组局，原型中的既有日程与往期记录保留在票夹内。
const hosted = computed(() => [
	...appStore.meetups.filter(item => item.hostName === appStore.user.name).map(item => ({
		...meetupActivity(item), tag: '我发起的'
	})),
	{ id: 'host-lake-run', title: '净月湖畔晨跑 5km', tag: '我发起的', day: '周日', meta: '周日 06:00 · 净月湖畔东入口', action: '查看路线', url: '/pages/run/routes' }
])
const completed = [
	['05.10', '春季飞盘交流局', '净月大草坪东侧'], ['05.08', '本部操场荧光夜跑', '本部田径场'],
	['05.06', '学院羽毛球双打', '综合体育馆 2F'], ['05.03', '净月湖畔晨跑', '净月湖畔东入口'],
	['04.30', '夕阳校园 3v3 约球', '北区室外篮球场'], ['04.27', '周末飞盘练习局', '图书馆东侧草坪'],
	['04.24', '校园接力体验赛', '中心田径场'], ['04.20', '周一轻松跑 3km', '南区林荫道'],
	['04.17', '周五羽毛球约练', '综合体育馆'], ['04.12', '环湖搭子慢跑', '净月湖畔'],
	['04.08', '新手飞盘交流局', '净月大草坪'], ['04.03', '春日校园健步走', '南区林荫道']
].map(([date, title, place]) => ({ id: date, title, tag: '已完成', green: true, meta: date + ' · ' + place }))

const tabs = computed(() => [
	{ id: 'pending', label: '待参加', count: pending.value.length },
	{ id: 'hosted', label: '我发起的', count: hosted.value.length },
	{ id: 'completed', label: '已完成', count: completed.length }
])
const calendarActivities = computed(() => {
	const byId = new Map()
	for (const activity of [...pending.value, ...hosted.value]) byId.set(activity.id, activity)
	return [...byId.values()]
})
const daysWithPlans = computed(() => {
	const days = new Set(calendarActivities.value.map(item => item.day))
	if (hasTicket.value) days.add('周五')
	return days
})
const calendarDays = computed(() => {
	const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
	return daysWithPlans.value.has('其他') ? [...days, '其他'] : days
})
const showTicket = computed(() => hasTicket.value && (calendarOpen.value ? selectedDay.value === '周五' : activeTab.value === 'pending'))
const listHeading = computed(() => calendarOpen.value ? selectedDay.value + '的组局' : {
	pending: '即将开始的搭子组局', hosted: '我发起的搭子组局', completed: '已完成的赛事与组局'
}[activeTab.value])
const visibleActivities = computed(() => {
	if (calendarOpen.value) return calendarActivities.value.filter(item => item.day === selectedDay.value)
	if (activeTab.value === 'hosted') return hosted.value
	return activeTab.value === 'completed' ? completed : pending.value
})

function openActivity(activity) {
	if (activity.url) uni.navigateTo({ url: activity.url })
}

onBackPress(() => {
	if (!codeOpen.value) return false
	codeOpen.value = false
	return true
})
</script>

<style scoped>
.schedule-page {
	padding-top: calc(max(88rpx, var(--status-bar-height, 0rpx), env(safe-area-inset-top, 0rpx)) + 10rpx);
	padding-bottom: calc(48rpx + env(safe-area-inset-bottom, 0rpx));
	background-size: 100% 436rpx;
	background-repeat: no-repeat;
}
.schedule-header { position: relative; }
.schedule-header :deep(.sub-nav) { padding: 0 32rpx; }
.schedule-header :deep(.back-btn) { width: 68rpx; height: 68rpx; box-shadow: none; }
.schedule-header .watermark {
	top: 52rpx;
	right: 104rpx;
	font-family: "Barlow Condensed", Impact, "Arial Narrow", sans-serif;
	font-size: 111rpx;
	line-height: 1;
	color: var(--event-violet);
}
.schedule-content { position: relative; padding: 12rpx 32rpx 0; }
.segments { display: flex; align-items: stretch; padding: 6rpx; border-radius: 80rpx; background: rgba(255, 255, 255, 0.90); }
.segment, .week-day {
	flex: 1;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 60rpx;
	color: var(--ink-secondary);
	font-size: 22rpx;
	font-weight: 600;
	line-height: 62rpx;
}
.segment.selected, .week-day.selected { background: var(--event-dark); color: var(--event-neon); font-weight: 800; }
.ticket {
	margin-top: 26rpx;
	padding: 30rpx 34rpx 34rpx;
	border-radius: 50rpx;
	background: #1b1538;
	color: #fff;
}
.ticket-head, .ticket-body, .activity, .activity-heading { display: flex; align-items: center; }
.ticket-head { min-height: 106rpx; padding-bottom: 24rpx; border-bottom: 2rpx dashed rgba(220, 212, 252, 0.24); }
.emblem { flex-shrink: 0; width: 72rpx; height: 72rpx; margin-right: 20rpx; }
.ticket-heading, .ticket-details, .activity-copy { flex: 1; min-width: 0; }
.ticket-title, .ticket-subtitle, .venue, .ticket-code, .ticket-note, .activity-meta { display: block; }
.ticket-title { font-size: 28rpx; font-weight: 800; line-height: 38rpx; }
.ticket-subtitle { color: #d2cee2; font-size: 21rpx; line-height: 30rpx; }
.time-tag { flex-shrink: 0; margin-left: 10rpx; padding: 0 19rpx; border-radius: 40rpx; background: var(--event-neon); color: #141619; font-size: 20rpx; font-weight: 800; line-height: 40rpx; }
.ticket-body { justify-content: space-between; gap: 14rpx; margin-top: 26rpx; }
.venue { color: #e0ddea; font-size: 22rpx; line-height: 32rpx; }
.ticket-code { margin: 4rpx 0; color: #c6fa4b; font-size: 25rpx; font-weight: 800; line-height: 36rpx; letter-spacing: 0.5rpx; }
.ticket-note { color: #b3acc7; font-size: 20rpx; line-height: 29rpx; }
.qr-paper { flex-shrink: 0; display: flex; align-items: center; justify-content: center; width: 138rpx; height: 138rpx; border-radius: 23rpx; background: #fff; }
.qr-matrix { width: 72.414%; height: 72.414%; display: flex; flex-direction: column; }
.qr-line { flex: 1; width: 100%; }
.list-heading, .week-title { display: block; font-size: 27rpx; font-weight: 800; line-height: 40rpx; }
.list-heading { margin: 22rpx 0 24rpx; }
.activity-list { display: flex; flex-direction: column; gap: 26rpx; }
.activity, .week-card, .empty { border-radius: 40rpx; box-shadow: none; }
.activity { min-height: 126rpx; padding: 20rpx 30rpx; gap: 12rpx; }
.activity-heading { gap: 14rpx; flex-wrap: wrap; }
.activity-title { font-size: 27rpx; font-weight: 750; line-height: 36rpx; }
.activity-tag { padding: 0 12rpx; border-radius: 24rpx; color: #6633da; background: #efe9ff; font-size: 18rpx; font-weight: 700; line-height: 30rpx; }
.activity-tag.green { background: #d2f9e6; color: #00664a; }
.activity-meta { margin-top: 4rpx; color: var(--ink-muted); font-size: 21rpx; line-height: 30rpx; }
.activity-action { flex-shrink: 0; padding: 0 22rpx; border-radius: 40rpx; color: #fff; background: #141619; font-size: 20rpx; font-weight: 750; line-height: 50rpx; }
.activity-action.violet { background: var(--event-dark); color: var(--event-neon); }
.week-card, .empty { padding: 26rpx 28rpx; }
.week-strip { display: flex; gap: 4rpx; margin-top: 18rpx; }
.week-day { flex-direction: column; padding: 10rpx 0; line-height: 34rpx; }
.day-dot { width: 7rpx; height: 7rpx; border-radius: 50%; }
.day-dot.occupied { background: currentColor; }
.empty, .dialog-subtitle { color: var(--ink-muted); font-size: 23rpx; }
.code-backdrop { position: fixed; inset: 0; z-index: 50; display: flex; align-items: center; justify-content: center; background: rgba(17, 14, 34, 0.62); }
.code-dialog { display: flex; flex-direction: column; align-items: center; width: 580rpx; padding: 40rpx; border-radius: 44rpx; background: #fff; color: var(--event-dark); }
.dialog-title { font-size: 34rpx; font-weight: 800; }
.dialog-subtitle { margin-top: 10rpx; }
.qr-large { width: 420rpx; height: 420rpx; margin-top: 16rpx; }
.dialog-code { font-size: 34rpx; font-weight: 800; letter-spacing: 2rpx; }
.close-code { align-self: stretch; margin-top: 30rpx; border-radius: 60rpx; background: var(--event-dark); color: var(--event-neon); font-size: 26rpx; font-weight: 750; text-align: center; line-height: 76rpx; }
</style>
