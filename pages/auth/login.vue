<template>
	<view class="page-shell--full page-shell--profile login-page">
		<view class="login-layout safe-top">
			<text class="watermark login-word" aria-hidden="true">LOGIN</text>
			<view class="login-header">
				<text class="brand-pill">搭伙 · DAHUO</text>
				<view class="guest" role="button" tabindex="0" @tap="openHome(false)" @keydown.enter.prevent="openHome(false)">游客预览 ›</view>
			</view>

			<view class="intro">
				<view class="mascot-badge">
					<image class="mascot" src="/static/mascot/ILL-01.png" mode="aspectFit" aria-label="松鼠小明" />
				</view>
				<text class="welcome">欢迎来到搭伙</text>
				<text class="intro-copy">{{ mode === 'phone' ? '手机号快捷登录，未注册手机号将自动创建校园运动账号' : '使用校园统一身份账号，登录你的校园运动账号' }}</text>
			</view>

			<view class="login-form">
				<view class="mode-tabs" role="tablist" aria-label="登录方式">
					<view v-for="tab in modes" :key="tab.id" class="mode-tab" :class="{ selected: mode === tab.id }"
						role="tab" :aria-selected="mode === tab.id" tabindex="0" @tap="mode = tab.id"
						@keydown.enter.prevent="mode = tab.id">{{ tab.label }}</view>
				</view>
				<view v-if="mode === 'phone'" class="fields">
					<view class="field">
						<text>+86</text>
						<input v-model="phone" class="field-input" type="text" inputmode="tel" :maxlength="16" aria-label="手机号"
							placeholder="请输入手机号" confirm-type="next" />
						<text v-if="phoneIsValid" class="field-hint">{{ phoneDigits === savedPhoneDigits ? '本机号码 ✓' : '格式正确 ✓' }}</text>
					</view>
					<view class="field">
						<text>验证码</text>
						<input v-model="code" class="field-input" type="number" :maxlength="6" placeholder="6 位验证码"
							aria-label="短信验证码" confirm-type="done" @confirm="login" />
						<view class="send-code" role="button" tabindex="0" :aria-disabled="secondsLeft > 0"
							@tap="sendCode" @keydown.enter.prevent="sendCode">{{ secondsLeft ? secondsLeft + 's 后重发' : '获取验证码' }}</view>
					</view>
				</view>
				<view v-else class="fields">
					<view class="field">
						<text>学号</text>
						<input v-model="campusAccount" class="field-input" type="text" inputmode="numeric" placeholder="请输入学号"
							aria-label="统一校园身份学号" confirm-type="next" />
					</view>
					<view class="field">
						<text>密码</text>
						<input v-model="campusPassword" class="field-input" type="text" password placeholder="请输入统一身份密码"
							aria-label="统一身份密码" confirm-type="done" @confirm="login" />
					</view>
				</view>
				<view class="cta-black login-action" role="button" tabindex="0" @tap="login" @keydown.enter.prevent="login">登录 / 注册并验证校园身份</view>
				<view class="agreement" role="checkbox" tabindex="0" :aria-checked="agreed" @tap="agreed = !agreed"
					@keydown.space.prevent="agreed = !agreed" @keydown.enter.prevent="agreed = !agreed">
					<view class="agreement-check" :class="{ checked: agreed }" aria-hidden="true"></view>
					<text>已阅读并同意《用户协议》《隐私指引》与《校园安全公约》</text>
				</view>
			</view>

			<view class="quick-logins">
				<view class="quick-heading">
					<view class="rule"></view><text>其他快捷方式</text><view class="rule"></view>
				</view>
				<view class="quick-row">
					<view v-for="item in shortcuts" :key="item.id" class="quick-button" :class="item.id" role="button" tabindex="0"
						@tap="openHome(true)" @keydown.enter.prevent="openHome(true)">{{ item.label }}</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { onHide, onShow, onUnload } from '@dcloudio/uni-app'
import { appStore, completeLogin } from '@/store/appStore.js'

