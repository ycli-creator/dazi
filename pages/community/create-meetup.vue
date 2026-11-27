<template>
	<view class="page-shell page-shell--social safe-top screen">
		<view class="content">
			<view class="between nav">
				<text class="small" @tap="cancel">取消</text>
				<text class="title">发起组局</text>
				<text class="save" @tap="draft">存草稿</text>
			</view>
			<text class="strong">选择运动项目</text>
			<view class="between sports">
				<view
					v-for="(s, i) in sports"
					:key="s"
					class="sport"
					:class="{ selected: s === form.sport }"
					@tap="selectSport(i)"
				>
					<view class="center icon" :style="{ background: colors[i] }">{{ symbols[i] }}</view>
					<text>{{ s }}</text>
				</view>
			</view>
			<view class="card">
				<text class="label">组局标题</text>
				<textarea class="input" v-model="form.title" maxlength="80" placeholder="想约同学一起做什么运动？" />
				<view class="row images">
					<view class="add center" @tap="choosePhoto">+ 实拍图</view>
					<image class="thumb" :src="form.poster" mode="aspectFill" @tap="preview" />
					<text class="small flex">上传真实校园运动照片，同校搭子报名率平均提升 2.4 倍</text>
				</view>
			</view>
			<view class="card">
				<text class="label">集合时间</text>
				<view class="row chips">
					<text
						v-for="t in times"
						:key="t"
						class="chip"
						:class="{ chosen: form.time === t }"
						@tap="form.time = t"
					>
						{{ t }}
					</text>
				</view>
				<text class="label">校园场地</text>
				<view class="row chips">
					<text
						v-for="p in places"
						:key="p"
						class="chip"
						:class="{ place: form.location === p }"
						@tap="form.location = p"
					>
						{{ form.location === p ? '📍 ' : '' }}{{ p }}
					</text>
				</view>
				<view class="row">
					<view class="select between flex" @tap="selectOption('maxCount', counts)">
						<text>招募人数</text>
						<text class="strong">{{ form.maxCount }} 人 ⌄</text>
					</view>
					<view class="select between flex" @tap="selectOption('pace', paces)">
						<text>目标配速</text>
						<text class="strong">{{ form.pace }} ⌄</text>
					</view>
				</view>
			</view>
			<view class="card between">
				<view>
					<text class="strong">仅限本校认证同学加入</text>
					<text class="note">保障校园运动社交安全感</text>
				</view>
				<switch color="#10b981" :checked="form.campusOnly" @change="form.campusOnly = $event.detail.value" />
			</view>
		</view>
		<view class="dock"><view class="cta-black flex" @tap="publish">发布运动组局 · 呼叫附近搭子 ✦</view></view>
	</view>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { createMeetup, persistStore } from '@/store/appStore.js'
