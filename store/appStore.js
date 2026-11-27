import { reactive } from 'vue'

const STORAGE_KEY = 'dazihuo_frontend_state_v26_full23'

const defaultState = {
	auth: {
		loggedIn: false,
		onboarded: false,
		verified: true,
		phone: '138 0431 8866',
		campus: '净月校区',
		college: '体育学院 · 2024级',
		studentId: '2024010826',
		sports: ['校园跑', '极限飞盘', '羽毛球']
	},
	user: {
		name: '林屿',
		level: 'Lv.5 领跑员',
		college: '东北师大 · 2024级 · 已认证校园校友',
		bio: '早六净月湖 5km 长期招募同配速搭子',
		avatar: '/static/avatars/AVT-ME.png',
		todayKm: 3.5,
		todayGoalKm: 5.0,
		totalKm: 142.8,
		semesterGoalKm: 150,
		streakDays: 28,
		runsCount: 42,
		meetupsJoinedCount: 12,
		points: 2480,
		weeklyKcal: 1840,
		activeRankPct: 'Top 6%',
		schoolRankNo: 118,
		checkedInToday: true,
		badges: [
			{ id: 'ICO-11', name: '晨跑星人', icon: '/static/icons_glass/ICO-11.png' },
			{ id: 'ICO-12', name: '百公里', icon: '/static/icons_glass/ICO-12.png' },
			{ id: 'ICO-13', name: '助威官', icon: '/static/icons_glass/ICO-13.png' },
			{ id: 'ICO-14', name: '人气搭子', icon: '/static/icons_glass/ICO-14.png' }
		]
	},
	selectedRouteId: 'rt-lake',
	routes: [
		{
			id: 'rt-lake',
			name: '净月湖畔 · 青春环线',
			dist: '3.2 km',
			meta: '爬升 12m · 塑胶+林荫 · 89人在跑',
			runners: 89,
			tag: '推荐首选',
			category: '湖畔林荫',
			cover: '/static/photos/IMG-02.png'
		},
		{
			id: 'rt-track',
			name: '本部田径场 · 荧光夜跑圈',
			dist: '400m×N',
			meta: '零坡度 · 全程泛光照明 · 124人在跑',
			runners: 124,
			tag: '夜跑友好',
			category: '夜跑照明佳',
			cover: '/static/photos/IMG-07.png'
		},
		{
			id: 'rt-5k',
			name: '南区林荫道 · 晨跑 5K 线',
			dist: '5.0 km',
			meta: '爬升 24m · 绿荫覆盖 85% · 46人在跑',
			runners: 46,
			tag: '进阶打卡',
			category: '5K 进阶',
			cover: '/static/photos/IMG-01.png'
		}
	],
	lastRun: {
		distanceKm: 5.28,
		durationSec: 1658,
		pace: "05'14\"",
		avgHr: 148,
		cadence: 176,
		calories: 342,
		routeName: '净月湖畔 · 校园自由跑',
		timeRange: '07:12 - 07:39',
		qualified: true,
		pb: true,
		splits: [
			{ km: '1km', pace: "5'24\"", pct: 76 },
			{ km: '2km', pace: "5'16\"", pct: 84 },
			{ km: '3km', pace: "5'08\"", pct: 91 },
			{ km: '4km', pace: "4'58\"", pct: 100 },
			{ km: '5km', pace: "5'20\"", pct: 80 }
		]
	},
	health: {
		watchConnected: true,
		vitalityScore: 92,
		steps: 8642,
		stepsGoal: 10000,
		restingHr: 64,
		sleepHours: 7.8,
		deepSleepHours: 2.4,
		activeKcal: 486,
		checkins: [
			{ id: 'hc1', title: '每日饮水 2000ml', sub: '已完成 · 运动补水满分', pts: '+20', done: true },
			{ id: 'hc2', title: '跑后 10 分钟动态拉伸', sub: '缓解肌肉紧张，防拉伤', pts: '+30', done: true },
			{ id: 'hc3', title: '晚间 23:30 前入睡', sub: '保持明早晨跑好状态', pts: '+25', done: false }
		]
	},
	perks: [
		{ id: 'pk1', title: '限定荧光夜跑手环', cost: 300, stock: '剩余 42 件', tint: '#E6FCAD', icon: '/static/icons_glass/ICO-06.png', redeemed: false },
		{ id: 'pk2', title: '体育馆羽毛球 1h 券', cost: 600, stock: '全校通用', tint: '#E0F2FE', icon: '/static/icons_glass/ICO-02.png', redeemed: false },
		{ id: 'pk3', title: '松鼠小明潮玩挂件', cost: 1200, stock: '校园限定款', tint: '#FEF3C7', icon: '/static/icons_glass/ICO-04.png', redeemed: false },
		{ id: 'pk4', title: '冰感运动速干毛巾', cost: 1800, stock: '限量 20 条', tint: '#FCE7F3', icon: '/static/icons_glass/ICO-05.png', redeemed: false }
	],
	events: [
		{
			id: 'evt-soccer-cup',
			date: '05.18',
			weekday: '周六',
			title: '阳光组足球杯 · 决赛',
			fullTitle: '阳光组校园足球杯 · 决赛',
			league: '2026 春季校园足球联赛',
			subtitle: '政法学院 vs 音乐学院 · 19:00',
			venue: '东师本部中心体育场',
			viewers: 342,
			cover: '/static/photos/IMG-03.png',
			emblem: '/static/emblems/EMB-01.png',
			homeTeam: { name: '政法学院', emblem: '/static/emblems/EMB-05.png', score: 2, cheers: 1428 },
			awayTeam: { name: '音乐学院', emblem: '/static/emblems/EMB-06.png', score: 1, cheers: 1196 },
			time: '周五 19:30 · 南区标准草坪球场',
			joined: true,
			participants: 186,
			gallery: ['/static/photos/IMG-09.png', '/static/photos/IMG-10.png'],
			timeline: [
				{ min: "64'", desc: '陆明 · 禁区外远射反超', team: '⚽ 政法' },
				{ min: "51'", desc: '陈子墨 · 门前推射扳平', team: '⚽ 音乐' }
			]
		},
		{
			id: 'evt-art-badminton',
			date: '05.25',
			weekday: '周日',
			title: '美院羽毛球双打公开赛',
			fullTitle: '美院羽毛球双打公开赛',
			league: '2026 校园羽球挑战赛',
			subtitle: '体育馆 2F · 64队',
			venue: '综合体育馆 2F · B区 3 号场',
			viewers: 148,
			cover: '/static/photos/IMG-04.png',
			emblem: '/static/emblems/EMB-02.png',
			time: '周日 14:00 · 综合体育馆 2F',
			joined: true,
			participants: 148
		},
		{
			id: 'evt-inter-league',
			date: '06.01',
			weekday: '周日',
			title: 'NENU×JLU 两校联合联赛',
			fullTitle: 'NENU × JLU 两校联合联赛',
			league: '高校跨校田径接力赛',
			subtitle: '12.5km · 128人',
			venue: '中心田径场',
			viewers: 512,
			cover: '/static/photos/IMG-05.png',
			emblem: '/static/emblems/EMB-04.png',
			time: '下周日 16:30 · 中心田径场',
			joined: false,
			participants: 512
		}
	],
	meetups: [
		{
			id: 'mtp-frisbee',
			title: '周六草坪飞盘社交局',
			shortTitle: '飞盘社交局',
			sport: '飞盘',
			poster: '/static/photos/IMG-06.png',
			titleArt: '/static/typography/TYP-05.png',
			hostName: '阿飞',
			hostCollege: '体育学院',
			hostStats: '已组织 14 场校园局 · 好评率 99%',
			hostAvatar: '/static/avatars/AVT-04.png',
			time: '本周六 05.18 · 15:00 - 17:30',
			shortTime: '周六 15:00',
			location: '东师本部 · 图书馆东侧大草坪',
			distanceText: '距当前位置 480m · 步行 6 分钟',
			joinedCount: 13,
			maxCount: 16,
			wantsCount: 86,
			joined: true,
			liked: false,
			members: ['/static/avatars/AVT-01.png', '/static/avatars/AVT-02.png', '/static/avatars/AVT-03.png', '/static/avatars/AVT-05.png'],
			desc: '零基础友好 · 认识新朋友！提前 10 分钟签到热身，雨天自动顺延。',
			schedule: [
				{ time: '15:00', label: '破冰热身' },
				{ time: '15:30', label: '传接教学' },
				{ time: '16:15', label: '趣味分组赛' }
			]
		},
		{
			id: 'mtp-night-run',
			title: '操场荧光夜跑 5km',
			shortTitle: '操场荧光夜跑',
			sport: '跑步',
			poster: '/static/photos/IMG-07.png',
			titleArt: '/static/typography/TYP-06.png',
			hostName: '星星眼',
			hostCollege: '音乐学院',
			hostStats: '已组织 9 场夜跑局 · 好评率 100%',
			hostAvatar: '/static/avatars/AVT-05.png',
			time: '今晚 19:30 - 20:45',
			shortTime: '今晚 19:30',
			location: '田径场南门 · 400m 塑胶跑道',
			distanceText: '距当前位置 320m · 步行 4 分钟',
			joinedCount: 6,
			maxCount: 10,
			wantsCount: 128,
			joined: true,
			liked: true,
			members: ['/static/avatars/AVT-05.png', '/static/avatars/AVT-ME.png', '/static/avatars/AVT-01.png'],
			desc: '音乐派对 · 荧光手环！配速 6\'00" 轻松聊，跑完一起拉伸。',
			schedule: [
				{ time: '19:30', label: '领取手环热身' },
				{ time: '19:45', label: '5km 分组慢跑' },
				{ time: '20:25', label: '合影拉伸' }
			]
		},
		{
			id: 'mtp-basketball',
			title: '夕阳校园 3v3 约球',
			shortTitle: '夕阳 3v3 约球',
			sport: '篮球',
			poster: '/static/photos/IMG-08.png',
			titleArt: '',
			hostName: '智慧树',
			hostCollege: '体育学院',
			hostStats: '校篮球队成员 · 好评率 98%',
			hostAvatar: '/static/avatars/AVT-02.png',
			time: '明天 17:30 - 19:00',
			shortTime: '明天 17:30',
			location: '北区室外 3 号球场',
			distanceText: '距当前位置 560m',
			joinedCount: 4,
			maxCount: 6,
			wantsCount: 54,
			joined: false,
			liked: false,
			members: ['/static/avatars/AVT-02.png', '/static/avatars/AVT-04.png'],
			desc: '纯娱乐出汗局，不玩脏动作，缺 2 位后卫/锋线搭子。',
			schedule: [
				{ time: '17:30', label: '投篮热身' },
				{ time: '17:45', label: '3v3 轮换对抗' }
			]
		}
	],
	rankings: [
		{ rank: 1, name: '柠檬汽水', college: '美术学院', streak: 15, avatar: '/static/avatars/AVT-01.png', km: 56.2, likes: 68, liked: true },
		{ rank: 2, name: '智慧树', college: '体育学院', streak: 14, avatar: '/static/avatars/AVT-02.png', km: 48.6, likes: 51, liked: false },
		{ rank: 3, name: '阿飞', college: '政法学院', streak: 13, avatar: '/static/avatars/AVT-04.png', km: 44.1, likes: 46, liked: false },
		{ rank: 4, name: '小学生', college: '美术学院', streak: 12, avatar: '/static/avatars/AVT-03.png', km: 39.4, likes: 42, liked: true },
		{ rank: 5, name: '星星眼', college: '音乐学院', streak: 9, avatar: '/static/avatars/AVT-05.png', km: 35.8, likes: 29, liked: false },
		{ rank: 6, name: '陈子墨', college: '信息学院', streak: 7, avatar: '/static/avatars/AVT-02.png', km: 31.2, likes: 18, liked: false },
		{ rank: 7, name: '陆明', college: '政法学院', streak: 6, avatar: '/static/avatars/AVT-04.png', km: 29.6, likes: 15, liked: false }
	],
	collegeRankings: [
		{ rank: 1, name: '体育学院', members: 184, km: 3420.5, emblem: '/static/emblems/EMB-07.png' },
		{ rank: 2, name: '政法学院', members: 162, km: 2986.2, emblem: '/static/emblems/EMB-05.png' },
		{ rank: 3, name: '音乐学院', members: 149, km: 2745.8, emblem: '/static/emblems/EMB-06.png' },
		{ rank: 4, name: '美术学院', members: 138, km: 2510.4, emblem: '/static/emblems/EMB-02.png' }
	],
	inbox: {
		invitePending: true,
		inviteAccepted: false,
		notifications: [
			{ id: 'n1', type: 'chat', title: '周六飞盘社交局 (13人)', sub: '柠檬汽水：我多带了两块新飞盘和冰水！', time: '刚刚', unread: 3, avatar: '/static/avatars/AVT-01.png', targetUrl: '/pages/social/chat' },
			{ id: 'n2', type: 'event', title: '阳光组足球杯 · 决赛开赛提醒', sub: '政法学院 VS 音乐学院 距离开赛还剩 30 分钟', time: '18:30', unread: 1, avatar: '/static/emblems/EMB-01.png', targetUrl: '/pages/events/detail?id=evt-soccer-cup' },
			{ id: 'n3', type: 'like', title: '智慧树 赞了你的 5.20 km 轨迹', sub: '配速 5\'18" 太稳了，明早六点净月湖约跑！', time: '2小时前', unread: 0, avatar: '/static/avatars/AVT-02.png', targetUrl: '/pages/run/summary' },
			{ id: 'n4', type: 'system', title: '解锁新荣誉「百公里达成」', sub: '你的学期累计跑量已突破 142.8 km，快去查看', time: '昨天', unread: 0, avatar: '/static/icons_glass/ICO-12.png', targetUrl: '/pages/profile/index' }
		]
	},
	chatMessages: [
		{ id: 'm0', kind: 'system', text: '林屿 已通过同校认证并加入本局小队' },
		{ id: 'm1', kind: 'other', sender: '阿飞', role: '局主', avatar: '/static/avatars/AVT-04.png', text: '欢迎新搭子！新手完全不用怕，现场前 15 分钟一起热身教正反手接盘。' },
		{ id: 'm2', kind: 'other', sender: '柠檬汽水', role: '', avatar: '/static/avatars/AVT-01.png', text: '我多带了两块比赛级飞盘和一箱冰镇电解质水，大家轻装来就行！' },
		{ id: 'm3', kind: 'me', sender: '林屿', avatar: '/static/avatars/AVT-ME.png', text: '太棒啦！我刚跑完 5km，周六下午准时大草坪东入口见！' },
		{ id: 'm4', kind: 'location', sender: '阿飞', avatar: '/static/avatars/AVT-04.png', title: '集合定位 · 净月大草坪东口', sub: '距你当前位置 420m · 点击路线导航' }
	],
	settings: {
		campusOnlyTrack: true,
		voicePaceGuide: true,
		pushEnabled: true,
		cacheSize: '24.6 MB'
	}
}

