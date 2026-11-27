<template>
	<swiper class="onboarding" :current="step" :duration="320" @change="syncStep">
		<swiper-item v-for="(slide, index) in slides" :key="slide.theme">
			<scroll-view scroll-y class="slide-scroll" :class="slide.theme" :show-scrollbar="false">
				<view class="slide safe-top">
					<text class="watermark slide-word" aria-hidden="true">{{ slide.word }}</text>
					<view class="slide-header">
						<text class="step-pill">{{ slide.badge }}</text>
						<view v-if="index < 2" class="skip" role="button" tabindex="0" @tap="openLogin" @keydown.enter.prevent="openLogin">跳过</view>
						<text v-else class="last-step">即将进入校园</text>
					</view>

					<view class="showcase">
						<view v-if="index === 0" class="preview-card run-card">
							<view class="run-copy">
								<text class="route-label">净月湖畔 · GPS 轨迹</text>
								<text class="distance kinetic-num">5.20 km</text>
								<text class="qualified">今日阳光体育已达标</text>
							</view>
							<view class="route" aria-hidden="true">
								<view class="route-line"></view>
							</view>
							<image class="run-mascot" src="/static/mascot/ILL-01.png" mode="aspectFit" aria-label="奔跑的松鼠小明" />
							<view class="metrics">
								<view v-for="metric in metrics" :key="metric.label" class="metric">
									<text class="metric-value kinetic-num">{{ metric.value }}</text>
									<text class="metric-label">{{ metric.label }}</text>
								</view>
							</view>
						</view>

						<view v-else-if="index === 1" class="preview-card buddy-card">
							<view class="meetup">
								<view class="row-between">
									<text class="meetup-tag">飞盘社交局 · 新手友好</text>
									<text class="member-count">13/16 人</text>
								</view>
								<text class="meetup-title">周六下午净月大草坪 · 落日飞盘</text>
								<view class="row-between">
									<view class="avatar-stack">
										<image v-for="avatar in avatars" :key="avatar" :src="avatar" class="avatar" mode="aspectFill" />
									</view>
									<text class="join-pill">立即加入</text>
								</view>
							</view>
							<view class="night-run row-between">
								<view class="night-copy">
									<text class="night-title">今晚 20:30 · 操场荧光夜跑</text>
									<text class="night-detail">配速 6'00" 养生慢跑 · 送荧光手环</text>
								</view>
								<text class="spots-left">缺 2 人</text>
							</view>
							<view class="safety-strip">
								<view class="verified-seal" aria-hidden="true"></view>
								<text>100% 本校学号实名认证 · 仅同校可见</text>
							</view>
						</view>

						<view v-else class="preview-card match-card">
							<view class="scoreboard">
								<image class="pitch" src="/static/photos/IMG-03.png" mode="aspectFill" aria-label="校园足球杯夜场" />
								<view class="score-scrim"></view>
								<text class="live-pill">LIVE · 阳光组足球杯决赛</text>
								<view class="score-line">
									<image class="team-crest" src="/static/emblems/EMB-05.png" mode="aspectFit" />
									<text>政法学院</text>
									<text class="score kinetic-num">2 : 1</text>
									<text>音乐学院</text>
									<image class="team-crest" src="/static/emblems/EMB-06.png" mode="aspectFit" />
								</view>
							</view>
							<view class="cups">
								<view v-for="cup in cups" :key="cup.name" class="cup">
									<image class="cup-crest" :src="cup.emblem" mode="aspectFit" />
									<text class="cup-name">{{ cup.name }}</text>
									<text class="cup-detail">{{ cup.detail }}</text>
								</view>
							</view>
							<view class="honors row-between">
								<text>全校 16 个学院实时荣誉榜</text>
								<text class="honor-prize">赢限定勋章 ✦</text>
							</view>
						</view>
					</view>

					<view class="slide-footer">
						<view class="headline">
							<text>{{ slide.title }}</text>
							<text>{{ slide.subtitle }}</text>
						</view>
						<text class="description">{{ slide.description }}</text>
						<view class="indicators" :aria-label="'第 ' + (index + 1) + ' 页，共 3 页'">
							<view v-for="(item, dot) in slides" :key="item.word" class="dot" :class="{ active: dot === index }"></view>
						</view>
						<view class="next" :class="index === 2 ? 'cta-violet' : 'cta-black'" role="button" tabindex="0"
							@tap="advance(index)" @keydown.enter.prevent="advance(index)">{{ slide.action }}</view>
					</view>
				</view>
			</scroll-view>
		</swiper-item>
	</swiper>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