const sports = ['跑步', '飞盘', '篮球', '羽毛球', '骑行']
const symbols = ['🏃', 'ϟ', '♨', '🏆', '★']
const colors = [
	'linear-gradient(40deg,#ccefe6,#e4f9b2)',
	'linear-gradient(40deg,#d5f8ef,#cde8ff)',
	'linear-gradient(40deg,#f4dfca,#fff0ce)',
	'linear-gradient(40deg,#dfe7f1,#efe6fe)',
	'linear-gradient(40deg,#f7e6d8,#f6e9f2)',
]
const covers = [
	'/static/photos/IMG-07.png',
	'/static/photos/IMG-06.png',
	'/static/photos/IMG-08.png',
	'/static/photos/IMG-04.png',
	'/static/photos/IMG-02.png',
]
const times = ['今晚 19:30', '明早 07:00', '周六下午']
const places = ['净月田径场南门', '本部大草坪']
const counts = [2, 4, 6, 8, 12, 16]
const paces = ['5\'00"', '5\'30"', '6\'00"', '6\'30"', '7\'00"', '不限']
const key = 'campus-meetup-draft'
const form = reactive({
	sport: sports[0],
	title: '今晚 19:30 田径场轻松 5km，配速 6\'00" 边跑边聊～',
	time: times[0],
	location: places[0],
	maxCount: 4,
	pace: paces[2],
	campusOnly: true,
	poster: covers[0],
})
const publishing = ref(false)
onLoad(() => {
	const saved = uni.getStorageSync(key)
	if (saved && typeof saved === 'object') Object.assign(form, saved)
})
function selectSport(i) {
	if (covers.includes(form.poster)) form.poster = covers[i]
	form.sport = sports[i]
}
function selectOption(field, items) {
	uni.showActionSheet({
		itemList: items.map((v) => String(v) + (field === 'maxCount' ? ' 人' : '')),
		success: (r) => {
			form[field] = items[r.tapIndex]
		},
	})
}
function cancel() {
	uni.navigateBack({ fail: () => uni.reLaunch({ url: '/pages/community/feed' }) })
}
function draft() {
	uni.setStorageSync(key, { ...form })
	uni.showToast({ title: '草稿已保存', icon: 'none' })
}
function choosePhoto() {
	uni.chooseImage({
		count: 1,
		sizeType: ['compressed'],
		success: (r) => {
			// #ifdef H5
			const reader = new FileReader()
			reader.onload = () => {
				form.poster = String(reader.result)
			}
			reader.readAsDataURL(r.tempFiles[0])
			// #endif
			// #ifndef H5
			uni.saveFile({
				tempFilePath: r.tempFilePaths[0],
				success: (f) => {
					form.poster = f.savedFilePath
				},
				fail: () => uni.showToast({ title: '图片保存失败，请重试', icon: 'none' }),
			})
			// #endif
		},
	})
}
function preview() {
	uni.previewImage({ urls: [form.poster] })
}
function publish() {
	if (publishing.value) return
	if (!form.title.trim()) {
		uni.showToast({ title: '请填写组局标题', icon: 'none' })
		return
	}
	publishing.value = true
	const m = createMeetup({
		...form,
		title: form.title.trim(),
		desc: '目标配速 ' + form.pace + ' · ' + (form.campusOnly ? '仅限本校认证同学加入' : '欢迎运动搭子加入'),
	})
	m.campusOnly = form.campusOnly
	m.pace = form.pace
	persistStore()
	uni.removeStorageSync(key)
	uni.reLaunch({ url: '/pages/community/feed', fail: cancel })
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
.black {
	background: #141619;
	color: white;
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
	background-color: #f4f9f6;
}
.nav {
	height: 88rpx;
	margin-bottom: 12rpx;
}
.nav .title {
	font-size: 34rpx;
}
.save {
	font-size: 23rpx;
	color: #009f70;
	font-weight: 750;
}
.sports {
	margin: 18rpx 0 24rpx;
}
.sport {
	text-align: center;
	font-size: 21rpx;
	color: #536176;
}
.icon {
	width: 100rpx;
	height: 100rpx;
	border-radius: 33rpx;
	border: 3rpx solid white;
	font-size: 42rpx;
	font-weight: 800;
	color: #088aca;
	box-shadow: 0 7rpx 16rpx #1f44420a;
	margin-bottom: 8rpx;
}
.selected {
	color: #141619;
	font-weight: 800;
}
.selected .icon {
	border: 4rpx solid #141619;
}
.sport:nth-child(3) .icon {
	color: #de530f;
}
.sport:nth-child(5) .icon {
	color: #bd1545;
}
.card {
	padding: 27rpx 30rpx;
	margin: 26rpx 0;
}
.label {
	display: block;
	color: #657491;
	font-size: 21rpx;
	font-weight: 700;
}
.input {
	width: 100%;
	height: 106rpx;
	font-size: 28rpx;
	font-weight: 800;
	margin: 18rpx 0 0;
	line-height: 1.32;
}
.images {
	border-top: 2rpx solid #eff1f4;
	padding-top: 20rpx;
	gap: 18rpx;
}
.add,
.thumb {
	height: 112rpx;
	border-radius: 23rpx;
}
.add {
	width: 139rpx;
	background: #f2fcf6;
	color: #009d71;
	border: 2rpx dashed #10b981;
	font-size: 20rpx;
	font-weight: 700;
}
.thumb {
	width: 174rpx;
}
.images .small {
	font-size: 20rpx;
	line-height: 1.4;
}
.chips {
	margin: 18rpx 0 22rpx;
}
.chip {
	background: #f1f5f4;
	color: #475467;
	font-size: 21rpx;
	font-weight: 700;
	border-radius: 60rpx;
	padding: 11rpx 20rpx;
}
.chosen {
	background: #141619;
	color: #c6fa4b;
}
.place {
	background: #e4fca9;
	color: #345010;
}
.select {
	padding: 20rpx 18rpx;
	border-radius: 24rpx;
	background: #f5f9f7;
	font-size: 21rpx;
	color: #62718a;
}
.select .strong {
	color: #141619;
}
.dock .cta-black {
	height: 94rpx;
}
</style>