function loadInitialState() {
	try {
		const saved = uni.getStorageSync(STORAGE_KEY)
		if (saved && typeof saved === 'object') {
			return Object.assign(JSON.parse(JSON.stringify(defaultState)), saved)
		}
	} catch (e) {}
	return JSON.parse(JSON.stringify(defaultState))
}

export const appStore = reactive(loadInitialState())

export function persistStore() {
	try {
		uni.setStorageSync(STORAGE_KEY, JSON.parse(JSON.stringify(appStore)))
	} catch (e) {}
}

export function completeLogin(phone) {
	appStore.auth.loggedIn = true
	if (phone) appStore.auth.phone = phone
	persistStore()
}

export function completeVerify({ campus, college, studentId, sports }) {
	appStore.auth.verified = true
	appStore.auth.onboarded = true
	if (campus) appStore.auth.campus = campus
	if (college) appStore.auth.college = college
	if (studentId) appStore.auth.studentId = studentId
	if (sports && sports.length) appStore.auth.sports = [...sports]
	persistStore()
}

export function logoutAccount() {
	appStore.auth.loggedIn = false
	persistStore()
}

export function toggleJoinEvent(eventId) {
	const item = appStore.events.find((e) => e.id === eventId)
	if (!item) return
	item.joined = !item.joined
	item.participants += item.joined ? 1 : -1
	persistStore()
}

