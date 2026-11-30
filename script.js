// 탭: 스크롤 위치에 맞춰 현재 탭 표시 / 다운로드: 최신 릴리스 버전·날짜를 GitHub API에서 받아 표시 (실패하면 그대로 둠)
const REPO = "Salkogi07/AutoReview-Steam-download";

const tabs = [...document.querySelectorAll(".tabs a")];
const sections = tabs.map((a) => document.querySelector(a.getAttribute("href")));
const mark = () => {
  const y = window.scrollY + window.innerHeight * 0.35;
  let i = 0;
  sections.forEach((s, k) => { if (s.offsetTop <= y) i = k; });
  tabs.forEach((a, k) => a.setAttribute("aria-current", k === i ? "true" : "false"));
};
window.addEventListener("scroll", mark, { passive: true });
mark();

fetch(`https://api.github.com/repos/${REPO}/releases/latest`)
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then((rel) => {
    const date = new Date(rel.published_at).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });
    const app = rel.assets.find((a) => a.name.endsWith("-app.zip"));
    const mb = app ? `${Math.round(app.size / 1e6).toLocaleString("ko-KR")}MB` : "약 820MB";
    document.querySelector(".facts").textContent =
      `${rel.tag_name} · ${date} · Windows 10·11 · 설치하면서 ${mb} 내려받기 · 무료 · 계정·API 키 필요 없음`;
  })
  .catch(() => {});
