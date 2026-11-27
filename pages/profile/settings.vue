<template>
	<view class="page-shell page-shell--profile safe-top settings-page">
		<view class="settings-header">
			<text class="watermark kinetic-num" aria-hidden="true">SETUP</text>
			<SubNavBar title="设置与隐私" right-text="帮助" fallback-url="/pages/profile/index" @right-tap="showHelp" />
		</view>

		<view class="settings-content">
			<view v-for="section in sections" :key="section.title" class="settings-section">
				<text class="section-label">{{ section.title }}</text>
				<view class="settings-card glass-card">
					<view
						v-for="row in section.rows" :key="row.title" class="setting-row"
						:role="row.setting ? undefined : 'button'" :tabindex="row.setting ? undefined : 0"
						@tap="openRow(row)" @keydown.enter.space.self.prevent="openRow(row)"
					>
						<view v-if="row.icon" class="icon-tile" :class="'tile-' + row.icon" aria-hidden="true">
							<text v-if="row.icon === 'about'" class="star">★</text>
							<view v-else class="icon" :class="'icon-' + row.icon">
								<view v-if="row.icon === 'people'" class="second-person"></view>
							</view>
						</view>
						<view class="row-copy">
							<text class="row-title">{{ row.title }}</text>
							<text v-if="row.note" class="row-note">{{ row.note }}</text>
						</view>
						<switch
							v-if="row.setting" class="setting-switch" color="#08B982" :aria-label="row.title"
							:checked="appStore.settings[row.setting]" @change="saveSetting(row.setting, $event.detail.value)"
						/>
						<view v-else class="row-detail">
							<text class="row-value">{{ row.value }}</text>
							<view class="chevron"></view>
						</view>
					</view>
				</view>
			</view>

			<view class="logout" role="button" tabindex="0" @tap="logout" @keydown.enter.space.prevent="logout">
				<text>退出当前校园账号</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed } from 'vue'
import SubNavBar from '@/components/SubNavBar.vue'
import { appStore, logoutAccount, persistStore } from '@/store/appStore.js'

const maskedPhone = computed(() => {
	const digits = String(appStore.auth.phone || '').replace(/\D/g, '').slice(-11)
	return digits.length === 11 ? digits.slice(0, 3) + '****' + digits.slice(-4) : '未绑定'
})
const sections = computed(() => [
	{
		title: '账号与校园隐私保护',
		rows: [
			{ title: '校园实名身份认证', icon: 'verify', value: appStore.auth.verified ? '东北师大 · 已认证' : '待认证', url: '/pages/auth/verify' },
			{ title: '手机号与账号安全', icon: 'people', value: maskedPhone.value, info: '绑定手机号：' + maskedPhone.value + '。登录时请使用本人手机号。' },
			{ title: '运动轨迹仅本校同学可见', setting: 'campusOnlyTrack', note: '自动模糊起点与宿舍楼位置' }
		]
	},
	{
		title: '运动与穿戴设备',
		rows: [
			{ title: '智能手表与健康数据同步', icon: 'watch', value: appStore.health.watchConnected ? 'Apple Watch 已连' : '未连接', url: '/pages/health/dashboard' },
			{ title: '跑步每公里语音配速播报', setting: 'voicePaceGuide', note: '锁屏后会持续生效' },
			{ title: '定位权限与后台保活设置', icon: 'location', value: '始终允许', info: '可在手机系统设置中管理搭伙的位置访问与后台运行权限。' }
		]
	},
	{
		title: '通用与关于',
		rows: [
			{ title: '清理本地缓存空间', icon: 'cache', value: appStore.settings.cacheSize, action: 'clearCache' },
			{ title: '关于搭伙 · 运动校园', icon: 'about', value: 'v2.6.0', info: '搭伙 · 运动校园 v2.6.0\n和同校搭子一起跑步、组局、看校园赛事。' }
		]
	}
])

function saveSetting(key, value) {
	appStore.settings[key] = value
	persistStore()
}

function showInfo(title, content) {
	uni.showModal({ title, content, showCancel: false, confirmText: '知道了' })
}

function openRow(row) {
	if (row.setting) return
	if (row.url) {
		uni.navigateTo({ url: row.url })
	} else if (row.action === 'clearCache') {
		appStore.settings.cacheSize = '0.0 MB'
		persistStore()
		uni.showToast({ title: '本地缓存已清理', icon: 'success' })
	} else {
		showInfo(row.title, row.info)
	}
}

function showHelp() {
	showInfo('设置帮助', '在「账号与校园隐私保护」管理身份认证和轨迹可见范围。在「运动与穿戴设备」查看手表同步状态、设置配速播报。')
}

function logout() {
	logoutAccount()
	uni.reLaunch({ url: '/pages/auth/login' })
}
</script>