export function cheerEventTeam(eventId, side) {
	const item = appStore.events.find((e) => e.id === eventId)
	if (!item || !item.homeTeam) return
	if (side === 'home') item.homeTeam.cheers += 1
	else item.awayTeam.cheers += 1
	persistStore()
}

export function toggleJoinMeetup(meetupId) {
	const item = appStore.meetups.find((m) => m.id === meetupId)
	if (!item) return
	item.joined = !item.joined
	item.joinedCount += item.joined ? 1 : -1
	persistStore()
}

export function createMeetup(payload) {
	const newItem = {
		id: 'mtp-' + Date.now(),
		title: payload.title || '今晚 19:30 田径场轻松 5km',
		shortTitle: (payload.title || '田径场夜跑').slice(0, 8),
		sport: payload.sport || '跑步',
		poster: payload.poster || '/static/photos/IMG-07.png',
		titleArt: '',
		hostName: appStore.user.name,
		hostCollege: appStore.auth.college,
		hostStats: '实名认证校友 · 刚发起新组局',
		hostAvatar: appStore.user.avatar,
		time: payload.time || '今晚 19:30',
		shortTime: payload.time || '今晚 19:30',
		location: payload.location || '净月田径场南门',
		distanceText: '距当前位置 260m',
		joinedCount: 1,
		maxCount: Number(payload.maxCount) || 4,
		wantsCount: 1,
		joined: true,
		liked: false,
		members: [appStore.user.avatar],
		desc: payload.desc || '欢迎同校运动搭子加入，轻松出汗不内卷！',
		schedule: [{ time: payload.time || '19:30', label: '准时集合热身开练' }]
	}
	appStore.meetups.unshift(newItem)
	appStore.user.meetupsJoinedCount += 1
	persistStore()
	return newItem
}

