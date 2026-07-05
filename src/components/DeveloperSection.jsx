import React, { useState } from "react";
import "./DeveloperSection.css";

const tabs = {
  node: {
    label: "HTML/CSS Export",
    color: "#68d391",
    filename: "index.html",
    code: [
      [
        {
          t: "comment",
          v: "<!-- Clean semantic HTML and CSS classes exported from WelBert -->",
        },
      ],
      [
        { t: "kw", v: "<div" },
        { t: "prop", v: " class" },
        { t: "txt", v: "=" },
        { t: "str", v: '"hero-section"' },
        { t: "kw", v: ">" },
      ],
      [
        { t: "txt", v: "  " },
        { t: "kw", v: "<div" },
        { t: "prop", v: " class" },
        { t: "txt", v: "=" },
        { t: "str", v: '"container"' },
        { t: "kw", v: ">" },
      ],
      [
        { t: "txt", v: "    " },
        { t: "kw", v: "<h1" },
        { t: "prop", v: " class" },
        { t: "txt", v: "=" },
        { t: "str", v: '"hero-heading"' },
        { t: "kw", v: ">" },
        { t: "txt", v: "Make your website a growth engine" },
        { t: "kw", v: "</h1>" },
      ],
      [
        { t: "txt", v: "    " },
        { t: "kw", v: "<p" },
        { t: "prop", v: " class" },
        { t: "txt", v: "=" },
        { t: "str", v: '"hero-paragraph"' },
        { t: "kw", v: ">" },
        { t: "txt", v: "Build visually at scale." },
        { t: "kw", v: "</p>" },
      ],
      [
        { t: "txt", v: "    " },
        { t: "kw", v: "<a" },
        { t: "prop", v: " href" },
        { t: "txt", v: "=" },
        { t: "str", v: '"#"' },
        { t: "prop", v: " class" },
        { t: "txt", v: "=" },
        { t: "str", v: '"btn btn-blue"' },
        { t: "kw", v: ">" },
        { t: "txt", v: "Get Started" },
        { t: "kw", v: "</a>" },
      ],
      [
        { t: "txt", v: "  " },
        { t: "kw", v: "</div>" },
      ],
      [{ t: "kw", v: "</div>" }],
    ],
  },
  python: {
    label: "CMS API",
    color: "#79c0ff",
    filename: "cms_sync.py",
    code: [
      [
        {
          t: "comment",
          v: "# Fetch dynamic CMS items and sync to your local apps",
        },
      ],
      [
        { t: "kw", v: "import" },
        { t: "txt", v: " requests" },
      ],
      [],
      [
        { t: "txt", v: "headers = { " },
        { t: "str", v: '"Authorization"' },
        { t: "txt", v: ": " },
        { t: "str", v: '"Bearer wb_api_key"' },
        { t: "txt", v: " }" },
      ],
      [
        { t: "txt", v: "response = requests.get(" },
        { t: "str", v: '"https://api.welbert.com/v1/collections/invoices"' },
        { t: "txt", v: ", headers=headers)" },
      ],
      [],
      [
        { t: "kw", v: "for" },
        { t: "txt", v: " item " },
        { t: "kw", v: "in" },
        { t: "txt", v: " response.json()['items']:" },
      ],
      [{ t: "txt", v: "  print(item['name'], item['price'])" }],
    ],
  },
  curl: {
    label: "Deploy webhook",
    color: "#fbbf24",
    filename: "webhook.sh",
    code: [
      [
        {
          t: "comment",
          v: "# Register a webhook to listen to publishing events",
        },
      ],
      [
        { t: "kw", v: "curl" },
        { t: "txt", v: " -X POST https://api.welbert.com/v1/webhooks \\" },
      ],
      [
        { t: "txt", v: "  -H " },
        { t: "str", v: '"Authorization: Bearer wb_api_key"' },
        { t: "txt", v: " \\" },
      ],
      [
        { t: "txt", v: "  -d " },
        { t: "str", v: '"trigger=site_publish"' },
        { t: "txt", v: " \\" },
      ],
      [
        { t: "txt", v: "  -d " },
        { t: "str", v: '"target_url=https://my-app.com/deploy-trigger"' },
      ],
    ],
  },
  go: {
    label: "React Component",
    color: "#60cdff",
    filename: "Card.jsx",
    code: [
      [
        {
          t: "comment",
          v: "// Export clean React layouts with modular Tailwind/CSS styles",
        },
      ],
      [
        { t: "kw", v: "export default function" },
        { t: "txt", v: " Card({ title, desc }) {" },
      ],
      [
        { t: "kw", v: "  return" },
        { t: "txt", v: " (" },
      ],
      [
        { t: "txt", v: "    " },
        { t: "kw", v: "<div" },
        { t: "prop", v: " className" },
        { t: "txt", v: "=" },
        { t: "str", v: '"p-6 max-w-sm bg-white rounded-lg border"' },
        { t: "kw", v: ">" },
      ],
      [
        { t: "txt", v: "      " },
        { t: "kw", v: "<h5" },
        { t: "prop", v: " className" },
        { t: "txt", v: "=" },
        { t: "str", v: '"mb-2 text-2xl font-bold"' },
        { t: "kw", v: ">" },
        { t: "txt", v: "{title}" },
        { t: "kw", v: "</h5>" },
      ],
      [
        { t: "txt", v: "      " },
        { t: "kw", v: "<p" },
        { t: "prop", v: " className" },
        { t: "txt", v: "=" },
        { t: "str", v: '"text-gray-700"' },
        { t: "kw", v: ">" },
        { t: "txt", v: "{desc}" },
        { t: "kw", v: "</p>" },
      ],
      [
        { t: "txt", v: "    " },
        { t: "kw", v: "</div>" },
      ],
      [{ t: "txt", v: "  );" }],
      [{ t: "txt", v: "}" }],
    ],
  },
};

