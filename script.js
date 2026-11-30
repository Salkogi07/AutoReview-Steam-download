// 다운로드 버튼 아래 줄: 최신 릴리스 버전·날짜·크기를 GitHub API에서 받아 표시 (실패하면 그대로 둠)
const REPO = "Salkogi07/AutoReview-Steam-download";

fetch(`https://api.github.com/repos/${REPO}/releases/latest`)
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then((rel) => {
    const date = new Date(rel.published_at).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });
    const app = rel.assets.find((a) => a.name.endsWith("-app.zip"));
    const size = app ? ` · 설치 중 ${Math.round(app.size / 1e6).toLocaleString("ko-KR")}MB 내려받기` : "";
    document.getElementById("dl-facts").textContent = `${rel.tag_name} · ${date} · Windows 10·11${size} · 무료`;
  })
  .catch(() => {});