const modes = [
	{ id: 'phone', label: '手机号验证码登录' },
	{ id: 'campus', label: '统一校园身份登录' }
]
const shortcuts = [
	{ id: 'wechat', label: '微信一键登录' },
	{ id: 'apple', label: 'Apple 登录' },
	{ id: 'campus-card', label: '校园一卡通' }
]
const demoCode = '864219'
const savedPhoneDigits = String(appStore.auth.phone || '13804318866').replace(/\s/g, '')
const phone = ref(formatPhone(savedPhoneDigits))
const phoneDigits = computed(() => phone.value.replace(/\s/g, ''))
const phoneIsValid = computed(() => /^1\d{10}$/.test(phoneDigits.value))
const mode = ref('phone')
const code = ref(demoCode)
const campusAccount = ref(appStore.auth.studentId || '')
const campusPassword = ref('')
const agreed = ref(true)
const now = ref(Date.now())
// 预填号码对应设计稿中已领取的验证码，换号可以立即领取。
const resendAt = reactive({ [savedPhoneDigits]: now.value + 52000 })
const secondsLeft = computed(() => Math.max(0, Math.ceil(((resendAt[phoneDigits.value] || 0) - now.value) / 1000)))
let clock
let leaving = false

function formatPhone(number) {
	return number.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1 $2 $3')
}

watch(phoneDigits, (number) => {
	code.value = resendAt[number] ? demoCode : ''
})

function stopClock() {
	clearInterval(clock)
}

onShow(() => {
	leaving = false
	stopClock()
	now.value = Date.now()
	clock = setInterval(() => { now.value = Date.now() }, 1000)
})
onHide(stopClock)
onUnload(stopClock)

function showHint(title) {
	uni.showToast({ title, icon: 'none' })
}

function sendCode() {
	if (!phoneIsValid.value) return showHint('请输入正确的 11 位手机号')
	if (secondsLeft.value) return
	now.value = Date.now()
	resendAt[phoneDigits.value] = now.value + 60000
	code.value = demoCode
	showHint('验证码已填入')
}

function resetNavigation() {
	leaving = false
}

function login() {
	if (leaving) return
	if (!agreed.value) return showHint('请先勾选用户协议')
	if (mode.value === 'phone') {
		if (!phoneIsValid.value) return showHint('请输入正确的 11 位手机号')
		if (!resendAt[phoneDigits.value]) return showHint('请先获取验证码')
		if (code.value !== demoCode) return showHint('请输入正确的 6 位验证码')
	} else {
		if (!/^\d+$/.test(campusAccount.value.trim())) return showHint('请输入校园学号')
		if (!campusPassword.value.trim()) return showHint('请输入统一身份密码')
		appStore.auth.studentId = campusAccount.value.trim()
	}
	leaving = true
	completeLogin(mode.value === 'phone' ? formatPhone(phoneDigits.value) : undefined)
	campusPassword.value = ''
	uni.navigateTo({ url: '/pages/auth/verify', fail: resetNavigation })
}

function openHome(quickLogin) {
	if (leaving) return
	leaving = true
	if (quickLogin) completeLogin()
	uni.reLaunch({ url: '/pages/run/home', fail: resetNavigation })
}
</script>