const devFeatures = [
  {
    icon: "💻",
    title: "Clean code generation",
    desc: "Export production-ready HTML, CSS, and clean Javascript structures automatically.",
  },
  {
    icon: "🐙",
    title: "Developer API & Webhooks",
    desc: "Trigger build workflows, sync dynamic CMS items, and extend site logic with APIs.",
  },
  {
    icon: "🔌",
    title: "App Marketplace integrations",
    desc: "Plug in tools for form automation, SEO audits, personalization trackers, and databases.",
  },
  {
    icon: "🛡️",
    title: "DevOps & CI/CD staging",
    desc: "Merge changes, preview edits on staging URLs, and roll back versions with one click.",
  },
];

const DeveloperSection = () => {
  const [tab, setTab] = useState("node");
  const current = tabs[tab];

  return (
    <section className="developer" id="developers">
      <div className="dev-bg" aria-hidden="true">
        <div
          className="dev-blob dev-blob--1"
          style={{ background: "rgba(20,99,255,0.06)" }}
        />
        <div
          className="dev-blob dev-blob--2"
          style={{ background: "rgba(0,211,132,0.04)" }}
        />
      </div>

      <div className="container developer__inner">
        <div className="developer__layout">
          {/* ── Code Editor ── */}
          <div className="developer__editor" data-reveal="left">
            <div
              className="editor"
              style={{ borderRadius: "8px", border: "1px solid #2d2d2d" }}
            >
              <div
                className="editor__chrome"
                style={{
                  background: "#1a1a1a",
                  borderBottom: "1px solid #222",
                }}
              >
                <div className="editor__dots">
                  <span className="dot dot--r" />
                  <span className="dot dot--y" />
                  <span className="dot dot--g" />
                </div>
                <div className="editor__file">{current.filename}</div>
                <div
                  className="editor__badge"
                  style={{
                    background: "rgba(20,99,255,0.15)",
                    color: "#1463ff",
                    border: "1px solid rgba(20,99,255,0.3)",
                  }}
                >
                  Code Export
                </div>
              </div>

              {/* Tabs */}
              <div
                className="editor__tabs"
                style={{
                  background: "#161616",
                  borderBottom: "1px solid #222",
                }}
              >
                {Object.entries(tabs).map(([key, t]) => (
                  <button
                    key={key}
                    className={`editor__tab ${tab === key ? "editor__tab--active" : ""}`}
                    style={
                      tab === key
                        ? { color: "#1463ff", borderBottomColor: "#1463ff" }
                        : {}
                    }
                    onClick={() => setTab(key)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Code */}
              <div className="editor__code">
                {current.code.map((line, li) => (
                  <div className="code-row" key={li}>
                    <span className="code-ln">{li + 1}</span>
                    <span className="code-content">
                      {line.map((token, ti) => (
                        <span key={ti} className={`token-${token.t}`}>
                          {token.v}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </div>

              {/* Response */}
              <div
                className="editor__response"
                style={{ borderTop: "1px solid #222" }}
              >
                <div
                  className="editor__resp-head"
                  style={{ background: "#111" }}
                >
                  <span className="editor__resp-label">
                    Developer Staging Console
                  </span>
                  <span
                    className="editor__resp-status"
                    style={{
                      background: "rgba(0,211,132,0.1)",
                      color: "#00d384",
                      border: "1px solid rgba(0,211,132,0.2)",
                    }}
                  >
                    BUILD READY
                  </span>
                </div>
                <div
                  className="editor__code editor__code--response"
                  style={{ background: "#141414" }}
                >
                  <div className="code-row">
                    <span className="code-ln">1</span>
                    <span className="code-content">
                      <span className="token-txt">{"{"}</span>
                    </span>
                  </div>
                  <div className="code-row">
                    <span className="code-ln">2</span>
                    <span className="code-content">
                      <span className="token-prop">&nbsp;&nbsp;"code"</span>
                      <span className="token-txt">: </span>
                      <span className="token-num">200</span>
                      <span className="token-txt">,</span>
                    </span>
                  </div>
                  <div className="code-row">
                    <span className="code-ln">3</span>
                    <span className="code-content">
                      <span className="token-prop">
                        &nbsp;&nbsp;"deployment"
                      </span>
                      <span className="token-txt">: </span>
                      <span className="token-str">"staging-success"</span>
                      <span className="token-txt">,</span>
                    </span>
                  </div>
                  <div className="code-row">
                    <span className="code-ln">4</span>
                    <span className="code-content">
                      <span className="token-prop">
                        &nbsp;&nbsp;"pages_published"
                      </span>
                      <span className="token-txt">: </span>
                      <span className="token-num">12</span>
                    </span>
                  </div>
                  <div className="code-row">
                    <span className="code-ln">5</span>
                    <span className="code-content">
                      <span className="token-txt">{"}"}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Content ── */}
          <div className="developer__content">
            <p
              className="label-sm mb-4"
              style={{ color: "rgba(255,255,255,0.4)" }}
              data-reveal
            >
              Developer Control
            </p>
            <h2
              className="heading-lg text-white mb-6"
              data-reveal
              data-delay="80"
            >
              Clean code output,
              <br />
              <span
                className="text-gradient"
                style={{
                  background: "linear-gradient(135deg, #1463ff, #00d384)",
                }}
              >
                extendable by design
              </span>
            </h2>
            <p
              className="body-lg mb-8"
              style={{ color: "rgba(255,255,255,0.58)" }}
              data-reveal
              data-delay="160"
            >
              Webflow isn't just a design tool. It generates clean, semantic
              code that developers trust. Connect custom backend systems with
              webhooks, export Tailwind files, or run automated deploy scripts.
            </p>

            <div className="developer__features">
              {devFeatures.map((f, i) => (
                <div
                  className="developer__feature"
                  key={i}
                  data-reveal
                  data-delay={240 + i * 60}
                  style={{ borderRadius: "8px" }}
                >
                  <div className="developer__feature-icon">{f.icon}</div>
                  <div>
                    <div className="developer__feature-title">{f.title}</div>
                    <div className="developer__feature-desc">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="developer__actions" data-reveal data-delay="480">
              <a href="#developers" className="btn btn--primary" id="dev-docs">
                Developer API docs
              </a>
              <a
                href="#developers"
                className="btn btn--dark-outline"
                id="dev-api"
              >
                Integrations directory
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeveloperSection;