<style scoped>
.settings-page {
	padding-top: calc(max(88rpx, var(--status-bar-height, 0rpx), env(safe-area-inset-top, 0rpx)) + 10rpx);
	padding-bottom: calc(48rpx + env(safe-area-inset-bottom, 0rpx));
	background-color: #f5f7fa;
	background-size: 100% 402rpx;
	background-repeat: no-repeat;
}
.settings-header { position: relative; }
.settings-header :deep(.sub-nav) { padding: 0 32rpx; }
.settings-header :deep(.back-btn) { width: 68rpx; height: 68rpx; box-shadow: none; }
.settings-header .watermark {
	top: 52rpx;
	right: 106rpx;
	color: #57667d;
	font-family: "Barlow Condensed", Impact, "Arial Narrow", sans-serif;
	font-size: 111rpx;
	line-height: 1;
}
.settings-content { position: relative; padding: 10rpx 32rpx 0; }
.settings-section + .settings-section { margin-top: 24rpx; }
.section-label { display: block; margin-bottom: 20rpx; color: var(--ink-muted); font-size: 22rpx; font-weight: 700; line-height: 32rpx; }
.settings-card { padding: 4rpx 30rpx; border-radius: 42rpx; box-shadow: none; }
.setting-row { display: flex; align-items: center; gap: 18rpx; min-height: 113rpx; }
.setting-row + .setting-row { border-top: 1rpx solid #ecf0f3; }
.row-copy { flex: 1; min-width: 0; }
.row-title { display: block; color: var(--ink-primary); font-size: 26rpx; line-height: 36rpx; font-weight: 600; }
.row-note { display: block; color: var(--ink-muted); font-size: 21rpx; line-height: 30rpx; }
.row-detail { display: flex; align-items: center; gap: 22rpx; flex-shrink: 0; }
.row-value { color: var(--ink-muted); font-size: 22rpx; line-height: 30rpx; }
.chevron { width: 12rpx; height: 12rpx; margin-right: 2rpx; border-top: 3rpx solid #202536; border-right: 3rpx solid #202536; transform: rotate(45deg); }
.icon-tile { flex-shrink: 0; width: 56rpx; height: 56rpx; display: flex; align-items: center; justify-content: center; border-radius: 18rpx; color: #161b2b; }
.tile-verify { background: #d1fae5; }
.tile-people { background: #e0f2fe; }
.tile-watch { background: #ede9fe; }
.tile-location { background: #e5ffa9; }
.tile-cache { background: #fff3c4; }
.tile-about { background: #fce7f3; }
.icon, .second-person { position: relative; }
.icon::before, .icon::after, .second-person::before, .second-person::after { content: ''; position: absolute; box-sizing: border-box; }
.icon-verify { width: 34rpx; height: 34rpx; border: 3.5rpx solid currentColor; border-radius: 50%; }
.icon-verify::after { left: 6rpx; top: 7rpx; width: 16rpx; height: 9rpx; border-left: 3rpx solid currentColor; border-bottom: 3rpx solid currentColor; transform: rotate(-45deg); }
.icon-people { width: 36rpx; height: 32rpx; }
.icon-people::before, .second-person::before { border: 3rpx solid currentColor; border-radius: 50%; }
.icon-people::before { left: 3rpx; top: 1rpx; width: 16rpx; height: 16rpx; }
.icon-people::after, .second-person::after { border: 3rpx solid currentColor; border-bottom: 0; border-radius: 18rpx 18rpx 0 0; }
.icon-people::after { left: 0; bottom: 1rpx; width: 23rpx; height: 13rpx; }
.second-person { position: absolute; right: 0; bottom: 0; width: 15rpx; height: 27rpx; }
.second-person::before { left: 0; top: 0; width: 13rpx; height: 13rpx; }
.second-person::after { right: 0; bottom: 1rpx; width: 13rpx; height: 11rpx; border-left: 0; }
.icon-watch { width: 23rpx; height: 26rpx; border: 3.5rpx solid currentColor; border-radius: 7rpx; }
.icon-watch::before { left: 2rpx; right: 2rpx; top: -8rpx; bottom: -8rpx; border-top: 5rpx solid currentColor; border-bottom: 5rpx solid currentColor; }
.icon-watch::after { top: 3rpx; left: 7rpx; width: 6rpx; height: 9rpx; border-left: 2.5rpx solid currentColor; border-bottom: 2.5rpx solid currentColor; transform: skewY(18deg); }
.icon-location { width: 27rpx; height: 27rpx; margin-top: -4rpx; border: 3.5rpx solid currentColor; border-radius: 50% 50% 50% 4rpx; transform: rotate(-45deg); }
.icon-location::after { width: 10rpx; height: 10rpx; left: 5rpx; top: 5rpx; border: 2.5rpx solid currentColor; border-radius: 50%; }
.icon-cache { width: 27rpx; height: 32rpx; border: 3.5rpx solid currentColor; border-radius: 80% 16% 58% 55%; transform: rotate(19deg); }
.icon-cache::after { width: 11rpx; height: 15rpx; top: -2rpx; right: -4rpx; border-left: 3rpx solid currentColor; border-bottom: 3rpx solid currentColor; background: #fff3c4; border-radius: 20% 65% 35% 80%; }
.star { color: #ffad17; font-size: 38rpx; line-height: 1; }
.setting-switch { flex-shrink: 0; display: flex; align-items: center; min-height: 70rpx; }
.setting-switch :deep(.uni-switch-input) { width: 82rpx; height: 45rpx; margin: 0; border-radius: 45rpx; }
.setting-switch :deep(.uni-switch-input::before) { width: 78rpx; height: 41rpx; border-radius: 41rpx; }
.setting-switch :deep(.uni-switch-input::after) { top: 2rpx; left: 2rpx; width: 37rpx; height: 37rpx; border-radius: 50%; }
.setting-switch :deep(.uni-switch-input.uni-switch-input-checked::after) { transform: translateX(37rpx); }
.logout {
	display: flex;
	align-items: center;
	justify-content: center;
	min-height: 88rpx;
	margin-top: 26rpx;
	border: 2rpx solid #ffd8df;
	border-radius: 36rpx;
	background: rgba(255, 255, 255, 0.90);
	color: #f52e55;
	font-size: 26rpx;
	font-weight: 750;
}
.logout:active { background: #fff4f6; }
</style>