const slides = [
	{
		theme: 'page-shell--run', word: 'RUN!', badge: '01 / 03 · 校园阳光跑',
		title: '校园阳光跑', subtitle: '每一步都算数',
		description: '精准记录校内 GPS 轨迹与配速节奏，学期体育达标进度一目了然，还有松鼠小明全程陪跑打卡。',
		action: '下一步 · 发现同校搭子 →'
	},
	{
		theme: 'page-shell--social', word: 'BUDDY', badge: '02 / 03 · 同校搭子圈',
		title: '同校实名组局', subtitle: '找到合拍运动搭子',
		description: '夜跑、飞盘、羽毛球、夕阳篮球一键呼朋引伴，本校学生认证守护安全感，告别一个人枯燥打卡。',
		action: '下一步 · 解锁学院热赛 →'
	},
	{
		theme: 'page-shell--event', word: 'MATCH', badge: '03 / 03 · 学院热赛',
		title: '学院热血联赛', subtitle: '为你的学院冲榜',
		description: '一键报名校内足球杯、羽毛球赛与两校联赛，看实时赛况、为学院助威，点亮专属轻玻璃荣誉勋章。',
		action: '立即登录 · 开启运动校园 →'
	}
]
const metrics = [
	{ value: "5'18\"", label: '平均配速' },
	{ value: '28天', label: '连续打卡' },
	{ value: 'TOP 6%', label: '校园活跃' }
]
const avatars = ['/static/avatars/AVT-ME.png', '/static/avatars/AVT-01.png', '/static/avatars/AVT-02.png']
const cups = [
	{ name: '足球杯', detail: '326人助威', emblem: '/static/emblems/EMB-01.png' },
	{ name: '羽毛球赛', detail: '火热报名', emblem: '/static/emblems/EMB-02.png' },
	{ name: '两校联赛', detail: 'NENU×JLU', emblem: '/static/emblems/EMB-04.png' }
]
const step = ref(0)
let openingLogin = false

onLoad((query) => {
	const initial = Number(query?.step)
	if (Number.isInteger(initial) && initial >= 0 && initial < slides.length) step.value = initial
})

function syncStep(event) {
	step.value = event.detail.current
}

function advance(index) {
	if (index === slides.length - 1) openLogin()
	else step.value = index + 1
}

function openLogin() {
	if (openingLogin) return
	openingLogin = true
	uni.redirectTo({ url: '/pages/auth/login', fail: () => { openingLogin = false } })
}
</script>