export function finishRunSession({ distanceKm, durationSec, pace, calories }) {
	const km = Number(distanceKm.toFixed(2))
	appStore.lastRun = {
		...appStore.lastRun,
		distanceKm: km,
		durationSec,
		pace,
		calories,
		qualified: km >= 2,
		timeRange: '刚刚完成'
	}
	appStore.user.todayKm = Number((appStore.user.todayKm + km).toFixed(2))
	appStore.user.totalKm = Number((appStore.user.totalKm + km).toFixed(1))
	appStore.user.runsCount += 1
	appStore.user.points += 45
	persistStore()
}

export function toggleHealthCheckin(id) {
	const item = appStore.health.checkins.find((c) => c.id === id)
	if (!item) return
	item.done = !item.done
	persistStore()
}

export function redeemPerk(id) {
	const item = appStore.perks.find((p) => p.id === id)
	if (!item) return { ok: false, msg: '未找到该好礼' }
	if (item.redeemed) return { ok: false, msg: '已兑换过该好礼' }
	if (appStore.user.points < item.cost) return { ok: false, msg: '阳光积分不足' }
	appStore.user.points -= item.cost
	item.redeemed = true
	persistStore()
	return { ok: true, msg: `成功兑换「${item.title}」` }
}

export function markAllNotificationsRead() {
	appStore.inbox.notifications.forEach((n) => { n.unread = 0 })
	persistStore()
}

export function respondInvite(accept) {
	appStore.inbox.invitePending = false
	appStore.inbox.inviteAccepted = accept
	persistStore()
}

export function sendChatMessage(text) {
	if (!text || !text.trim()) return
	appStore.chatMessages.push({
		id: 'm-' + Date.now(),
		kind: 'me',
		sender: appStore.user.name,
		avatar: appStore.user.avatar,
		text: text.trim()
	})
	persistStore()
}
