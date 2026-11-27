<template>
	<view class="page-shell--full page-shell--social verify-page">
		<view class="verify-layout safe-top">
			<text class="watermark id-word" aria-hidden="true">ID</text>
			<SubNavBar title="校园身份认证" right-text="步骤 2/2" right-color="#475467" fallback-url="/pages/auth/login" />

			<view class="verify-content">
				<view class="identity-channel">
					<image class="school-emblem" src="/static/emblems/EMB-07.png" mode="aspectFit" aria-label="学院徽章" />
					<view class="channel-copy">
						<text class="channel-title">东北师范大学 · 实名校园通道</text>
						<text class="channel-detail">认证后即解锁同校组局、阳光跑同步与学院积分</text>
					</view>
				</view>

				<view class="glass-card form-card">
					<text class="campus-label">选择所在校区</text>
					<view class="campuses" role="radiogroup" aria-label="所在校区">
						<view v-for="item in campuses" :key="item" class="campus-choice" :class="{ chosen: campus === item }"
							role="radio" :aria-checked="campus === item" tabindex="0" @tap="campus = item" @keydown.enter.prevent="campus = item">
							<text>{{ item }}{{ campus === item ? ' ✓' : '' }}</text>
						</view>
					</view>
					<view class="form-row college-row" role="button" tabindex="0" @tap="chooseCollege" @keydown.enter.prevent="chooseCollege">
						<text>学院：{{ college }}</text>
						<text class="field-status">切换 ›</text>
					</view>
					<view class="form-row">
						<text>学号：</text>
						<input v-model="studentId" class="student-input" type="text" inputmode="numeric" placeholder="请输入学号"
							aria-label="学号" confirm-type="done" />
						<text class="field-status" :class="{ pending: !validId }">{{ validId ? '已校验 ✓' : '待校验' }}</text>
					</view>
				</view>

				<view class="glass-card sports-card">
					<view class="sports-heading">
						<text class="sports-title">常玩运动偏好</text>
						<text class="selection-count">已选 {{ sports.length }} 项 · 用于推荐搭子</text>
					</view>
					<view class="sports-grid">
						<view v-for="sport in sportOptions" :key="sport.name" class="sport-chip"
							:class="[sport.color, { picked: sports.includes(sport.name) }]" role="checkbox" tabindex="0"
							:aria-checked="sports.includes(sport.name)" @tap="toggleSport(sport.name)"
							@keydown.enter.prevent="toggleSport(sport.name)" @keydown.space.prevent="toggleSport(sport.name)">
							<text class="sport-icon" aria-hidden="true">{{ sport.icon }}</text>
							<text>{{ sport.name }}</text>
						</view>
					</view>
				</view>
			</view>

			<view class="action-dock">
				<view class="cta-black finish" role="button" tabindex="0" @tap="finish" @keydown.enter.prevent="finish">完成认证 · 进入运动校园 ✦</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, ref } from 'vue'
import SubNavBar from '@/components/SubNavBar.vue'
import { appStore, completeVerify } from '@/store/appStore.js'

const campuses = ['净月校区', '自由校区（本部）']
const sportOptions = [
	{ name: '校园跑', icon: '🏃︎', color: 'lime' },
	{ name: '极限飞盘', icon: 'ϟ', color: 'mint' },
	{ name: '羽毛球', icon: '🏆︎', color: 'violet' },
	{ name: '校园篮球', icon: '🔥︎', color: 'peach' },
	{ name: '环湖骑行', icon: '★', color: 'amber' },
	{ name: '学院足球', icon: '👥︎', color: 'blue' }
]
const campus = ref(appStore.auth.campus || campuses[0])
const college = ref(appStore.auth.college || '体育学院 · 2024级')
const studentId = ref(String(appStore.auth.studentId || ''))
const validId = computed(() => /^\d+$/.test(studentId.value.trim()))
const sports = ref([...(appStore.auth.sports || [])])
let submitting = false

function chooseCollege() {
	const year = college.value.split(' · ')[1] || '2024级'
	const options = appStore.collegeRankings.map((item) => item.name + ' · ' + year)
	uni.showActionSheet({
		title: '选择学院',
		itemList: options,
		success: ({ tapIndex }) => { college.value = options[tapIndex] }
	})
}

function toggleSport(name) {
	if (sports.value.includes(name)) sports.value = sports.value.filter((sport) => sport !== name)
	else sports.value.push(name)
}

function finish() {
	if (submitting) return
	if (!validId.value) {
		uni.showToast({ title: '请输入有效的校园学号', icon: 'none' })
		return
	}
	submitting = true
	// completeVerify 保留空数组对应的旧偏好，用户主动清空时先同步这个选择。
	if (!sports.value.length) appStore.auth.sports = []
	completeVerify({ campus: campus.value, college: college.value, studentId: studentId.value.trim(), sports: sports.value })
	uni.reLaunch({ url: '/pages/run/home', fail: () => { submitting = false } })
}
</script>