<style scoped>
.onboarding {
	width: 100%;
	height: 100vh;
	height: 100dvh;
}
.slide-scroll { height: 100%; }
.slide-scroll.page-shell--run {
	--step-accent: var(--ink-primary);
	--word-color: #477730;
	background:
		radial-gradient(ellipse 49% 21% at 25% 8%, #d7fa83, transparent 100%),
		radial-gradient(ellipse 40% 18% at 83% 10%, #cbf6ed, transparent 100%), var(--bg-run);
}
.slide-scroll.page-shell--social {
	--step-accent: var(--social-emerald);
	--word-color: #427951;
	background:
		radial-gradient(ellipse 48% 21% at 26% 9%, #baf5dc, transparent 100%),
		radial-gradient(ellipse 36% 19% at 82% 10%, #e3f9bd, transparent 100%), var(--bg-social);
}
.slide-scroll.page-shell--event {
	--step-accent: var(--event-violet);
	--word-color: #8560e9;
	background:
		radial-gradient(ellipse 46% 21% at 28% 10%, #d5ebff, transparent 100%),
		radial-gradient(ellipse 44% 20% at 79% 11%, #e6ddff, transparent 100%), var(--bg-event);
}
.slide {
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
.slide-header, .row-between, .metrics, .cups, .honors, .score-line, .avatar-stack, .safety-strip, .indicators {
	display: flex;
	align-items: center;
}
.slide-header, .row-between { justify-content: space-between; }
.slide-header { position: relative; }
.slide-word, .kinetic-num {
	font-family: Impact, "Barlow Condensed", "Arial Narrow", sans-serif;
	font-weight: 900;
}
.slide-word {
	top: 158rpx;
	right: 54rpx;
	font-size: 114rpx;
	line-height: 1;
	letter-spacing: -3rpx;
	color: var(--word-color);
	transform: skewX(-5deg) scaleX(.92);
	transform-origin: right;
	opacity: .095;
}
.page-shell--event .slide-word { right: 80rpx; }
.step-pill, .skip, .route-label, .meetup-tag, .join-pill, .spots-left, .live-pill {
	border-radius: var(--radius-pill);
	white-space: nowrap;
}
.step-pill, .skip {
	background: rgba(255, 255, 255, .92);
}
.step-pill {
	padding: 0 24rpx;
	color: var(--step-accent);
	font-size: 23rpx;
	font-weight: 700;
	line-height: 54rpx;
}
.page-shell--social .step-pill { color: #07674c; }
.skip, .last-step {
	color: var(--ink-secondary);
	font-size: 23rpx;
	line-height: 48rpx;
}
.skip { padding: 0 22rpx; }
.showcase {
	position: relative;
	flex: 1;
	display: flex;
	align-items: center;
	padding: 32rpx 0;
}
.preview-card {
	position: relative;
	width: 100%;
	height: 664rpx;
	height: clamp(504rpx, 44vh, 664rpx);
	border: 4rpx solid rgba(255, 255, 255, .98);
	border-radius: 58rpx;
	overflow: hidden;
}
.run-card {
	background: linear-gradient(145deg, rgba(255, 255, 255, .88), #edf9d4 45%, #e3f7bb);
	box-shadow: 0 18rpx 40rpx rgba(45, 69, 28, .08);
}
.run-copy, .night-copy, .metric, .cup, .headline {
	display: flex;
	flex-direction: column;
}
.run-copy {
	position: absolute;
	z-index: 2;
	top: 7%;
	left: 6%;
	align-items: flex-start;
}
.route-label, .join-pill {
	padding: 0 19rpx;
	background: var(--ink-primary);
	color: var(--run-top);
	font-size: 20rpx;
	font-weight: 700;
	line-height: 38rpx;
}
.distance {
	margin-top: 24rpx;
	font-size: 88rpx;
	line-height: 1.06;
	letter-spacing: -3rpx;
	transform: skewX(-5deg);
	transform-origin: left;
}
.qualified {
	margin-top: 12rpx;
	color: #079e42;
	font-size: 24rpx;
	line-height: 34rpx;
}
.run-mascot {
	position: absolute;
	z-index: 1;
	top: 4%;
	right: 1%;
	width: 46%;
	height: 47%;
}
.route {
	position: absolute;
	left: 9.3%;
	right: 8.8%;
	top: 42.6%;
	height: 33.5%;
	filter: drop-shadow(0 3rpx 3rpx rgba(97, 153, 15, .42));
}
/* 轨迹的上下轮廓使用同一个百分比坐标系，端点随卡片一起缩放。 */
.route-line {
	width: 100%;
	height: 100%;
	background: #80cf12;
	clip-path: polygon(
		0 92%, 2% 83%, 5% 73%, 8% 65%, 11% 60%, 15% 56%, 20% 54%, 25% 54%,
		31% 55%, 37% 57%, 43% 58%, 48% 57%, 52% 55%, 56% 51%, 60% 44%,
		63% 36%, 66% 25%, 69% 16%, 72% 9%, 76% 3%, 80% 0, 84% 0, 89% 2%,
		94% 6%, 100% 12%, 100% 17%, 94% 11%, 89% 7%, 84% 5%, 80% 5%, 76% 8%,
		73% 13%, 70% 20%, 67% 29%, 64% 40%, 61% 48%, 57% 55%, 53% 59%,
		48% 62%, 43% 63%, 37% 62%, 31% 60%, 25% 59%, 20% 59%, 15% 61%,
		11% 65%, 8% 71%, 5% 79%, 2% 90%, 0 100%
	);
}
.route::before, .route::after {
	content: "";
	position: absolute;
	z-index: 1;
	width: 26rpx;
	height: 26rpx;
	border: 5rpx solid var(--run-top);
	border-radius: 50%;
	background: var(--ink-primary);
}
.route::before { left: 0; top: 96%; transform: translate(-50%, -50%); }
.route::after { right: 0; top: 14%; transform: translate(50%, -50%); border-color: #fff; background: var(--run-energy); }
.metrics {
	position: absolute;
	right: 30rpx;
	bottom: 28rpx;
	left: 30rpx;
	justify-content: space-between;
	height: 108rpx;
	padding: 0 30rpx;
	border-radius: 36rpx;
	background: rgba(255, 255, 255, .94);
}
.metric { gap: 2rpx; }
.metric:nth-child(2) { text-align: center; }
.metric:last-child { text-align: right; }
.metric-value { font-size: 35rpx; line-height: 1.15; letter-spacing: -1rpx; }
.metric-label, .cup-detail { color: var(--ink-muted); font-size: 19rpx; line-height: 28rpx; }
.buddy-card, .match-card {
	display: flex;
	flex-direction: column;
	padding: 28rpx;
	gap: 24rpx;
}
.buddy-card {
	padding-top: 34rpx;
	background: linear-gradient(146deg, rgba(255, 255, 255, .87), #dbfaec 75%);
}
.meetup {
	padding: 26rpx 30rpx;
	border-radius: 44rpx;
	background: rgba(255, 255, 255, .96);
}
.meetup-tag, .spots-left {
	padding: 0 22rpx;
	font-size: 22rpx;
	font-weight: 750;
	line-height: 52rpx;
}
.meetup-tag { color: #08664e; background: #d4fae8; }
.member-count { color: #009b65; font-size: 24rpx; font-weight: 650; }
.meetup-title {
	display: block;
	margin: 17rpx 0;
	font-size: 28rpx;
	font-weight: 750;
	line-height: 38rpx;
}
.avatar-stack { padding-left: 1rpx; }
.avatar {
	width: 50rpx;
	height: 50rpx;
	border: 3rpx solid #fff;
	border-radius: 50%;
}
.avatar + .avatar { margin-left: -12rpx; }
.join-pill { color: #a4f4d8; line-height: 44rpx; padding: 0 22rpx; }
.night-run {
	min-height: 116rpx;
	padding: 18rpx 30rpx;
	border-radius: 40rpx;
	background: var(--social-dark);
	color: white;
}
.night-title { font-size: 26rpx; font-weight: 700; line-height: 38rpx; }
.night-detail { color: #b5eed9; font-size: 21rpx; line-height: 29rpx; }
.spots-left { padding: 0 18rpx; background: var(--run-top); color: var(--ink-primary); line-height: 46rpx; }
.safety-strip {
	gap: 10rpx;
	min-height: 78rpx;
	padding: 0 30rpx;
	border-radius: 34rpx;
	background: rgba(255, 255, 255, .89);
	font-size: 23rpx;
	font-weight: 550;
}
.verified-seal {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 34rpx;
	height: 34rpx;
	border: 4rpx solid #15172b;
	border-radius: 50%;
}
.verified-seal::after {
	content: "";
	width: 13rpx;
	height: 7rpx;
	border: solid #15172b;
	border-width: 0 0 4rpx 4rpx;
	transform: translateY(-2rpx) rotate(-45deg);
}
.match-card { background: linear-gradient(145deg, rgba(255, 255, 255, .92), #e5dcff 82%); }
.scoreboard {
	position: relative;
	flex: 1.48;
	min-height: 0;
	overflow: hidden;
	border-radius: 42rpx;
	background: var(--event-dark);
}
.pitch, .score-scrim { position: absolute; width: 100%; height: 100%; }
.score-scrim { background: linear-gradient(180deg, rgba(47, 31, 109, .40), rgba(24, 17, 52, .55) 45%, rgba(22, 16, 47, .94)); }
.live-pill {
	position: absolute;
	top: 24rpx;
	left: 24rpx;
	padding: 0 18rpx;
	background: var(--event-neon);
	font-size: 21rpx;
	font-weight: 750;
	line-height: 40rpx;
}
.score-line {
	position: absolute;
	top: 63%;
	width: 100%;
	justify-content: center;
	gap: 14rpx;
	transform: translateY(-50%);
	color: #fff;
	font-size: 23rpx;
	font-weight: 700;
}
.score { margin: 0 10rpx; color: var(--event-neon); font-size: 62rpx; line-height: 1; white-space: nowrap; }
.team-crest { width: 58rpx; height: 58rpx; }
.cups { flex: 1; min-height: 0; align-items: stretch; gap: 18rpx; }
.cup {
	flex: 1;
	min-width: 0;
	align-items: center;
	justify-content: center;
	border-radius: 36rpx;
	background: rgba(255, 255, 255, .95);
}
.cup-crest { width: 76rpx; height: 76rpx; }
.cup-name { margin: 10rpx 0 2rpx; font-size: 23rpx; line-height: 34rpx; font-weight: 750; }
.honors {
	min-height: 64rpx;
	padding: 0 26rpx;
	border-radius: 32rpx;
	background: var(--event-dark);
	color: white;
	font-size: 22rpx;
	font-weight: 650;
}
.honor-prize { color: var(--event-neon); font-size: 20rpx; }
.headline {
	font-size: 52rpx;
	font-weight: 900;
	line-height: 70rpx;
	letter-spacing: -1.5rpx;
}
.description {
	display: block;
	margin-top: 18rpx;
	color: var(--ink-secondary);
	font-size: 26rpx;
	line-height: 40rpx;
}
.indicators { gap: 14rpx; margin: 36rpx 0; }
.dot {
	width: 15rpx;
	height: 14rpx;
	border-radius: 12rpx;
	background: rgba(20, 22, 25, .16);
}
.dot.active { width: 52rpx; background: var(--step-accent); }
.next { height: 96rpx; font-size: 28rpx; }
</style>
