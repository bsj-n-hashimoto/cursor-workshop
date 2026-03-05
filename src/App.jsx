import { useState } from "react";

/* ============================================================
   PAGE SELECTOR
   ============================================================ */
export default function App() {
  const [page, setPage] = useState("slides");
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Global Nav */}
      <nav className="bg-gray-900 border-b border-gray-800 px-4 py-2 flex items-center gap-2 sticky top-0 z-50">
        <span className="text-white font-bold text-sm mr-4">🚀 Cursor × MCP 勉強会</span>
        {[
          { key: "slides", label: "📊 スライド" },
          { key: "quiz", label: "📝 理解度チェック" },
          { key: "roadmap", label: "🗺️ ロードマップ" },
        ].map((p) => (
          <button
            key={p.key}
            onClick={() => setPage(p.key)}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
              page === p.key
                ? "bg-blue-600 text-white"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {p.label}
          </button>
        ))}
      </nav>

      {page === "slides" && <Slides />}
      {page === "quiz" && <Quiz />}
      {page === "roadmap" && <Roadmap />}
    </div>
  );
}

/* ============================================================
   SLIDES
   ============================================================ */
const slidesData = [
  {
    section: "cover",
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center px-8">
        <div className="text-6xl mb-6">🚀</div>
        <h1 className="text-5xl font-bold text-white mb-4 leading-tight">Cursor × MCP 入門</h1>
        <p className="text-xl text-blue-200 mb-2">ディレクターのための AI ツール活用ガイド</p>
        <p className="text-lg text-blue-300 mt-6">〜 仕様作成・工数見積もりを AI で加速する 〜</p>
        <div className="mt-12 text-sm text-blue-400">60分 ｜ スライド＋デモ</div>
      </div>
    ),
  },
  {
    section: "intro",
    content: (
      <div className="flex flex-col h-full px-12 py-8">
        <h2 className="text-3xl font-bold text-white mb-8">📋 今日のアジェンダ</h2>
        <div className="flex-1 flex flex-col justify-center space-y-4">
          {[
            { time: "10分", icon: "📖", title: "Part 1：Cursor とは何か？", desc: "基礎知識と全体像" },
            { time: "10分", icon: "🔌", title: "Part 2：MCP とは何か？", desc: "外部ツール連携の仕組み" },
            { time: "10分", icon: "🎯", title: "Part 3：ディレクター業務での活用", desc: "仕様作成・工数見積もりのワークフロー" },
            { time: "25分", icon: "🖥️", title: "Part 4：デモ", desc: "Notion / Confluence 連携を実演で見る" },
            { time: "5分", icon: "❓", title: "Part 5：Q&A・まとめ", desc: "" },
          ].map((item, i) => (
            <div key={i} className="flex items-center bg-white/10 rounded-xl p-4 gap-4">
              <span className="text-3xl">{item.icon}</span>
              <div className="flex-1">
                <div className="text-white font-semibold text-lg">{item.title}</div>
                {item.desc && <div className="text-blue-200 text-sm">{item.desc}</div>}
              </div>
              <span className="text-blue-300 text-sm font-mono bg-blue-900/50 px-3 py-1 rounded-full">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    section: "part1",
    content: (
      <div className="flex flex-col h-full px-12 py-8">
        <div className="text-sm text-blue-400 mb-2">Part 1</div>
        <h2 className="text-4xl font-bold text-white mb-8">Cursor とは？</h2>
        <div className="flex-1 flex flex-col justify-center">
          <div className="bg-white/10 rounded-2xl p-8 mb-6">
            <p className="text-xl text-white leading-relaxed">
              <span className="text-yellow-300 font-bold">AI がネイティブに組み込まれたコードエディタ</span>です。<br />
              Visual Studio Code（VS Code）をベースに作られており、<br />
              AI がプロジェクト全体を理解した上で提案・編集を行います。
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-2">
            {[
              { icon: "🧠", title: "AI ファースト", desc: "ChatGPT のような対話が\nエディタ内で可能" },
              { icon: "📂", title: "プロジェクト全体を理解", desc: "1ファイルだけでなく\n全体の文脈を把握" },
              { icon: "🔗", title: "外部ツール連携", desc: "MCP で Notion や\nConfluence と接続" },
            ].map((c, i) => (
              <div key={i} className="bg-blue-800/50 rounded-xl p-5 text-center">
                <div className="text-3xl mb-2">{c.icon}</div>
                <div className="text-white font-semibold mb-1">{c.title}</div>
                <div className="text-blue-200 text-sm whitespace-pre-line">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    section: "part1",
    content: (
      <div className="flex flex-col h-full px-12 py-8">
        <div className="text-sm text-blue-400 mb-2">Part 1</div>
        <h2 className="text-3xl font-bold text-white mb-6">ChatGPT との違い</h2>
        <div className="flex-1 flex flex-col justify-center">
          <div className="overflow-hidden rounded-2xl">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-blue-800">
                  <th className="p-4 text-blue-200 font-semibold"></th>
                  <th className="p-4 text-blue-200 font-semibold text-center">ChatGPT</th>
                  <th className="p-4 text-yellow-300 font-semibold text-center">Cursor</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["使い方", "ブラウザで対話", "エディタ内で対話＋実行"],
                  ["文脈理解", "貼り付けたテキストのみ", "プロジェクト全体を自動で把握"],
                  ["ファイル操作", "できない", "直接ファイルを編集・作成"],
                  ["外部連携", "限定的（プラグイン）", "MCP で Notion, Confluence 等"],
                  ["主な用途", "汎用的な質問・相談", "コード＋ドキュメント生成・編集"],
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white/5" : "bg-white/10"}>
                    <td className="p-4 text-white font-semibold">{row[0]}</td>
                    <td className="p-4 text-blue-200 text-center">{row[1]}</td>
                    <td className="p-4 text-yellow-200 text-center">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-yellow-900/30 border border-yellow-500/30 rounded-xl p-4">
            <p className="text-yellow-200 text-sm">
              💡 <span className="font-semibold">ポイント：</span>ChatGPT は「相談相手」、Cursor は「一緒に作業する AI アシスタント」
            </p>
          </div>
        </div>
      </div>
    ),
  },
  {
    section: "part2",
    content: (
      <div className="flex flex-col h-full px-12 py-8">
        <div className="text-sm text-green-400 mb-2">Part 2</div>
        <h2 className="text-4xl font-bold text-white mb-8">MCP とは？</h2>
        <div className="flex-1 flex flex-col justify-center">
          <div className="bg-white/10 rounded-2xl p-8 mb-6">
            <p className="text-xl text-white leading-relaxed">
              <span className="text-green-300 font-bold">Model Context Protocol</span>（MCP）は、<br />
              AI ツールと外部サービスをつなぐための<span className="text-green-300 font-bold">共通規格</span>です。
            </p>
          </div>
          <div className="bg-gray-900/60 rounded-2xl p-6">
            <p className="text-blue-200 text-center mb-4 text-sm font-semibold">イメージ：USB のようなもの</p>
            <div className="flex items-center justify-center gap-3">
              <div className="bg-blue-700 rounded-xl px-5 py-4 text-center">
                <div className="text-2xl mb-1">💻</div>
                <div className="text-white text-sm font-semibold">Cursor</div>
                <div className="text-blue-300 text-xs">（AI エディタ）</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-yellow-400 text-2xl">⇄</div>
                <div className="bg-yellow-600/40 rounded px-3 py-1 text-yellow-200 text-xs font-bold">MCP</div>
              </div>
              <div className="flex flex-col gap-2">
                {["📝 Notion", "📘 Confluence", "📋 Jira / Slack 等"].map((t, i) => (
                  <div key={i} className="bg-gray-700 rounded-lg px-4 py-2 text-white text-sm flex items-center gap-2">
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-5 bg-green-900/30 border border-green-500/30 rounded-xl p-4">
            <p className="text-green-200 text-sm">💡 Anthropic 社が2024年11月に発表。Notion, Atlassian, Stripe など主要サービスが対応済み</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    section: "part2",
    content: (
      <div className="flex flex-col h-full px-12 py-8">
        <div className="text-sm text-green-400 mb-2">Part 2</div>
        <h2 className="text-3xl font-bold text-white mb-6">MCP で何ができるのか？</h2>
        <div className="flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-2 gap-5">
            {[
              { icon: "📝", title: "Notion 連携", items: ["ページを検索・取得", "既存ドキュメントを AI の文脈として活用", "新しいページを自動作成", "PRD やテックスペックの生成"] },
              { icon: "📘", title: "Confluence 連携", items: ["ページの検索・閲覧", "既存の仕様書をもとに AI に指示", "新しいページの作成・更新", "Jira チケットとの横断検索"] },
            ].map((s, i) => (
              <div key={i} className="bg-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{s.icon}</span>
                  <h3 className="text-white font-bold text-lg">{s.title}</h3>
                </div>
                <ul className="space-y-2 text-blue-200 text-sm">
                  {s.items.map((t, j) => (<li key={j}>• {t}</li>))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-gray-900/60 rounded-2xl p-6">
            <h4 className="text-white font-bold mb-3">ディレクター目線でのメリット</h4>
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: "⏱️", title: "コピペ不要", desc: "ツール間の転記作業がゼロに" },
                { icon: "🔄", title: "常に最新データ", desc: "AI がリアルタイムでアクセス" },
                { icon: "🗣️", title: "自然言語で操作", desc: "「〇〇のページを探して」でOK" },
              ].map((m, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl mb-1">{m.icon}</div>
                  <div className="text-green-300 text-sm font-semibold">{m.title}</div>
                  <div className="text-blue-300 text-xs">{m.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    section: "part3",
    content: (
      <div className="flex flex-col h-full px-12 py-8">
        <div className="text-sm text-purple-400 mb-2">Part 3</div>
        <h2 className="text-3xl font-bold text-white mb-6">活用例①：仕様書を自動作成する</h2>
        <div className="flex-1 flex flex-col justify-center">
          <div className="space-y-3">
            {[
              { step: "1", title: "Notion の既存ドキュメントを参照", desc: "「Notion の『Q3企画案』ページを読み込んで」", icon: "📥" },
              { step: "2", title: "AI に仕様書の叩きを依頼", desc: "「この企画をもとに機能仕様書を作成して」", icon: "🤖" },
              { step: "3", title: "生成された仕様書をレビュー", desc: "エディタ上で確認・修正", icon: "👀" },
              { step: "4", title: "Confluence に書き出し", desc: "「これを Confluence の『仕様書』スペースに保存して」", icon: "📤" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/10 rounded-xl p-4">
                <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-lg shrink-0">{item.step}</div>
                <div className="text-2xl">{item.icon}</div>
                <div className="flex-1">
                  <div className="text-white font-semibold">{item.title}</div>
                  <div className="text-purple-200 text-sm font-mono bg-purple-900/40 rounded px-2 py-1 mt-1 inline-block">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 bg-purple-900/30 border border-purple-500/30 rounded-xl p-4">
            <p className="text-purple-200 text-sm">💡 従来30〜60分かかっていた仕様書の初稿作成が、5〜10分に短縮できます</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    section: "part3",
    content: (
      <div className="flex flex-col h-full px-12 py-8">
        <div className="text-sm text-purple-400 mb-2">Part 3</div>
        <h2 className="text-3xl font-bold text-white mb-6">活用例②：工数見積もりを AI で作る</h2>
        <div className="flex-1 flex flex-col justify-center">
          <div className="space-y-3">
            {[
              { step: "1", title: "仕様書を読み込み", desc: "「Confluence の機能仕様書を参照して」", icon: "📖" },
              { step: "2", title: "タスク分解を依頼", desc: "「この機能をタスクに分解して、各タスクの工数を見積もって」", icon: "📊" },
              { step: "3", title: "過去実績と照合", desc: "「Notion の『過去プロジェクト工数実績』も参考にして」", icon: "🔍" },
              { step: "4", title: "見積もり表を出力", desc: "マークダウン形式やスプレッドシート形式で出力", icon: "📋" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/10 rounded-xl p-4">
                <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-lg shrink-0">{item.step}</div>
                <div className="text-2xl">{item.icon}</div>
                <div className="flex-1">
                  <div className="text-white font-semibold">{item.title}</div>
                  <div className="text-purple-200 text-sm font-mono bg-purple-900/40 rounded px-2 py-1 mt-1 inline-block">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 bg-yellow-900/30 border border-yellow-500/30 rounded-xl p-4">
            <p className="text-yellow-200 text-sm">⚠️ AI の見積もりはあくまで「叩き台」です。エンジニアとの擦り合わせは必ず行いましょう</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    section: "part4",
    content: (
      <div className="flex flex-col h-full px-12 py-8">
        <div className="text-sm text-orange-400 mb-2">Part 4</div>
        <h2 className="text-4xl font-bold text-white mb-6">デモ：これから実演します</h2>
        <div className="flex-1 flex flex-col justify-center">
          <div className="bg-white/5 rounded-2xl p-6 mb-5 border border-orange-500/20">
            <p className="text-orange-200 text-center text-sm mb-1">📺 ここからは画面を見ながら進めます</p>
            <p className="text-blue-300 text-center text-xs">操作はファシリテーターが行います。質問はいつでもどうぞ！</p>
          </div>
          <div className="space-y-4">
            {[
              { num: "Demo 1", title: "Cursor の基本画面を見てみる", desc: "エディタの見た目、AI チャット欄、MCP サーバーの接続状態", time: "5分" },
              { num: "Demo 2", title: "Notion からドキュメントを取得", desc: "自然言語で Notion を検索し、内容を要約させる", time: "5分" },
              { num: "Demo 3", title: "仕様書のドラフトを生成", desc: "取得した企画案をもとに、機能仕様書の叩きを作る", time: "7分" },
              { num: "Demo 4", title: "工数見積もりを生成", desc: "仕様書からタスク分解→工数見積もりテーブルを出力", time: "5分" },
              { num: "Demo 5", title: "Confluence に書き出し", desc: "生成した仕様書を Confluence ページとして保存", time: "3分" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/10 rounded-xl p-4">
                <div className="bg-orange-600 rounded-lg px-3 py-1 text-white text-xs font-bold shrink-0 w-16 text-center">{item.num}</div>
                <div className="flex-1">
                  <div className="text-white font-semibold">{item.title}</div>
                  <div className="text-blue-200 text-sm">{item.desc}</div>
                </div>
                <span className="text-orange-300 text-sm font-mono bg-orange-900/40 px-3 py-1 rounded-full shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    section: "part4",
    content: (
      <div className="flex flex-col h-full px-12 py-8">
        <div className="text-sm text-orange-400 mb-2">Part 4 — Demo 1</div>
        <h2 className="text-3xl font-bold text-white mb-6">Cursor の基本画面</h2>
        <div className="flex-1 flex flex-col justify-center">
          <div className="bg-gray-900/80 rounded-2xl p-6 border border-gray-700">
            <p className="text-blue-300 text-xs mb-4 text-center">▼ 実演時のポイント（ここから Cursor の画面に切り替え）</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { color: "blue", title: "① エディタ画面", desc: "VS Code とほぼ同じ見た目。ファイルツリー、タブ、ターミナル" },
                { color: "green", title: "② AI チャット欄", desc: "右側パネル。ChatGPT のように自然言語で指示を出す場所" },
                { color: "yellow", title: "③ Agent モード", desc: "AI が自律的にファイル編集・ツール操作を行うモード。今日のデモの主役" },
                { color: "purple", title: "④ MCP サーバー設定", desc: "Settings → Features → MCP で接続状況を確認。緑＝接続中" },
              ].map((p, i) => (
                <div key={i} className={`bg-white/5 rounded-xl p-4 border-l-4 border-${p.color}-500`}>
                  <h4 className={`text-${p.color}-300 font-bold text-sm mb-2`}>{p.title}</h4>
                  <p className="text-blue-200 text-xs">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-5 bg-orange-900/30 border border-orange-500/30 rounded-xl p-4">
            <p className="text-orange-200 text-sm">🎤 「見た目は VS Code と同じです。違いは右側の AI チャット欄と、MCP という外部ツール連携機能です」</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    section: "part4",
    content: (
      <div className="flex flex-col h-full px-12 py-8">
        <div className="text-sm text-orange-400 mb-2">Part 4 — Demo 2</div>
        <h2 className="text-3xl font-bold text-white mb-6">Notion からドキュメントを取得</h2>
        <div className="flex-1 flex flex-col justify-center">
          <div className="bg-gray-900/80 rounded-2xl p-6 border border-gray-700 mb-5">
            <p className="text-blue-300 text-xs mb-3 text-center">▼ 実演時の操作手順</p>
            <div className="space-y-3">
              {[
                { n: "1", content: <><p className="text-white text-sm font-semibold">AI チャット欄に以下を入力</p><div className="bg-black/50 rounded-lg p-3 mt-1 font-mono text-green-300 text-sm">Notion で「Q3企画案」を検索して、内容を要約して</div></> },
                { n: "2", content: <p className="text-white text-sm">AI が MCP 経由で Notion に接続 → ページを検索 → 内容を取得</p> },
                { n: "3", content: <p className="text-white text-sm">要約結果がチャット欄に表示される</p> },
              ].map((s, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="bg-orange-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">{s.n}</span>
                  <div>{s.content}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-green-900/30 border border-green-500/30 rounded-xl p-4">
            <p className="text-green-200 text-sm">🎤 「Notion にブラウザで行く必要がありません。AI が直接アクセスして、中身を読んで要約してくれます」</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    section: "part4",
    content: (
      <div className="flex flex-col h-full px-12 py-8">
        <div className="text-sm text-orange-400 mb-2">Part 4 — Demo 3 & 4</div>
        <h2 className="text-3xl font-bold text-white mb-6">仕様書 → 工数見積もりを生成</h2>
        <div className="flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-2 gap-5">
            <div className="bg-gray-900/80 rounded-2xl p-5 border border-gray-700">
              <h4 className="text-orange-300 font-bold mb-3">Demo 3：仕様書ドラフト</h4>
              <div className="bg-black/50 rounded-lg p-3 font-mono text-green-300 text-xs mb-3">
                この企画をもとに機能仕様書を<br />作成して。以下を含めて：<br />・機能一覧<br />・画面遷移<br />・API エンドポイント一覧
              </div>
              <p className="text-blue-200 text-xs">→ Markdown 形式で仕様書が生成される</p>
            </div>
            <div className="bg-gray-900/80 rounded-2xl p-5 border border-gray-700">
              <h4 className="text-orange-300 font-bold mb-3">Demo 4：工数見積もり</h4>
              <div className="bg-black/50 rounded-lg p-3 font-mono text-green-300 text-xs mb-3">
                この仕様書をもとに<br />タスク分解と工数見積もりを<br />テーブル形式で作成して。<br />単位は人日で
              </div>
              <p className="text-blue-200 text-xs">→ タスク名 / 担当 / 工数 のテーブルが出力</p>
            </div>
          </div>
          <div className="mt-5 bg-yellow-900/30 border border-yellow-500/30 rounded-xl p-4">
            <p className="text-yellow-200 text-sm">🎤 「前の会話の文脈を覚えているので "この企画" "この仕様書" だけで通じます」</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    section: "part4",
    content: (
      <div className="flex flex-col h-full px-12 py-8">
        <div className="text-sm text-orange-400 mb-2">Part 4 — Demo 5</div>
        <h2 className="text-3xl font-bold text-white mb-6">Confluence に書き出し</h2>
        <div className="flex-1 flex flex-col justify-center">
          <div className="bg-gray-900/80 rounded-2xl p-6 border border-gray-700 mb-5">
            <p className="text-blue-300 text-xs mb-3 text-center">▼ 実演時の操作手順</p>
            <div className="space-y-3">
              {[
                { n: "1", content: <><p className="text-white text-sm font-semibold">AI チャット欄に入力</p><div className="bg-black/50 rounded-lg p-3 mt-1 font-mono text-green-300 text-sm">この仕様書を Confluence の「プロジェクト仕様書」スペースに新規ページとして作成して</div></> },
                { n: "2", content: <p className="text-white text-sm">AI が Atlassian MCP 経由で Confluence にページを作成</p> },
                { n: "3", content: <p className="text-white text-sm">Confluence を開くと、ページが作成されていることを確認</p> },
              ].map((s, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="bg-orange-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">{s.n}</span>
                  <div>{s.content}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-green-900/30 border border-green-500/30 rounded-xl p-4">
            <p className="text-green-200 text-sm">🎤 「Notion → AI が仕様書作成 → Confluence に保存。全部 Cursor の中で完結しました」</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    section: "part5",
    content: (
      <div className="flex flex-col h-full px-12 py-8">
        <div className="text-sm text-pink-400 mb-2">Part 5</div>
        <h2 className="text-3xl font-bold text-white mb-6">上手に使うコツ</h2>
        <div className="flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-2 gap-5">
            {[
              { icon: "🎯", title: "具体的に指示する", bad: "✗ 「仕様書を書いて」", good: "✓ 「ユーザー登録機能の仕様書を、画面仕様・API仕様・DB設計を含めて作成して」" },
              { icon: "📐", title: "出力フォーマットを指定する", bad: "✗ 「見積もりして」", good: "✓ 「タスク名・担当・工数（人日）・備考のテーブル形式で」" },
              { icon: "🔄", title: "段階的に進める", desc: "一度に全部頼まず、①概要→②詳細→③見積もり のようにステップを分けると精度が上がります" },
              { icon: "👀", title: "必ずレビューする", desc: "AI の出力は「叩き台」として扱い、ドメイン知識を持つ人間が必ず確認・修正しましょう" },
            ].map((c, i) => (
              <div key={i} className="bg-white/10 rounded-2xl p-6">
                <div className="text-2xl mb-3">{c.icon}</div>
                <h4 className="text-white font-bold mb-2">{c.title}</h4>
                {c.bad ? (
                  <div className="space-y-2 text-sm">
                    <div className="text-red-300">{c.bad}</div>
                    <div className="text-green-300">{c.good}</div>
                  </div>
                ) : (
                  <p className="text-blue-200 text-sm">{c.desc}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    section: "part5",
    content: (
      <div className="flex flex-col items-center justify-center h-full text-center px-12">
        <div className="text-6xl mb-6">🎉</div>
        <h2 className="text-4xl font-bold text-white mb-6">まとめ</h2>
        <div className="max-w-2xl space-y-4 text-left">
          {[
            { icon: "💻", title: "Cursor は AI ネイティブなエディタ", desc: "ChatGPT の「対話」を超え、実際のファイルやツールを操作できる" },
            { icon: "🔌", title: "MCP で Notion・Confluence と直結", desc: "コピペ不要。AI がリアルタイムに情報を取得し、成果物を出力" },
            { icon: "🚀", title: "仕様作成・工数見積もりが格段にスピードアップ", desc: "AI に叩きを作らせ、人間がレビューする新しい働き方へ" },
          ].map((s, i) => (
            <div key={i} className="flex items-start gap-4 bg-white/10 rounded-xl p-5">
              <span className="text-2xl">{s.icon}</span>
              <div>
                <div className="text-white font-bold">{s.title}</div>
                <div className="text-blue-200 text-sm">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 text-blue-300 text-lg">ご質問・ご相談はお気軽にどうぞ！</div>
      </div>
    ),
  },
];

const sectionColors = {
  cover: "from-blue-900 to-indigo-900",
  intro: "from-slate-900 to-blue-900",
  part1: "from-blue-900 to-cyan-900",
  part2: "from-teal-900 to-blue-900",
  part3: "from-purple-900 to-blue-900",
  part4: "from-orange-900 to-blue-900",
  part5: "from-pink-900 to-blue-900",
};

function Slides() {
  const [cur, setCur] = useState(0);
  const total = slidesData.length;
  const slide = slidesData[cur];
  const bg = sectionColors[slide.section] || "from-gray-900 to-blue-900";

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 40px)" }}>
      <div className={`flex-1 bg-gradient-to-br ${bg} overflow-hidden`}>{slide.content}</div>
      <div className="bg-gray-900 border-t border-gray-800 px-6 py-3 flex items-center justify-between">
        <button onClick={() => setCur(Math.max(0, cur - 1))} disabled={cur === 0}
          className="px-4 py-2 rounded-lg bg-gray-800 text-white text-sm disabled:opacity-30 hover:bg-gray-700 transition">← 前へ</button>
        <div className="flex items-center gap-3">
          <span className="text-gray-400 text-sm font-mono">{cur + 1} / {total}</span>
          <div className="flex gap-1">
            {slidesData.map((_, i) => (
              <button key={i} onClick={() => setCur(i)}
                className={`w-2 h-2 rounded-full transition ${i === cur ? "bg-blue-400" : "bg-gray-700 hover:bg-gray-600"}`} />
            ))}
          </div>
        </div>
        <button onClick={() => setCur(Math.min(total - 1, cur + 1))} disabled={cur === total - 1}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm disabled:opacity-30 hover:bg-blue-500 transition">次へ →</button>
      </div>
    </div>
  );
}

/* ============================================================
   QUIZ
   ============================================================ */
const quizCategories = [
  {
    category: "AI の基礎知識", emoji: "🧠", color: "emerald",
    questions: [
      { q: "「AI（人工知能）」について正しいものをすべて選んでください", opts: [
        { text: "人間の知的な作業を模倣するソフトウェアの総称", correct: true },
        { text: "ChatGPT や Claude は AI の一種である", correct: true },
        { text: "AI はインターネットに接続しないと一切動かない", correct: false },
        { text: "AI の回答は常に100%正確である", correct: false },
      ], hint: "AI は強力なツールですが万能ではありません。出力は「叩き台」として人間がレビューすることが大切です" },
      { q: "「LLM（大規模言語モデル）」について正しいものをすべて選んでください", opts: [
        { text: "大量のテキストデータを学習して、自然な文章を生成できる AI のこと", correct: true },
        { text: "ChatGPT, Claude, Gemini は LLM を使ったサービスである", correct: true },
        { text: "LLM はコードを書くことはできない", correct: false },
        { text: "プロンプト（指示文）の書き方で出力の質が大きく変わる", correct: true },
      ], hint: "LLM はコードも文章も生成できます。指示の具体性が出力品質を左右します" },
      { q: "「プロンプト」について正しいものをすべて選んでください", opts: [
        { text: "AI に対する指示や質問のこと", correct: true },
        { text: "具体的に書くほど、AI の出力精度が上がる", correct: true },
        { text: "プロンプトは英語でしか書けない", correct: false },
        { text: "出力フォーマット（テーブル形式など）を指定することもできる", correct: true },
      ], hint: "日本語でOK！具体的な項目・フォーマット・範囲を指定するのがコツです" },
    ],
  },
  {
    category: "API・ネットワークの基礎", emoji: "🔌", color: "blue",
    questions: [
      { q: "「API」について正しいものをすべて選んでください", opts: [
        { text: "ソフトウェア同士がデータをやり取りするための窓口", correct: true },
        { text: "レストランの「ウェイター」に例えられる", correct: true },
        { text: "API を使うにはプログラミングが必須である", correct: false },
        { text: "Notion や Confluence は API を公開している", correct: true },
      ], hint: "MCP のおかげで、プログラミングなしでも API を活用できる時代になりました" },
      { q: "「API トークン（API キー）」について正しいものをすべて選んでください", opts: [
        { text: "API を利用する際の「身分証明書」のようなもの", correct: true },
        { text: "トークンがあれば、許可された範囲でサービスにアクセスできる", correct: true },
        { text: "トークンは他人と自由に共有して問題ない", correct: false },
        { text: "Notion MCP の設定では API トークンが必要になる", correct: true },
      ], hint: "API トークンはパスワードと同じく機密情報です" },
      { q: "「サーバー」について正しいものをすべて選んでください", opts: [
        { text: "リクエストを受け取って、レスポンスを返すコンピュータやプログラム", correct: true },
        { text: "MCP サーバーは AI と外部ツールの間を仲介するプログラム", correct: true },
        { text: "サーバーは必ず大きな専用の機械が必要", correct: false },
        { text: "MCP サーバーは自分の PC 上でもクラウド上でも動かせる", correct: true },
      ], hint: "MCP サーバーは小さなプログラムで、PC 上でもクラウド上でも動きます" },
    ],
  },
  {
    category: "MCP の理解", emoji: "🔗", color: "yellow",
    questions: [
      { q: "「MCP（Model Context Protocol）」について正しいものをすべて選んでください", opts: [
        { text: "AI ツールと外部サービスをつなぐ共通規格", correct: true },
        { text: "Anthropic 社が提唱したオープンなプロトコル", correct: true },
        { text: "MCP は Cursor 専用の機能で他のツールでは使えない", correct: false },
        { text: "USB のように「つなぎ方の共通ルール」をイメージするとわかりやすい", correct: true },
      ], hint: "MCP は Cursor だけでなく Claude Desktop, VS Code 等でも利用できます" },
      { q: "MCP を使うと何ができますか？正しいものをすべて選んでください", opts: [
        { text: "Cursor から Notion のページを検索・取得できる", correct: true },
        { text: "Cursor から Confluence にページを新規作成できる", correct: true },
        { text: "外部サービスのデータを AI の文脈として利用できる", correct: true },
        { text: "MCP を使えばどんなサービスでも無条件にアクセスできる", correct: false },
      ], hint: "MCP を使うには各サービスの API トークンや認証が必要です" },
      { q: "MCP の設定について正しいものをすべて選んでください", opts: [
        { text: "mcp.json というファイルにサーバー情報を記述する", correct: true },
        { text: "Notion 連携には API トークンが必要", correct: true },
        { text: "Confluence 連携では OAuth 認証を使う方法がある", correct: true },
        { text: "MCP は一度設定すれば、あらゆるサービスに自動で繋がる", correct: false },
      ], hint: "サービスごとに MCP サーバーの設定が必要です" },
    ],
  },
  {
    category: "Cursor の理解", emoji: "💻", color: "purple",
    questions: [
      { q: "「Cursor」について正しいものをすべて選んでください", opts: [
        { text: "AI がネイティブに組み込まれたコードエディタ", correct: true },
        { text: "Visual Studio Code をベースに作られている", correct: true },
        { text: "プログラマーしか使えないツールである", correct: false },
        { text: "プロジェクト全体の文脈を AI が理解して提案できる", correct: true },
      ], hint: "ディレクターもドキュメント生成や情報整理に活用できます" },
      { q: "Cursor と ChatGPT の違いとして正しいものをすべて選んでください", opts: [
        { text: "ChatGPT はブラウザで対話、Cursor はエディタ内で対話＋実行", correct: true },
        { text: "Cursor は MCP で Notion や Confluence と直接連携できる", correct: true },
        { text: "ChatGPT のほうがファイル編集能力が高い", correct: false },
        { text: "Cursor は会話の文脈を保持するので「この仕様書」だけで指示が通じる", correct: true },
      ], hint: "ChatGPT は「相談相手」、Cursor は「一緒に作業する AI アシスタント」です" },
      { q: "Cursor の活用について正しいものをすべて選んでください", opts: [
        { text: "Notion → 仕様書生成 → Confluence 保存、の一連の流れが可能", correct: true },
        { text: "AI に工数見積もりのテーブルを生成させることができる", correct: true },
        { text: "AI の出力はそのまま最終成果物として使うべき", correct: false },
        { text: "段階的に指示を出すことで AI の出力精度を高められる", correct: true },
      ], hint: "AI の出力は必ず「叩き台」として人間がレビュー・修正しましょう" },
    ],
  },
];

const cMap = {
  emerald: { bg: "bg-emerald-900", border: "border-emerald-500", text: "text-emerald-300", badge: "bg-emerald-600" },
  blue: { bg: "bg-blue-900", border: "border-blue-500", text: "text-blue-300", badge: "bg-blue-600" },
  purple: { bg: "bg-purple-900", border: "border-purple-500", text: "text-purple-300", badge: "bg-purple-600" },
  yellow: { bg: "bg-yellow-900", border: "border-yellow-500", text: "text-yellow-300", badge: "bg-yellow-600" },
  orange: { bg: "bg-orange-900", border: "border-orange-500", text: "text-orange-300", badge: "bg-orange-600" },
};

function Quiz() {
  const [sel, setSel] = useState({});
  const [sub, setSub] = useState({});

  const toggle = (ci, qi, oi) => {
    const k = `${ci}-${qi}`;
    if (sub[k]) return;
    setSel(p => ({ ...p, [k]: { ...(p[k] || {}), [oi]: !(p[k] || {})[oi] } }));
  };
  const submit = (ci, qi) => setSub(p => ({ ...p, [`${ci}-${qi}`]: true }));
  const perfect = (ci, qi) => {
    const s = sel[`${ci}-${qi}`] || {};
    return quizCategories[ci].questions[qi].opts.every((o, i) => !!s[i] === o.correct);
  };

  let total = 0, answered = 0, correct = 0;
  quizCategories.forEach((c, ci) => c.questions.forEach((_, qi) => {
    total++;
    if (sub[`${ci}-${qi}`]) { answered++; if (perfect(ci, qi)) correct++; }
  }));

  return (
    <div className="px-6 py-6 max-w-3xl mx-auto">
      <div className="bg-gray-900 rounded-2xl p-5 mb-6 border border-gray-800 flex items-center justify-between">
        <div><p className="text-gray-400 text-xs mb-1">完全正答</p><p className="text-3xl font-bold text-white">{correct} <span className="text-gray-500 text-lg">/ {total}</span></p></div>
        <div className="text-right"><p className="text-gray-400 text-xs mb-1">回答済み</p><p className="text-xl font-bold text-white">{answered} 問</p></div>
        {answered === total && <button onClick={() => { setSel({}); setSub({}); }} className="bg-gray-800 hover:bg-gray-700 text-white text-xs px-4 py-2 rounded-lg">もう一度</button>}
      </div>
      <p className="text-gray-400 text-xs mb-6">※ 正しいものをすべて選んで「回答する」を押してください（複数選択可）</p>
      {quizCategories.map((cat, ci) => {
        const c = cMap[cat.color];
        return (
          <div key={ci} className="mb-8">
            <div className="flex items-center gap-2 mb-4"><span className="text-xl">{cat.emoji}</span><h3 className="text-white font-bold">{cat.category}</h3></div>
            <div className="space-y-4">
              {cat.questions.map((qq, qi) => {
                const k = `${ci}-${qi}`;
                const s = sel[k] || {};
                const done = sub[k];
                const ok = done && perfect(ci, qi);
                const cnt = Object.values(s).filter(Boolean).length;
                return (
                  <div key={qi} className={`${c.bg}/20 border ${c.border}/20 rounded-xl p-5`}>
                    <p className="text-white font-semibold mb-3 text-sm">Q. {qq.q}</p>
                    <div className="space-y-2 mb-3">
                      {qq.opts.map((opt, oi) => {
                        const picked = !!s[oi];
                        let cls = "";
                        if (!done) cls = picked ? `${c.bg}/40 border ${c.border}/50` : "bg-white/5 border border-transparent hover:bg-white/10";
                        else if (opt.correct && picked) cls = "bg-emerald-800/40 border border-emerald-500";
                        else if (opt.correct && !picked) cls = "bg-yellow-900/30 border border-yellow-500/50";
                        else if (!opt.correct && picked) cls = "bg-red-900/40 border border-red-500";
                        else cls = "bg-white/5 border border-transparent opacity-50";
                        return (
                          <button key={oi} onClick={() => toggle(ci, qi, oi)} disabled={done}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-sm transition ${cls}`}>
                            <div className={`w-5 h-5 rounded flex items-center justify-center shrink-0 border-2 text-xs ${picked ? `${c.border} ${c.text}` : "border-gray-600"}`}>
                              {picked && "✓"}
                            </div>
                            <span className="text-gray-200 flex-1">{opt.text}</span>
                            {done && opt.correct && <span className="text-emerald-400 text-xs shrink-0">✅</span>}
                            {done && !opt.correct && picked && <span className="text-red-400 text-xs shrink-0">❌</span>}
                          </button>
                        );
                      })}
                    </div>
                    {!done && <button onClick={() => submit(ci, qi)} disabled={cnt === 0}
                      className={`px-5 py-2 rounded-lg text-sm font-semibold transition ${cnt > 0 ? `${c.badge} text-white hover:opacity-80` : "bg-gray-800 text-gray-500 cursor-not-allowed"}`}>回答する</button>}
                    {done && <div className={`mt-2 ${ok ? "bg-emerald-900" : "bg-yellow-900"}/30 rounded-lg p-3`}>
                      <p className={`text-sm ${ok ? "text-emerald-300" : "text-yellow-300"}`}>{ok ? "🎉 全問正解！ " : "💡 "}{qq.hint}</p>
                    </div>}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================
   ROADMAP
   ============================================================ */
const roadmapItems = [
  { day: "Day 1（月）", emoji: "🏁", label: "環境セットアップ", color: "emerald", items: [
    { id: "r1", text: "Cursor をインストールして起動できる", setup: true },
    { id: "r2", text: "Cursor の画面構成（エディタ・AI チャット・ターミナル）を把握できる" },
    { id: "r3", text: "Node.js がインストールされていることを確認できる", setup: true },
  ]},
  { day: "Day 2（火）", emoji: "🔑", label: "MCP 初期設定", color: "orange", items: [
    { id: "r4", text: "Notion の API トークンを取得できる", setup: true },
    { id: "r5", text: "Notion MCP サーバーを mcp.json に設定し、接続（緑）を確認できる", setup: true },
    { id: "r6", text: "Atlassian（Confluence）MCP の設定と OAuth 認証を完了できる", setup: true },
  ]},
  { day: "Day 3（水）", emoji: "💬", label: "AI チャットの基本操作", color: "blue", items: [
    { id: "r7", text: "AI チャット欄に自然言語で質問して、回答を得られる" },
    { id: "r8", text: "AI にマークダウンファイル（議事録テンプレートなど）を生成させられる" },
    { id: "r9", text: "生成されたファイルの内容を確認し、修正を指示できる" },
  ]},
  { day: "Day 4（木）", emoji: "📥", label: "MCP 連携で情報取得", color: "blue", items: [
    { id: "r10", text: "Cursor から MCP 経由で Notion のページを検索・取得できる" },
    { id: "r11", text: "Cursor から MCP 経由で Confluence のページを検索・取得できる" },
    { id: "r12", text: "取得した情報を AI に要約させられる" },
  ]},
  { day: "Day 5（金）", emoji: "🚀", label: "実務ワークフロー体験", color: "purple", items: [
    { id: "r13", text: "Notion の企画案をもとに、仕様書のドラフトを生成できる" },
    { id: "r14", text: "仕様書からタスク分解・工数見積もりテーブルを生成できる" },
    { id: "r15", text: "生成した成果物を Confluence に新規ページとして保存できる" },
    { id: "r16", text: "1週間の振り返り：業務で使えそうな場面を1つ以上言語化できる" },
  ]},
];

function Roadmap() {
  const [checks, setChecks] = useState({});
  const total = roadmapItems.reduce((s, d) => s + d.items.length, 0);
  const done = Object.values(checks).filter(Boolean).length;

  return (
    <div className="px-6 py-6 max-w-3xl mx-auto">
      <div className="bg-gray-900 rounded-2xl p-5 mb-4 border border-gray-800">
        <div className="flex items-center justify-between mb-3">
          <div><p className="text-gray-400 text-xs mb-1">達成スキル</p><p className="text-3xl font-bold text-white">{done} <span className="text-gray-500 text-lg">/ {total}</span></p></div>
          <div className="text-right"><p className="text-gray-400 text-xs mb-1">進捗</p><p className="text-xl font-bold text-white">{Math.round((done / total) * 100)}%</p></div>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-3">
          <div className="bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500" style={{ width: `${(done / total) * 100}%` }} />
        </div>
      </div>
      <div className="bg-gradient-to-r from-yellow-900 to-orange-900/30 rounded-xl p-4 mb-6 border border-yellow-500/20">
        <p className="text-yellow-200 text-sm font-bold mb-1">🎯 1週間後のゴール</p>
        <p className="text-yellow-100 text-xs">Cursor × MCP を使って<strong>実際に業務を行うイメージ</strong>がつき、<strong>初期設定を自力で完了</strong>できている状態</p>
      </div>
      {roadmapItems.map((day, di) => {
        const c = cMap[day.color];
        const d = day.items.filter(it => checks[it.id]).length;
        const allDone = d === day.items.length;
        return (
          <div key={di} className="mb-6">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-xl ${c.badge} flex items-center justify-center text-lg`}>{day.emoji}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2"><h3 className="text-white font-bold text-sm">{day.day}</h3>{allDone && <span className="text-emerald-400 text-xs">✅</span>}</div>
                <p className={`${c.text} text-xs`}>{day.label}</p>
              </div>
              <span className={`${c.badge} text-white text-xs font-bold px-3 py-1 rounded-full`}>{d}/{day.items.length}</span>
            </div>
            {di === 1 && <div className="bg-orange-900/20 border border-orange-500/20 rounded-xl p-4 mb-3 ml-5">
              <p className="text-orange-300 text-xs font-bold mb-1">⚡ 最初のハードル = 初期設定</p>
              <p className="text-orange-200 text-xs">ここを乗り越えれば一気に世界が広がります！</p>
            </div>}
            <div className="ml-5 pl-5 border-l-2 border-gray-800 space-y-2">
              {day.items.map(item => {
                const checked = checks[item.id];
                return (
                  <button key={item.id} onClick={() => setChecks(p => ({ ...p, [item.id]: !p[item.id] }))}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition ${
                      checked ? `${c.bg}/30 border ${c.border}/30`
                      : item.setup ? "bg-orange-900/10 border border-orange-500/20 hover:bg-orange-900/20"
                      : "bg-gray-900 border border-gray-800 hover:border-gray-700"
                    }`}>
                    <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 transition ${
                      checked ? `${c.border} ${c.text}` : item.setup ? "border-orange-500" : "border-gray-600"
                    }`}>{checked && <span className="text-sm">✓</span>}</div>
                    <span className={`text-sm flex-1 ${checked ? "text-white" : "text-gray-300"}`}>{item.text}</span>
                    {item.setup && !checked && <span className="text-orange-400 text-xs shrink-0">⚡ 初期設定</span>}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
      <div className="bg-gradient-to-r from-emerald-900 to-blue-900/30 rounded-2xl p-5 border border-emerald-500/20 text-center mt-2">
        <div className="text-3xl mb-2">🎓</div>
        <h4 className="text-white font-bold mb-1">金曜日のゴール</h4>
        <p className="text-blue-200 text-sm">Notion → AI が仕様書作成 → 工数見積もり → Confluence に保存</p>
        <p className="text-blue-300 text-xs mt-1">この一連の流れを自分の業務に当てはめてイメージできる状態</p>
      </div>
    </div>
  );
}