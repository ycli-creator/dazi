<script>
export default {
	onLaunch() {
		console.log('搭伙 · 运动校园 v2.6 Launch')
	},
	onShow() {},
	onHide() {}
}
</script>

<style>
@import "./styles/tokens.css";

page {
	font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
	color: var(--ink-primary);
	background-color: var(--bg-run);
	box-sizing: border-box;
	-webkit-font-smoothing: antialiased;
}

view, text, scroll-view, image, input, textarea, button {
	box-sizing: border-box;
}

button::after {
	border: none;
}
</style>