<style scoped>
.verify-page {
	background:
		radial-gradient(ellipse 48% 21% at 26% 8%, #baf5dc, transparent 100%),
		radial-gradient(ellipse 39% 18% at 83% 10%, #e4f9bd, transparent 100%), var(--bg-social);
}
.verify-layout {
	position: relative;
	width: 100%;
	max-width: 750rpx;
	min-height: 100vh;
	min-height: 100dvh;
	margin: 0 auto;
	padding: 98rpx 0 196rpx;
	padding-top: max(98rpx, var(--status-bar-height, 0px), env(safe-area-inset-top, 0px));
	padding-bottom: max(196rpx, calc(env(safe-area-inset-bottom, 0px) + 156rpx));
}
.verify-layout :deep(.sub-nav) { padding: 0 32rpx; }
.verify-layout :deep(.back-btn) { width: 68rpx; height: 68rpx; box-shadow: none; }
.verify-layout :deep(.nav-title) { font-size: 30rpx; }
.verify-layout :deep(.right-text) { font-size: 24rpx; font-weight: 550; }
.id-word {
	top: 158rpx;
	right: 86rpx;
	color: #528463;
	font-family: Impact, "Arial Narrow", sans-serif;
	font-size: 114rpx;
	line-height: 1;
	transform: skewX(-5deg);
}
.verify-content {
	position: relative;
	display: flex;
	flex-direction: column;
	gap: 28rpx;
	margin: 16rpx 32rpx 0;
}
.identity-channel, .campuses, .campus-choice, .form-row, .sports-heading, .sport-chip {
	display: flex;
	align-items: center;
}
.identity-channel {
	gap: 32rpx;
	min-height: 150rpx;
	padding: 28rpx 36rpx;
	border-radius: 46rpx;
	background: var(--social-dark);
}
.school-emblem { flex: none; width: 78rpx; height: 78rpx; }
.channel-copy { display: flex; flex-direction: column; gap: 3rpx; min-width: 0; }
.channel-title { color: #fff; font-size: 28rpx; font-weight: 750; line-height: 39rpx; }
.channel-detail { color: #a1ddc9; font-size: 20rpx; line-height: 30rpx; }
.form-card, .sports-card {
	padding: 28rpx 30rpx 30rpx;
	border-radius: 46rpx;
	box-shadow: none;
}
.campus-label { color: var(--ink-secondary); font-size: 24rpx; font-weight: 700; line-height: 36rpx; display: block; }
.campuses { gap: 18rpx; margin: 17rpx 0 22rpx; }
.campus-choice {
	flex: 1;
	justify-content: center;
	height: 68rpx;
	border-radius: 26rpx;
	background: #f3f6f9;
	color: var(--ink-secondary);
	font-size: 24rpx;
	font-weight: 600;
}
.campus-choice.chosen { background: var(--ink-primary); color: var(--run-top); font-weight: 750; }
.form-row {
	height: 98rpx;
	padding: 0 30rpx;
	border: 2rpx solid rgba(20, 22, 25, .08);
	border-radius: 30rpx;
	background: rgba(255, 255, 255, .92);
	font-size: 27rpx;
}
.form-row:focus-within { border-color: #72bf9c; }
.college-row { justify-content: space-between; margin-bottom: 22rpx; }
.student-input { flex: 1; min-width: 0; height: 72rpx; color: var(--ink-primary); font-size: 27rpx; }
.field-status { margin-left: 12rpx; color: #009c68; font-size: 23rpx; white-space: nowrap; }
.field-status.pending { color: var(--ink-muted); }
.sports-heading { justify-content: space-between; gap: 8rpx; }
.sports-title { font-size: 26rpx; font-weight: 750; line-height: 38rpx; }
.selection-count { color: #009c68; font-size: 20rpx; line-height: 30rpx; }
.sports-grid {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 18rpx;
	margin-top: 18rpx;
}
.sport-chip {
	justify-content: center;
	height: 70rpx;
	gap: 3rpx;
	border: 3rpx solid transparent;
	border-radius: 30rpx;
	background: #f4f6fa;
	color: var(--ink-secondary);
	font-size: 23rpx;
	font-weight: 550;
	white-space: nowrap;
}
.lime { --sport-tint: #e6fcad; --sport-ink: #354a10; }
.mint { --sport-tint: #d1fae5; --sport-ink: #06654e; }
.violet { --sport-tint: #ede9fe; --sport-ink: #6436d3; }
.peach { --sport-tint: #ffeadc; --sport-ink: #87421b; }
.amber { --sport-tint: #fef3c7; --sport-ink: #705111; }
.blue { --sport-tint: #deefff; --sport-ink: #264f77; }
.sport-chip.picked { border-color: var(--ink-primary); background: var(--sport-tint); color: var(--sport-ink); }
.sport-icon {
	color: #17172b;
	font-family: "Segoe UI Symbol", sans-serif;
	font-size: 36rpx;
	font-weight: 700;
	line-height: 1;
	filter: grayscale(1) brightness(.38);
}
.amber .sport-icon { color: var(--accent-amber); filter: none; }
.action-dock {
	position: fixed;
	z-index: 5;
	right: 0;
	bottom: 0;
	left: 0;
	max-width: 750rpx;
	margin: 0 auto;
	padding: 24rpx 32rpx 56rpx;
	padding-bottom: max(56rpx, calc(env(safe-area-inset-bottom, 0px) + 12rpx));
	background: linear-gradient(transparent, var(--bg-social) 80%);
}
.finish { height: 98rpx; font-size: 28rpx; }
</style>
