const statusEl = document.querySelector("#status");
const pingBtn = document.querySelector("#ping-btn");

if (pingBtn && statusEl) {
	pingBtn.addEventListener("click", () => {
		const inTauriRuntime = Boolean(window.__TAURI_INTERNALS__);
		statusEl.textContent = inTauriRuntime
			? "Running inside Tauri runtime."
			: "Running in browser preview.";
	});
}
