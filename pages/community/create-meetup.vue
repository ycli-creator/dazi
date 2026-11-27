<template>
	<view class="page-shell page-shell--community safe-top">
		<view class="top-nav">
			<view class="back-pill" @tap="goBack">‹ 取消</view>
			<text class="page-title">发起组局</text>
			<view class="spacer"></view>
		</view>

		<!-- 运动分类选择 -->
		<view class="form-card glass-card">
			<text class="field-label">选择运动项目</text>
			<view class="sport-chips">
				<view
					v-for="s in sports"
					:key="s"
					class="sport-chip"
					:class="{ 'is-active': form.sport === s }"
					@tap="form.sport = s"
				>
					<text>{{ s }}</text>
				</view>
			</view>

			<text class="field-label">组局标题</text>
			<input class="field-input" v-model="form.title" placeholder="例如：操场 5km 养生荧光夜跑" />

			<text class="field-label">集合时间</text>
			<input class="field-input" v-model="form.time" placeholder="例如：今晚 20:00" />

			<text class="field-label">集合地点</text>
			<input class="field-input" v-model="form.location" placeholder="例如：本部塑胶跑道 400m 起点" />

			<text class="field-label">人数上限</text>
			<input class="field-input" type="number" v-model="form.maxCount" placeholder="6" />

			<text class="field-label">活动说明</text>
			<textarea class="field-textarea" v-model="form.desc" placeholder="说说配速要求、装备提醒或欢迎新手加入的话..." />
		</view>

		<view class="submit-wrap">
			<view class="submit-btn" @tap="submitForm">立即发布到搭子圈</view>
		</view>
	</view>
</template>

<script setup>
import { reactive } from 'vue'
import { createMeetup } from '@/store/appStore.js'

const sports = ['跑步', '飞盘', '篮球', '羽毛球', '骑行']

const form = reactive({
	sport: '跑步',
	title: '',
	time: '今晚 20:30',
	location: '南区塑胶跑道',
	maxCount: '8',
	desc: ''
})

function goBack() {
	uni.navigateBack({ fail: () => uni.reLaunch({ url: '/pages/community/feed' }) })
}

function submitForm() {
	const posterMap = {
		跑步: '/static/photos/IMG-07.png',
		飞盘: '/static/photos/IMG-06.png',
		篮球: '/static/photos/IMG-08.png',
		羽毛球: '/static/photos/IMG-04.png',
		骑行: '/static/photos/IMG-02.png'
	}
	createMeetup({
		...form,
		poster: posterMap[form.sport] || '/static/photos/IMG-07.png'
	})
	uni.showToast({ title: '发布成功！', icon: 'success' })
	setTimeout(() => {
		uni.reLaunch({ url: '/pages/community/feed' })
	}, 450)
}
</script>

<style scoped>
.top-nav {
	padding: 0 32rpx 24rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.back-pill {
	font-size: 26rpx;
	font-weight: 700;
	color: var(--ink-primary);
	background: rgba(255, 255, 255, 0.8);
	padding: 12rpx 24rpx;
	border-radius: 999rpx;
}

.page-title {
	font-size: 38rpx;
	font-weight: 900;
	color: var(--ink-primary);
}

.spacer {
	width: 110rpx;
}

.form-card {
	margin: 0 32rpx;
	padding: 30rpx;
	display: flex;
	flex-direction: column;
}

.field-label {
	font-size: 26rpx;
	font-weight: 700;
	color: var(--ink-primary);
	margin: 20rpx 0 12rpx;
}

.field-label:first-child {
	margin-top: 0;
}

.sport-chips {
	display: flex;
	flex-wrap: wrap;
	gap: 14rpx;
}

.sport-chip {
	padding: 14rpx 28rpx;
	border-radius: 999rpx;
	background: rgba(20, 22, 25, 0.06);
	font-size: 26rpx;
	font-weight: 600;
	color: var(--ink-secondary);
}

.sport-chip.is-active {
	background: #141619;
	color: #A7F3D0;
}

.field-input {
	height: 88rpx;
	background: rgba(255, 255, 255, 0.9);
	border-radius: 22rpx;
	padding: 0 24rpx;
	font-size: 28rpx;
	border: 2rpx solid rgba(20, 22, 25, 0.08);
}

.field-textarea {
	width: 100%;
	height: 180rpx;
	background: rgba(255, 255, 255, 0.9);
	border-radius: 22rpx;
	padding: 20rpx 24rpx;
	font-size: 28rpx;
	border: 2rpx solid rgba(20, 22, 25, 0.08);
}

.submit-wrap {
	margin: 32rpx;
}

.submit-btn {
	height: 98rpx;
	border-radius: 999rpx;
	background: #141619;
	color: #A7F3D0;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 32rpx;
	font-weight: 800;
}
</style>
