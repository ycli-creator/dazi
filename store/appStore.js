import { reactive } from 'vue'

const STORAGE_KEY = 'dazihuo_frontend_state_v26'

const defaultState = {
	user: {
		name: '林屿',
		college: '体育学院 · 2024级',
		avatar: '/static/avatars/AVT-ME.png',
		totalKm: 128.6,
		semesterGoalKm: 160,
		runsCount: 42,
		buddiesCount: 19,
		badges: [
			{ id: 'ICO-11', name: '晨跑星人', icon: '/static/icons_glass/ICO-11.png' },
			{ id: 'ICO-12', name: '百公里达成', icon: '/static/icons_glass/ICO-12.png' },
			{ id: 'ICO-13', name: '足球杯助威官', icon: '/static/icons_glass/ICO-13.png' },
			{ id: 'ICO-14', name: '人气好搭子', icon: '/static/icons_glass/ICO-14.png' }
		]
	},
	lastRun: {
		distanceKm: 5.24,
		durationSec: 1712,
		pace: "5'26\"",
		calories: 348,
		routeName: '净月湖畔青春环线',
		qualified: true,
		dateText: '今天 07:15'
	},
	events: [
		{
			id: 'evt-soccer-cup',
			title: '2026 阳光组校园足球杯',
			subtitle: '政法学院 VS 音乐学院 · 夜场小组赛',
			cover: '/static/photos/IMG-03.png',
			emblem: '/static/emblems/EMB-01.png',
			homeTeam: { name: '政法学院', emblem: '/static/emblems/EMB-05.png', score: 2 },
			awayTeam: { name: '音乐学院', emblem: '/static/emblems/EMB-06.png', score: 1 },
			time: '周五 19:30 · 南区标准草坪球场',
			joined: false,
			participants: 326,
			gallery: ['/static/photos/IMG-09.png', '/static/photos/IMG-10.png']
		},
		{
			id: 'evt-art-badminton',
			title: '美院羽毛球公开赛',
			subtitle: '混双 / 单打报名火热进行中',
			cover: '/static/photos/IMG-04.png',
			emblem: '/static/emblems/EMB-02.png',
			time: '周六 14:00 · 综合体育馆',
			joined: true,
			participants: 148
		},
		{
			id: 'evt-inter-league',
			title: 'NENU × JLU 两校联合联赛',
			subtitle: '高校田径接力 & 5000 米邀请赛',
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
			title: '飞盘社交局',
			sport: '飞盘',
			poster: '/static/photos/IMG-06.png',
			titleArt: '/static/typography/TYP-05.png',
			hostName: '阿飞',
			hostAvatar: '/static/avatars/AVT-04.png',
			time: '本周六 16:00',
			location: '净月大草坪东侧',
			joinedCount: 9,
			maxCount: 12,
			joined: false,
			members: ['/static/avatars/AVT-04.png', '/static/avatars/AVT-01.png', '/static/avatars/AVT-03.png'],
			desc: '新手超级友好！现场教正反手传盘，带水即可，一起追着夕阳跑。'
		},
		{
			id: 'mtp-night-run',
			title: '操场荧光夜跑',
			sport: '跑步',
			poster: '/static/photos/IMG-07.png',
			titleArt: '/static/typography/TYP-06.png',
			hostName: '星星眼',
			hostAvatar: '/static/avatars/AVT-05.png',
			time: '今晚 20:30',
			location: '本部塑胶跑道 400m',
			joinedCount: 6,
			maxCount: 10,
			joined: true,
			members: ['/static/avatars/AVT-05.png', '/static/avatars/AVT-ME.png', '/static/avatars/AVT-01.png'],
			desc: '配速 600 养生慢跑 5 公里，每人发一条荧光绿手环，跑完一起拉伸。'
		},
		{
			id: 'mtp-basketball',
			title: '夕阳校园 3v3 约球',
			sport: '篮球',
			poster: '/static/photos/IMG-08.png',
			titleArt: '',
			hostName: '智慧树',
			hostAvatar: '/static/avatars/AVT-02.png',
			time: '明天 17:30',
			location: '北区室外 3 号球场',
			joinedCount: 4,
			maxCount: 6,
			joined: false,
			members: ['/static/avatars/AVT-02.png', '/static/avatars/AVT-04.png'],
			desc: '纯娱乐出汗局，不玩脏动作，缺 2 位后卫/锋线搭子。'
		}
	],
	rankings: [
		{ rank: 1, name: '柠檬汽水', college: '外国语学院', avatar: '/static/avatars/AVT-01.png', km: 164.2 },
		{ rank: 2, name: '智慧树', college: '体育学院', avatar: '/static/avatars/AVT-02.png', km: 149.8 },
		{ rank: 3, name: '林屿', college: '体育学院', avatar: '/static/avatars/AVT-ME.png', km: 128.6, isMe: true },
		{ rank: 4, name: '小学生', college: '美术学院', avatar: '/static/avatars/AVT-03.png', km: 112.4 },
		{ rank: 5, name: '阿飞', college: '信息科学与技术学院', avatar: '/static/avatars/AVT-04.png', km: 98.5 },
		{ rank: 6, name: '星星眼', college: '文学院', avatar: '/static/avatars/AVT-05.png', km: 87.3 }
	]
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

export function toggleJoinEvent(eventId) {
	const item = appStore.events.find((e) => e.id === eventId)
	if (!item) return
	item.joined = !item.joined
	item.participants += item.joined ? 1 : -1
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
		title: payload.title || '操场轻松慢跑局',
		sport: payload.sport || '跑步',
		poster: payload.poster || '/static/photos/IMG-07.png',
		titleArt: '',
		hostName: appStore.user.name,
		hostAvatar: appStore.user.avatar,
		time: payload.time || '今晚 20:00',
		location: payload.location || '南区塑胶跑道',
		joinedCount: 1,
		maxCount: Number(payload.maxCount) || 6,
		joined: true,
		members: [appStore.user.avatar],
		desc: payload.desc || '欢迎同校运动搭子加入，轻松出汗不内卷！'
	}
	appStore.meetups.unshift(newItem)
	persistStore()
	return newItem
}

export function finishRunSession({ distanceKm, durationSec, pace, calories }) {
	appStore.lastRun = {
		distanceKm: Number(distanceKm.toFixed(2)),
		durationSec,
		pace,
		calories,
		routeName: '净月湖畔青春环线',
		qualified: distanceKm >= 2,
		dateText: '刚刚完成'
	}
	appStore.user.totalKm = Number((appStore.user.totalKm + distanceKm).toFixed(1))
	appStore.user.runsCount += 1
	persistStore()
}