<style scoped>
.login-page {
	background:
		radial-gradient(ellipse 32% 12% at 39% 8%, rgba(218, 249, 169, .84), transparent 100%),
		radial-gradient(ellipse 45% 21% at 19% 5%, #dff7ef, transparent 100%),
		radial-gradient(ellipse 44% 18% at 80% 9%, #e0edff, transparent 100%), var(--bg-profile);
}
.login-layout {
	position: relative;
	display: flex;
	flex-direction: column;
	width: 100%;
	max-width: 750rpx;
	min-height: 100vh;
	min-height: 100dvh;
	margin: 0 auto;
	padding: 122rpx 32rpx 100rpx;
	padding-top: max(122rpx, calc(var(--status-bar-height, 0px) + 24rpx), calc(env(safe-area-inset-top, 0px) + 24rpx));
	padding-bottom: max(100rpx, calc(env(safe-area-inset-bottom, 0px) + 24rpx));
}
.login-word {
	top: 160rpx;
	right: 96rpx;
	color: #667085;
	font-family: Impact, "Arial Narrow", sans-serif;
	font-size: 114rpx;
	line-height: 1;
	letter-spacing: -3rpx;
	transform: skewX(-5deg) scaleX(.92);
	transform-origin: right;
	opacity: .085;
}
.login-header, .mode-tabs, .mode-tab, .field, .agreement, .quick-heading, .quick-row, .quick-button {
	display: flex;
	align-items: center;
}
.login-header {
	position: relative;
	justify-content: space-between;
}
.brand-pill {
	padding: 0 24rpx;
	border-radius: var(--radius-pill);
	background: rgba(255, 255, 255, .94);
	font-size: 23rpx;
	font-weight: 750;
	line-height: 54rpx;
}
.guest { color: var(--ink-secondary); font-size: 24rpx; line-height: 54rpx; }
.intro {
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	margin-top: 40rpx;
}
.mascot-badge {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 126rpx;
	height: 126rpx;
	border: 2rpx solid #a8df42;
	border-radius: 40rpx;
	background: rgba(255, 255, 255, .92);
}
.mascot { width: 94%; height: 94%; }
.welcome {
	margin-top: 18rpx;
	font-size: 52rpx;
	font-weight: 900;
	line-height: 66rpx;
	letter-spacing: -1.5rpx;
}
.intro-copy {
	margin-top: 16rpx;
	color: var(--ink-secondary);
	font-size: 24rpx;
	line-height: 36rpx;
}
.login-form { margin-top: 40rpx; }
.mode-tabs, .field {
	border: 2rpx solid rgba(20, 22, 25, .075);
	background: rgba(255, 255, 255, .88);
}
.mode-tabs { height: 86rpx; padding: 7rpx; border-radius: var(--radius-pill); }
.mode-tab {
	flex: 1;
	justify-content: center;
	height: 100%;
	border-radius: inherit;
	color: var(--ink-secondary);
	font-size: 24rpx;
	font-weight: 550;
}
.mode-tab.selected { background: var(--ink-primary); color: var(--run-top); font-weight: 750; }
.fields {
	display: flex;
	flex-direction: column;
	gap: 24rpx;
	margin-top: 40rpx;
}
.field {
	gap: 18rpx;
	height: 98rpx;
	padding: 0 30rpx;
	border-radius: 30rpx;
	font-size: 27rpx;
}
.field:focus-within { border-color: #72bf9c; }
.field-input {
	flex: 1;
	min-width: 0;
	height: 72rpx;
	color: var(--ink-primary);
	font-size: 27rpx;
}
.field-hint, .send-code { color: #009c68; font-size: 23rpx; white-space: nowrap; }
.send-code { line-height: 80rpx; }
.login-action { height: 96rpx; margin-top: 26rpx; font-size: 28rpx; }
.agreement {
	gap: 14rpx;
	min-height: 72rpx;
	margin-top: 5rpx;
	color: var(--ink-muted);
	font-size: 20rpx;
	line-height: 30rpx;
}
.agreement-check {
	flex: none;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 30rpx;
	height: 30rpx;
	border: 2rpx solid #adb9bf;
	border-radius: 50%;
	background: #fff;
}
.agreement-check.checked { border-color: var(--social-emerald); background: var(--social-emerald); }
.agreement-check.checked::after {
	content: "";
	width: 12rpx;
	height: 6rpx;
	border: solid white;
	border-width: 0 0 3rpx 3rpx;
	transform: translateY(-2rpx) rotate(-45deg);
}
.quick-logins { margin-top: auto; padding-top: 68rpx; }
.quick-heading { gap: 24rpx; color: var(--ink-muted); font-size: 20rpx; line-height: 28rpx; }
.rule { flex: 1; height: 2rpx; background: rgba(20, 22, 25, .06); }
.quick-row { gap: 22rpx; margin-top: 28rpx; }
.quick-button {
	flex: 1;
	justify-content: center;
	height: 74rpx;
	border: 2rpx solid #fff;
	border-radius: 30rpx;
	background: #fff;
	font-size: 23rpx;
	font-weight: 700;
	white-space: nowrap;
}
.wechat { background: #ecfdf5; color: #065f46; }
.campus-card { background: #eef2ff; color: #4338ca; }
</style>
