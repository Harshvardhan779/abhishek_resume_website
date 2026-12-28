/**
 * Shared Resume Template Switcher Sidebar
 * ---------------------------------------------------------------------------
 * To add a new resume template in the future:
 *   1. Create your new HTML file (e.g., modern_minimal.html).
 *   2. Add `<script src="sidebar.js"></script>` before `</body>` in that file.
 *   3. Add a new entry to the `RESUME_TEMPLATES` array below.
 */
(function () {
  const RESUME_TEMPLATES = [
    {
      name: "Standard Slate",
      file: "index.html",
      subtitle: "Clean two-tone executive",
      accent: "#363d47",
      tag: "Default"
    },
    {
      name: "Stylish Teal",
      file: "stylish_template.html",
      subtitle: "Editorial timeline & pills",
      accent: "#0f4c5c",
      tag: "New"
    },
    {
      name: "Classic Blue",
      file: "old_resume.html",
      subtitle: "Original traditional layout",
      accent: "#1565c0",
      tag: "Legacy"
    }
  ];

  // Determine active filename from current URL
  const pathParts = window.location.pathname.split("/");
  const currentFile = pathParts[pathParts.length - 1] || "index.html";

  // Inject sidebar styles
  const style = document.createElement("style");
  style.textContent = `
    .resume-sidebar {
      position: fixed;
      top: 0;
      left: 0;
      width: 252px;
      height: 100vh;
      background: #ffffff;
      border-right: 1px solid #dfe5eb;
      box-shadow: 2px 0 16px rgba(15, 23, 42, 0.05);
      padding: 20px 16px;
      display: flex;
      flex-direction: column;
      z-index: 9999;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, Arial, sans-serif;
      transition: transform 0.22s ease;
    }

    .sidebar-brand {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 4px 14px;
      border-bottom: 1px solid #eef2f5;
      margin-bottom: 14px;
    }

    .sidebar-brand-title {
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.4px;
      color: #16202a;
    }

    .sidebar-brand-sub {
      font-size: 11px;
      color: #6b7a89;
      margin-top: 2px;
    }

    .sidebar-close-btn {
      display: none;
      appearance: none;
      border: none;
      background: #f3f6f9;
      color: #364152;
      width: 28px;
      height: 28px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 16px;
      line-height: 1;
      align-items: center;
      justify-content: center;
    }

    .sidebar-section-label {
      font-size: 10.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #7b8a97;
      padding: 0 6px;
      margin-bottom: 8px;
    }

    .sidebar-nav {
      display: flex;
      flex-direction: column;
      gap: 7px;
      flex: 1;
      overflow-y: auto;
    }

    .sidebar-link {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 10px 10px;
      border-radius: 8px;
      text-decoration: none;
      color: #24303c;
      border: 1px solid transparent;
      background: transparent;
      transition: all 0.15s ease;
    }

    .sidebar-link:hover {
      background: #f5f8fa;
      border-color: #e3e8ee;
    }

    .sidebar-link.active {
      background: #f0f6f8;
      border-color: #bfd4dc;
    }

    .sidebar-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      margin-top: 4px;
      flex-shrink: 0;
    }

    .sidebar-link-body {
      flex: 1;
      min-width: 0;
    }

    .sidebar-link-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }

    .sidebar-link-name {
      font-size: 13px;
      font-weight: 600;
      color: #16202a;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .sidebar-tag {
      font-size: 9.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      padding: 1px 6px;
      border-radius: 999px;
      background: #edf2f6;
      color: #4a5968;
      flex-shrink: 0;
    }

    .sidebar-link.active .sidebar-tag {
      background: #0f4c5c;
      color: #ffffff;
    }

    .sidebar-link-sub {
      font-size: 11px;
      color: #6b7a89;
      margin-top: 2px;
      line-height: 1.3;
    }

    .sidebar-footer {
      padding-top: 12px;
      border-top: 1px solid #eef2f5;
      font-size: 11px;
      color: #7b8a97;
      line-height: 1.4;
      padding-left: 4px;
      padding-right: 4px;
    }

    .sidebar-footer code {
      background: #f1f5f8;
      padding: 1px 4px;
      border-radius: 3px;
      font-size: 10.5px;
      color: #364152;
    }

    /* Offset page content on desktop */
    @media (min-width: 1120px) {
      body {
        padding-left: 272px !important;
      }
    }

    /* Toggle button for smaller screens */
    .sidebar-toggle-btn {
      display: none;
      position: fixed;
      top: 14px;
      left: 14px;
      z-index: 9998;
      appearance: none;
      border: 1px solid #cfd6dd;
      background: #ffffff;
      color: #1f2933;
      padding: 7px 11px;
      border-radius: 6px;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
      align-items: center;
      gap: 6px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    .sidebar-backdrop {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.35);
      z-index: 9998;
    }

    @media (max-width: 1119px) {
      .resume-sidebar {
        transform: translateX(-100%);
      }

      .resume-sidebar.open {
        transform: translateX(0);
      }

      .sidebar-toggle-btn {
        display: inline-flex;
      }

      .sidebar-close-btn {
        display: inline-flex;
      }

      .sidebar-backdrop.open {
        display: block;
      }
    }

    @media print {
      .resume-sidebar,
      .sidebar-toggle-btn,
      .sidebar-backdrop {
        display: none !important;
      }

      body {
        padding-left: 0 !important;
      }
    }
  `;
  document.head.appendChild(style);

  // Build mobile toggle button
  const toggleBtn = document.createElement("button");
  toggleBtn.className = "sidebar-toggle-btn";
  toggleBtn.type = "button";
  toggleBtn.setAttribute("aria-label", "Open resume templates menu");
  toggleBtn.setAttribute("data-html2canvas-ignore", "true");
  toggleBtn.innerHTML = `
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
    Templates
  `;

  // Build backdrop
  const backdrop = document.createElement("div");
  backdrop.className = "sidebar-backdrop";
  backdrop.setAttribute("data-html2canvas-ignore", "true");

  // Build sidebar container
  const sidebar = document.createElement("aside");
  sidebar.className = "resume-sidebar";
  sidebar.setAttribute("aria-label", "Resume templates");
  sidebar.setAttribute("data-html2canvas-ignore", "true");

  const linksHtml = RESUME_TEMPLATES.map((tpl) => {
    const isActive = currentFile === tpl.file || (currentFile === "" && tpl.file === "index.html");
    return `
      <a href="${tpl.file}" class="sidebar-link${isActive ? " active" : ""}">
        <span class="sidebar-dot" style="background:${tpl.accent};"></span>
        <div class="sidebar-link-body">
          <div class="sidebar-link-top">
            <span class="sidebar-link-name">${tpl.name}</span>
            ${tpl.tag ? `<span class="sidebar-tag">${tpl.tag}</span>` : ""}
          </div>
          <div class="sidebar-link-sub">${tpl.subtitle}</div>
        </div>
      </a>
    `;
  }).join("");

  sidebar.innerHTML = `
    <div class="sidebar-brand">
      <div>
        <div class="sidebar-brand-title">Resume Templates</div>
        <div class="sidebar-brand-sub">Abhishek Patel</div>
      </div>
      <button type="button" class="sidebar-close-btn" aria-label="Close sidebar">&times;</button>
    </div>
    <div class="sidebar-section-label">Available Styles (${RESUME_TEMPLATES.length})</div>
    <nav class="sidebar-nav">${linksHtml}</nav>
    <div class="sidebar-footer">
      To add a new template, add one entry to <code>RESUME_TEMPLATES</code> in <code>sidebar.js</code>.
    </div>
  `;

  document.body.appendChild(toggleBtn);
  document.body.appendChild(backdrop);
  document.body.appendChild(sidebar);

  const closeBtn = sidebar.querySelector(".sidebar-close-btn");
  const openSidebar = () => {
    sidebar.classList.add("open");
    backdrop.classList.add("open");
  };
  const closeSidebar = () => {
    sidebar.classList.remove("open");
    backdrop.classList.remove("open");
  };

  toggleBtn.addEventListener("click", openSidebar);
  closeBtn.addEventListener("click", closeSidebar);
  backdrop.addEventListener("click", closeSidebar);
})();
