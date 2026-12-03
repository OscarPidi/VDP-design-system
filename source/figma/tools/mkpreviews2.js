const fs = require('fs');
const icon = n => fs.readFileSync(`/home/claude/fig/out/icons/${n}.svg`, 'utf8').trim().replace(/ width="24" height="24"/, '').replace('<svg ', '<svg aria-hidden="true" ');
const I = new Proxy({}, { get: (_, n) => icon(String(n)) });
const doc = (comp, group, height, body) => `<!-- @dsCard group="${group}" height=${height} -->
<!doctype html>
<html>
<head><meta charset="utf-8"><title>${comp} — preview</title>
<style>html,body{margin:0;background:var(--background);} body{padding:16px;}</style></head>
<body>
<div class="vdp">
${body.trim()}
</div>
<script>window.VDP && VDP.enhance(document);</script>
</body>
</html>
`;
const SPIN = I['loader-circle'].replace('<svg ', '<svg class="spin" ');
const CHK = (c, lbl) => `<button type="button" class="check" role="checkbox" aria-checked="${c}" data-vdp="check" aria-label="${lbl}">${I['check']}</button>`;
const mi = (t, sc = '', ic = '', extra = '') => `<button class="mi" role="menuitem"${extra}>${ic ? I[ic] : ''}${t}${sc ? `<span class="sc">${sc}</span>` : ''}</button>`;
const out = `<div class="muted-text" style="font-size:12px;margin-top:8px" data-vdp-out aria-live="polite"></div>`;
const opt = (t, extra = '') => `<div class="opt" role="option"${/aria-selected/.test(extra) ? '' : ' aria-selected="false"'}${extra}>${t}<span class="tick">${I['check']}</span></div>`;
const P = {
ContextMenu: ['Overlays', 260, `
<div class="ctx-area" data-vdp="contextmenu" tabindex="0">Right-click here
  <div class="pop menu" role="menu" data-vdp="menu" style="position:absolute;width:220px">
    ${mi('Back', '⌘[')}${mi('Forward', '⌘]', '', ' disabled')}${mi('Reload', '⌘R')}
    <div class="has-sub"><button class="mi" role="menuitem" aria-haspopup="menu" aria-expanded="false">More tools<span class="chev">${I['chevron-right']}</span></button>
      <div class="submenu menu" role="menu" hidden>${mi('Save page…', '⇧⌘S')}${mi('Create shortcut…')}${mi('Developer tools')}</div></div>
    <div class="sep" style="height:1px;margin:4px -4px"></div>
    <button class="mi" role="menuitemcheckbox" aria-checked="true">Show bookmarks</button><button class="mi" role="menuitemcheckbox" aria-checked="false">Show full URLs</button>
    <div class="sep" style="height:1px;margin:4px -4px"></div><div class="lbl">People</div>
    <button class="mi" role="menuitemradio" aria-checked="true">Pedro Duarte</button><button class="mi" role="menuitemradio" aria-checked="false">Colm Tuite</button>
    <div class="sep" style="height:1px;margin:4px -4px"></div>${mi('Delete', '⌘⌫', '', ' style="color:var(--text-destructive)"')}
  </div>
</div>${out}`],
DropdownMenu: ['Overlays', 300, `
<div class="pop-host" data-vdp="popup"><button class="btn outline" data-vdp-trigger aria-haspopup="menu">Open menu ${I['chevron-down']}</button>
  <div class="pop menu" role="menu" data-vdp="menu" style="width:220px"><div class="lbl">My Account</div>
    ${mi('Profile', '⇧⌘P', 'user-round')}${mi('Settings', '⌘S', 'settings-2')}${mi('Keyboard shortcuts', '', 'command')}
    <div class="has-sub"><button class="mi" role="menuitem" aria-haspopup="menu" aria-expanded="false">${I['mail']}Invite users<span class="chev">${I['chevron-right']}</span></button>
      <div class="submenu menu" role="menu" hidden>${mi('Email')}${mi('Message')}${mi('More…')}</div></div>
    <div class="sep" style="height:1px;margin:4px -4px"></div>${mi('Delete', '', 'delete', ' style="color:var(--text-destructive)"')}
  </div></div>${out}`],
Menubar: ['Navigation', 260, `
<div class="menubar" role="menubar" data-vdp="menubar">
  <div class="pop-host" data-vdp="popup"><button class="mb-trigger" data-vdp-trigger aria-haspopup="menu">File</button><div class="pop menu" role="menu" data-vdp="menu" style="width:200px">${mi('New Tab', '⌘T')}${mi('New Window', '⌘N')}${mi('New Incognito Window', '', '', ' disabled')}<div class="sep" style="height:1px;margin:4px -4px"></div>${mi('Print…', '⌘P')}</div></div>
  <div class="pop-host" data-vdp="popup"><button class="mb-trigger" data-vdp-trigger aria-haspopup="menu">Edit</button><div class="pop menu" role="menu" data-vdp="menu" style="width:200px">${mi('Undo', '⌘Z')}${mi('Redo', '⇧⌘Z')}<div class="sep" style="height:1px;margin:4px -4px"></div>${mi('Cut')}${mi('Copy')}${mi('Paste')}</div></div>
  <div class="pop-host" data-vdp="popup"><button class="mb-trigger" data-vdp-trigger aria-haspopup="menu">View</button><div class="pop menu" role="menu" data-vdp="menu" style="width:220px"><button class="mi" role="menuitemcheckbox" aria-checked="false">Always Show Bookmarks Bar</button><button class="mi" role="menuitemcheckbox" aria-checked="true">Always Show Full URLs</button><div class="sep" style="height:1px;margin:4px -4px"></div>${mi('Reload', '⌘R')}</div></div>
  <div class="pop-host" data-vdp="popup"><button class="mb-trigger" data-vdp-trigger aria-haspopup="menu">Profiles</button><div class="pop menu" role="menu" data-vdp="menu" style="width:180px"><button class="mi" role="menuitemradio" aria-checked="false">Andy</button><button class="mi" role="menuitemradio" aria-checked="true">Benoit</button><button class="mi" role="menuitemradio" aria-checked="false">Luis</button></div></div>
</div>${out}`],
DatePicker: ['Forms', 400, `
<div class="row" style="align-items:flex-start;gap:24px">
  <div class="field" style="width:auto"><span class="label">Date of birth</span>
    <div class="pop-host" data-vdp="popup"><button class="btn outline" style="width:212px;justify-content:space-between" data-vdp-trigger aria-haspopup="dialog"><span data-vdp-value class="ph" style="color:var(--muted-foreground)">Pick a date</span>${I['calendar']}</button>
      <div class="pop"><div class="calendar" data-vdp="calendar" data-mode="single" data-month="2026-02" style="box-shadow:var(--shadow-md)"></div></div></div></div>
  <div class="field" style="width:auto"><span class="label">Range</span>
    <div class="pop-host" data-vdp="popup"><button class="btn outline" style="width:260px;justify-content:space-between" data-vdp-trigger aria-haspopup="dialog"><span data-vdp-value>Feb 9, 2026 – Feb 13, 2026</span>${I['calendar']}</button>
      <div class="pop"><div class="calendar" data-vdp="calendar" data-mode="range" data-month="2026-02" data-selected="2026-02-09,2026-02-13" style="box-shadow:var(--shadow-md)"></div></div></div></div>
</div>`],
Calendar: ['Forms', 300, `
<div class="row" style="align-items:flex-start;gap:24px">
  <div class="calendar" data-vdp="calendar" data-mode="single" data-month="2026-02" data-selected="2026-02-12" data-booked="17,18,19"></div>
  <div class="calendar" data-vdp="calendar" data-mode="range" data-month="2026-02" data-selected="2026-02-04,2026-02-10"></div>
</div>
<div class="muted-text" style="font-size:12px;margin-top:8px">Left: single date, 17–19 booked. Right: range. Arrow keys move between days.</div>`],
Combobox: ['Forms', 330, `
<div class="row" style="align-items:flex-start;gap:24px">
  <div class="pop-host" data-vdp="popup"><label class="ig" style="width:220px" data-vdp-trigger><input data-vdp-filter placeholder="Select a framework" aria-label="Framework" role="combobox">${I['chevron-down']}</label>
    <div class="pop listbox" role="listbox" data-vdp="listbox">${opt('Next.js')}${opt('SvelteKit')}${opt('Nuxt.js')}${opt('Remix', ' aria-disabled="true"')}${opt('Astro')}<div class="empty-row" hidden>No framework found.</div></div></div>
  <div class="pop-host" data-vdp="popup"><div class="input combo" data-vdp-trigger><span data-vdp-chips style="display:contents"></span><input data-vdp-filter placeholder="Add framework…" aria-label="Frameworks" role="combobox"></div>
    <div class="pop listbox" role="listbox" aria-multiselectable="true" data-vdp="listbox" style="width:280px">${opt('Next.js', ' aria-selected="true"')}${opt('SvelteKit')}${opt('Nuxt.js')}${opt('Astro')}<div class="empty-row" hidden>No framework found.</div></div></div>
</div>`],
Select: ['Forms', 300, `
<div class="row" style="align-items:flex-start;gap:24px">
  <div class="pop-host" data-vdp="popup"><button class="input select-trigger" data-vdp-trigger aria-haspopup="listbox"><span data-vdp-value class="ph">Select a fruit</span>${I['chevrons-up-down']}</button>
    <div class="pop listbox" role="listbox" data-vdp="listbox"><div role="group"><div class="grp-lbl">Fruits</div>${opt('Apple')}${opt('Banana')}${opt('Blueberry')}${opt('Grapes', ' aria-disabled="true"')}${opt('Pineapple')}</div><div class="sep" style="height:1px;margin:4px -4px"></div><div role="group"><div class="grp-lbl">Vegetables</div>${opt('Carrot')}${opt('Potato')}</div></div></div>
  <button class="input select-trigger" aria-invalid="true" style="width:180px"><span>Invalid</span>${I['chevrons-up-down']}</button>
  <button class="input select-trigger" disabled style="width:180px;opacity:.5"><span class="ph">Disabled</span>${I['chevrons-up-down']}</button>
</div>`],
Command: ['Navigation', 330, `
<div class="command" data-vdp="command">
  <div class="search">${I['search']}<input placeholder="Type a command or search…" aria-label="Command"></div>
  <div role="listbox">
    <div role="group"><div class="grp-lbl">Suggestions</div>
      <div class="opt" role="option">${I['calendar']}<span class="nm">Calendar</span></div><div class="opt" role="option">${I['search']}<span class="nm">Search Emoji</span></div><div class="opt" role="option">${I['bot']}<span class="nm">Ask the assistant</span></div></div>
    <div class="sep" style="height:1px;margin:4px -4px"></div>
    <div role="group"><div class="grp-lbl">Settings</div>
      <div class="opt" role="option">${I['user-round']}<span class="nm">Profile</span><span class="sc">⌘P</span></div><div class="opt" role="option">${I['mail']}<span class="nm">Mail</span><span class="sc">⌘B</span></div><div class="opt" role="option">${I['settings-2']}<span class="nm">Settings</span><span class="sc">⌘S</span></div></div>
    <div class="empty-row" hidden>No results found.</div>
  </div>
  <div class="muted-text" style="font-size:12px;padding:4px 12px 8px" data-vdp-out aria-live="polite">↑↓ to move, Enter to run</div>
</div>`],
NavigationMenu: ['Navigation', 260, `
<ul class="navmenu">
  <li class="pop-host" data-vdp="popup" data-vdp-hover><button class="nm-trigger" data-vdp-trigger aria-expanded="false">Getting started ${I['chevron-down']}</button>
    <div class="pop nm-panel"><a class="nm-link" href="#" onclick="return false">Introduction<span>Re-usable components built with Tailwind CSS.</span></a><a class="nm-link" href="#" onclick="return false">Installation<span>How to install dependencies and structure your app.</span></a><a class="nm-link" href="#" onclick="return false">Typography<span>Styles for headings, paragraphs, lists…</span></a><a class="nm-link" href="#" onclick="return false">Theming<span>Light and dark tokens wired in.</span></a></div></li>
  <li class="pop-host" data-vdp="popup" data-vdp-hover><button class="nm-trigger" data-vdp-trigger aria-expanded="false">Components ${I['chevron-down']}</button>
    <div class="pop nm-panel"><a class="nm-link" href="#" onclick="return false">Alert Dialog<span>A modal that interrupts the user.</span></a><a class="nm-link" href="#" onclick="return false">Hover Card<span>Preview content behind a link.</span></a><a class="nm-link" href="#" onclick="return false">Progress<span>Completion of a task.</span></a><a class="nm-link" href="#" onclick="return false">Tabs<span>Layered sections of content.</span></a></div></li>
  <li><a class="nm-trigger" href="#" onclick="return false" style="text-decoration:none">Docs</a></li>
</ul>`],
Breadcrumb: ['Navigation', 110, `
<nav aria-label="Breadcrumb"><ol class="crumbs">
  <li><a href="#" onclick="return false">Home</a></li><li class="sepc" aria-hidden="true">${I['chevron-right']}</li>
  <li class="pop-host" data-vdp="popup"><button class="btn ghost icon xs" data-vdp-trigger aria-label="Show more">${I['ellipsis']}</button><div class="pop menu" role="menu" data-vdp="menu" style="width:160px">${mi('Documentation')}${mi('Themes')}${mi('GitHub')}</div></li>
  <li class="sepc" aria-hidden="true">${I['chevron-right']}</li><li><a href="#" onclick="return false">Components</a></li><li class="sepc" aria-hidden="true">${I['chevron-right']}</li><li><span aria-current="page">Breadcrumb</span></li>
</ol></nav>
<nav aria-label="Breadcrumb" style="margin-top:16px"><ol class="crumbs"><li><a href="#" onclick="return false">Home</a></li><li aria-hidden="true">•</li><li><a href="#" onclick="return false">Docs</a></li><li aria-hidden="true">•</li><li><span aria-current="page">Dot separator</span></li></ol></nav>`],
Pagination: ['Navigation', 80, `
<nav aria-label="Pagination"><ul class="pager" data-vdp="pagination" data-current="1">
  <li><button class="btn ghost" data-prev>${I['chevron-left']}Previous</button></li>
  <li><button class="btn ghost" data-page>1</button></li><li><button class="btn ghost" data-page>2</button></li><li><button class="btn ghost" data-page>3</button></li>
  <li><span class="btn ghost icon" aria-hidden="true" style="pointer-events:none">${I['ellipsis']}</span></li>
  <li><button class="btn ghost" data-next>Next${I['chevron-right']}</button></li>
</ul></nav>`],
Sidebar: ['Navigation', 340, `
<div class="sidebar-demo">
  <aside class="sb" data-vdp="sidebar">
    <div class="sb-head"><span class="sb-logo">${I['gallery-vertical-end']}</span><div class="sb-txt"><div class="sb-name">Acme Inc</div><div class="sb-sub">Enterprise</div></div></div>
    <div class="sb-label">Platform</div>
    <button class="sb-btn active" data-nav aria-current="page">${I['terminal']}<span class="sb-txt">Playground</span></button>
    <button class="sb-btn" data-nav>${I['bot']}<span class="sb-txt">Models</span></button>
    <button class="sb-btn" data-nav>${I['book-open']}<span class="sb-txt">Documentation</span></button>
    <button class="sb-btn" data-nav>${I['settings-2']}<span class="sb-txt">Settings</span></button>
    <button class="sb-btn" data-vdp-collapse aria-expanded="true" style="margin-top:auto">${I['panel-left']}<span class="sb-txt">Collapse</span></button>
  </aside>
  <div class="sb-main"><div class="sb-bar"><span class="label">Playground</span></div><div class="skel" style="height:80px"></div><div class="skel" style="height:80px"></div></div>
</div>`],
Accordion: ['Layout', 260, `
<div class="accordion" data-vdp="accordion" data-type="single">
  <div class="acc-item open"><h3 style="margin:0"><button class="acc-trigger" aria-expanded="true"><span>Is it accessible?</span>${I['chevron-down']}</button></h3><div class="acc-panel">Yes. It adheres to the WAI-ARIA design pattern.</div></div>
  <div class="acc-item"><h3 style="margin:0"><button class="acc-trigger"><span>Is it styled?</span>${I['chevron-down']}</button></h3><div class="acc-panel">Yes. It comes with default styles that match the other components.</div></div>
  <div class="acc-item"><h3 style="margin:0"><button class="acc-trigger"><span>Is it animated?</span>${I['chevron-down']}</button></h3><div class="acc-panel">Yes. It's animated by default, but you can disable it.</div></div>
  <div class="acc-item"><h3 style="margin:0"><button class="acc-trigger" disabled><span>Disabled item</span>${I['chevron-down']}</button></h3><div class="acc-panel">Hidden.</div></div>
</div>`],
Collapsible: ['Layout', 220, `
<div class="coll" data-vdp-scope>
  <div class="coll-head"><span class="h">Order #4189</span><button class="btn ghost icon" aria-expanded="false" aria-controls="coll-more" data-vdp="reveal" aria-label="Toggle details">${I['chevrons-up-down']}</button></div>
  <div class="kv"><span class="k">Status</span><span>Shipped</span></div>
  <div id="coll-more" class="col" style="gap:8px"><div class="kv"><span class="k">Carrier</span><span>DHL Express</span></div><div class="kv"><span class="k">Tracking</span><span>JD014600006281</span></div></div>
</div>`],
ScrollArea: ['Layout', 260, `
<div class="row" style="align-items:flex-start;gap:24px">
  <div class="scroll" style="height:200px;width:180px" tabindex="0"><div style="padding:16px"><div class="label" style="margin-bottom:8px">Tags</div>${Array.from({ length: 30 }, (_, i) => `<div style="padding:6px 0;border-bottom:1px solid var(--border);font-size:14px">v1.2.0-beta.${30 - i}</div>`).join('')}</div></div>
  <div class="scroll" style="width:280px" tabindex="0"><div style="display:flex;gap:16px;padding:16px;width:max-content">${['Ornella Binni', 'Tom Byrom', 'Vladimir Malyavko', 'Ana Silva'].map(n => `<figure style="margin:0"><div class="skel" style="width:120px;height:150px"></div><figcaption class="desc" style="font-size:12px;padding-top:8px">Photo by <b style="color:var(--foreground)">${n}</b></figcaption></figure>`).join('')}</div></div>
</div>`],
Popover: ['Overlays', 280, `
<div class="pop-host" data-vdp="popup" data-vdp-start-open><button class="btn outline" data-vdp-trigger aria-haspopup="dialog">Open popover</button>
  <div class="pop panel-pop" role="dialog" aria-label="Dimensions"><div class="ttl">Dimensions</div><div class="desc" style="margin-bottom:12px">Set the dimensions for the layer.</div>
    <div class="col" style="gap:8px">${['Width', 'Max. width', 'Height'].map((l, i) => `<label class="row" style="gap:12px;flex-wrap:nowrap"><span class="label" style="width:88px;flex:none;white-space:nowrap">${l}</span><input class="input" style="height:28px" value="${['100%', '300px', '25px'][i]}"></label>`).join('')}</div></div></div>`],
HoverCard: ['Overlays', 200, `
<p style="margin:0">Built by <span class="pop-host" data-vdp="popup" data-vdp-hover><button class="ui-link" data-vdp-trigger>@nextjs</button>
  <span class="pop panel-pop hovercard" role="tooltip"><span class="avatar">NJ</span><span style="display:block"><span class="ttl" style="display:block">@nextjs</span><span style="display:block">The React Framework – created and maintained by @vercel.</span><span class="meta" style="display:block">Joined December 2021</span></span></span></span>. Hover the link.</p>`],
Sheet: ['Overlays', 380, `
<div class="sheet-stage dialog-root" data-vdp="dialog-root" data-vdp-start-open>
  <button class="btn outline" data-vdp-open>Open sheet</button>
  <div class="scrim"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t">
    <div class="hd"><div class="title"><span id="sh-t">Edit profile</span><button class="btn ghost icon sm" aria-label="Close" data-vdp-close>${I['x']}</button></div><div class="desc">Make changes to your profile here. Click save when you're done.</div></div>
    <div class="bd"><div class="field" style="max-width:none"><label class="label" for="sn">Name</label><input id="sn" class="input" value="Pedro Duarte"></div><div class="field" style="max-width:none"><label class="label" for="su">Username</label><input id="su" class="input" value="@peduarte"></div></div>
    <div class="ft"><button class="btn" data-vdp-close>Save changes</button><button class="btn outline" data-vdp-close>Close</button></div>
  </div></div>
</div>`],
Drawer: ['Overlays', 380, `
<div class="sheet-stage dialog-root" data-vdp="dialog-root" data-vdp-start-open>
  <button class="btn outline" data-vdp-open>Open drawer</button>
  <div class="scrim"><div class="drawer" role="dialog" aria-modal="true" aria-labelledby="dr-t">
    <div class="handle"></div>
    <div class="hd"><div class="title" id="dr-t">Move goal</div><div class="desc">Set your daily activity goal.</div></div>
    <div style="display:flex;align-items:center;justify-content:center;gap:16px;padding-bottom:16px"><button class="btn outline icon rounded" aria-label="Decrease">${I['minus']}</button><span style="font:700 48px/1 var(--font-sans)">350</span><button class="btn outline icon rounded" aria-label="Increase">${I['plus']}</button></div>
    <div class="ft"><button class="btn" data-vdp-close>Submit</button><button class="btn outline" data-vdp-close>Cancel</button></div>
  </div></div>
</div>`],
Field: ['Forms', 380, `
<fieldset style="border:0;margin:0;padding:0;max-width:420px" class="col">
  <legend class="label" style="font-size:16px;line-height:24px;margin-bottom:4px">Payment method</legend>
  <div class="desc" style="margin-top:-8px">All transactions are secure and encrypted.</div>
  <div class="field" style="max-width:none"><label class="label" for="fn">Name on card</label><input id="fn" class="input" placeholder="Evil Rabbit"></div>
  <div class="field" style="max-width:none"><label class="label" for="cn">Card number</label><input id="cn" class="input" placeholder="1234 5678 9012 3456" aria-invalid="true" aria-describedby="cn-e"><div class="desc" id="cn-e" style="color:var(--text-destructive)">Enter a valid card number.</div></div>
  <div class="row" style="gap:16px;flex-wrap:nowrap"><div class="field" style="flex:1"><label class="label" for="mm">Month</label><input id="mm" class="input" placeholder="MM"></div><div class="field" style="flex:1"><label class="label" for="yy">Year</label><input id="yy" class="input" placeholder="YYYY"></div><div class="field" style="flex:1"><label class="label" for="cvv">CVV</label><input id="cvv" class="input" placeholder="123"></div></div>
  <div class="sep" style="height:1px"></div>
  <div class="choice" data-vdp="choice">${CHK('true', 'Same as shipping address')}<span class="label">Same as shipping address</span></div>
</fieldset>`],
Label: ['Forms', 90, `
<div class="col"><div class="choice" data-vdp="choice">${CHK('false', 'Accept terms and conditions')}<span class="label">Accept terms and conditions</span></div>
<div class="field"><label class="label" for="lb-u">Username <span class="req">*</span></label><input id="lb-u" class="input" placeholder="@shadcn"></div></div>`],
InputOTP: ['Forms', 110, `
<div class="otp" data-vdp="otp" role="group" aria-label="One-time password"><span class="otp-group">${'<input inputmode="numeric" maxlength="1" aria-label="Digit">'.repeat(3)}</span><span class="dash">${I['minus']}</span><span class="otp-group">${'<input inputmode="numeric" maxlength="1" aria-label="Digit">'.repeat(3)}</span></div>
<div class="desc" style="margin-top:8px" data-vdp-readout>Enter your one-time password.</div>`],
Slider: ['Forms', 220, `
<div class="row" style="gap:40px;align-items:flex-start">
  <div class="col" style="gap:16px;width:280px">
    <div><div class="row" style="justify-content:space-between;margin-bottom:12px"><span class="label">Volume</span><span class="desc" data-vdp-readout></span></div><div class="slider" data-vdp="slider" data-value="50" aria-label="Volume"><span class="track"></span><span class="range"></span><span class="thumb" aria-label="Volume"></span></div></div>
    <div><div class="row" style="justify-content:space-between;margin-bottom:12px"><span class="label">Price range</span><span class="desc" data-vdp-readout></span></div><div class="slider" data-vdp="slider" data-value="25,75" data-step="5"><span class="track"></span><span class="range"></span><span class="thumb" aria-label="Minimum"></span><span class="thumb" aria-label="Maximum"></span></div></div>
    <div><span class="label" style="display:block;margin-bottom:12px">Disabled</span><div class="slider" data-vdp="slider" data-value="40" data-disabled><span class="track"></span><span class="range"></span><span class="thumb" aria-label="Disabled"></span></div></div>
  </div>
  <div class="slider vertical" data-vdp="slider" data-value="60"><span class="track"></span><span class="range"></span><span class="thumb" aria-label="Vertical"></span></div>
</div>`],
Progress: ['Feedback', 100, `
<div style="width:320px"><div class="row" style="justify-content:space-between;margin-bottom:12px"><span class="label">Upload progress</span><span class="label" data-vdp-readout>13%</span></div><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" data-vdp="progress"><span class="range" style="width:13%"></span></div></div>`],
Empty: ['Feedback', 270, `
<div class="empty"><div class="eh"><span class="eicon">${I['cloud']}</span><div class="et">Cloud Storage Empty</div><div class="desc">Upload files to your cloud storage to access them anywhere.</div></div><button class="btn outline sm">${I['upload']}Upload Files</button></div>`],
AspectRatio: ['Layout', 230, `
<div class="row" style="align-items:flex-start;gap:16px">
  <div style="width:192px"><div class="ratio" style="aspect-ratio:1/1"><div style="display:grid;place-items:center;color:var(--muted-foreground)">1 / 1</div></div></div>
  <div style="width:288px"><div class="ratio" style="aspect-ratio:16/9"><div style="display:grid;place-items:center;color:var(--muted-foreground)">16 / 9</div></div></div>
  <div style="width:112px"><div class="ratio" style="aspect-ratio:9/16"><div style="display:grid;place-items:center;color:var(--muted-foreground)">9 / 16</div></div></div>
</div>`],
Carousel: ['Data display', 360, `
<div class="row" style="gap:40px;align-items:center">
  <div class="carousel" data-vdp="carousel" tabindex="0" aria-roledescription="carousel"><div class="car-view"><div class="car-track">${[1, 2, 3, 4, 5].map(n => `<div class="car-slide" aria-roledescription="slide">${n}</div>`).join('')}</div></div>
    <button class="btn outline icon rounded nav prev" data-prev aria-label="Previous slide">${I['arrow-left']}</button><button class="btn outline icon rounded nav next" data-next aria-label="Next slide">${I['arrow-right']}</button></div>
</div>
<div class="carousel" data-vdp="carousel" data-per="3" style="width:420px;margin-top:16px"><div class="car-view"><div class="car-track">${[1, 2, 3, 4, 5, 6].map(n => `<div class="car-slide">${n}</div>`).join('')}</div></div>
  <button class="btn outline icon rounded nav prev" data-prev aria-label="Previous slide">${I['arrow-left']}</button><button class="btn outline icon rounded nav next" data-next aria-label="Next slide">${I['arrow-right']}</button></div>`],
Table: ['Data display', 330, `
<div class="tbl-wrap" style="max-width:560px"><table class="tbl"><caption>A list of your recent invoices.</caption>
<thead><tr><th>Invoice</th><th>Status</th><th>Method</th><th class="num">Amount</th><th></th></tr></thead>
<tbody>${[['INV001', 'Paid', 'Credit Card', '$250.00'], ['INV002', 'Pending', 'PayPal', '$150.00'], ['INV003', 'Unpaid', 'Bank Transfer', '$350.00'], ['INV004', 'Paid', 'Credit Card', '$450.00']].map(r => `<tr><td style="font-weight:500">${r[0]}</td><td><span class="badge ${r[1] === 'Paid' ? 'secondary' : r[1] === 'Unpaid' ? 'destructive' : 'outline'}">${r[1]}</span></td><td>${r[2]}</td><td class="num">${r[3]}</td><td style="width:40px"><span class="pop-host" data-vdp="popup"><button class="btn ghost icon sm" data-vdp-trigger aria-label="Row actions">${I['ellipsis']}</button><span class="pop menu align-end" role="menu" data-vdp="menu" style="width:150px">${mi('Edit')}${mi('Duplicate')}${mi('Delete', '', '', ' style="color:var(--text-destructive)"')}</span></span></td></tr>`).join('')}</tbody>
<tfoot><tr><td colspan="3">Total</td><td class="num">$1,200.00</td><td></td></tr></tfoot></table></div>`],
DataTable: ['Data display', 380, `
<div data-vdp="datatable" style="max-width:600px">
  <div class="row" style="justify-content:space-between;margin-bottom:12px"><input class="input" data-filter placeholder="Filter emails…" style="width:240px"><button class="btn outline sm">Columns ${I['chevron-down']}</button></div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th style="width:32px"><button type="button" class="check" role="checkbox" aria-checked="false" data-vdp="check" data-select-all aria-label="Select all">${I['check']}</button></th><th>Status</th><th><button class="sortb" data-sort>Email ${I['arrow-up-down']}</button></th><th class="num">Amount</th></tr></thead>
  <tbody>${[['success', 'ken99@example.com', 316], ['success', 'abe45@example.com', 242], ['processing', 'monserrat44@example.com', 837], ['success', 'silas22@example.com', 874], ['failed', 'carmella@example.com', 721]].map(r => `<tr data-amount="${r[2]}"><td>${CHK('false', 'Select row')}</td><td style="text-transform:capitalize">${r[0]}</td><td data-email style="text-transform:lowercase">${r[1]}</td><td class="num" style="font-weight:500">$${r[2].toFixed(2)}</td></tr>`).join('')}</tbody></table></div>
  <div class="row" style="justify-content:space-between;margin-top:12px"><span class="desc" data-vdp-out aria-live="polite"></span><span class="row" style="gap:8px"><button class="btn outline sm" disabled>Previous</button><button class="btn outline sm">Next</button></span></div>
</div>`],
Chart: ['Data display', 330, `
<div class="chart" data-vdp="chart">
  <div class="ch-head"><div class="ch-ttl"><div class="t">Bar Chart – Interactive</div><div class="desc">Showing total visitors for the last 3 months</div></div>
    <div class="ch-tabs"><button data-series="desktop" aria-pressed="true"><span>Desktop</span><b>24,828</b></button><button data-series="mobile" aria-pressed="false"><span>Mobile</span><b>25,010</b></button></div></div>
  ${(() => { const L = ['Apr 1', 'Apr 8', 'Apr 15', 'Apr 22', 'Apr 29', 'May 6', 'May 13', 'May 20', 'May 27', 'Jun 3', 'Jun 10', 'Jun 17', 'Jun 24']; const D = [222, 97, 167, 242, 373, 301, 245, 409, 59, 261, 327, 292, 342], M = [150, 180, 120, 260, 290, 340, 180, 320, 110, 190, 350, 210, 380]; const bw = 26, gap = 14, H = 150; const g = (arr, cls, s) => `<g data-g="${s}"${s === 'mobile' ? ' style="display:none"' : ''}>` + arr.map((v, i) => `<rect class="${cls}" x="${i * (bw + gap) + 4}" y="${H - v / 420 * H}" width="${bw}" height="${v / 420 * H}" rx="4" data-v="${v}" data-l="${L[i]}" data-s="${s === 'desktop' ? 'Desktop' : 'Mobile'}"/>`).join('') + '</g>'; return `<svg viewBox="0 0 ${13 * (bw + gap)} 170" preserveAspectRatio="none" role="img" aria-label="Visitors per week">${[0, 50, 100].map(y => `<line class="grid" x1="0" x2="${13 * (bw + gap)}" y1="${y}" y2="${y}"/>`).join('')}${g(D, 'c2', 'desktop')}${g(M, 'c1', 'mobile')}${L.filter((_, i) => i % 3 === 0).map((l, k) => `<text class="ax" x="${k * 3 * (bw + gap) + 4}" y="166">${l}</text>`).join('')}</svg>`; })()}
  <div class="ch-tip" hidden></div>
</div>`],
CodeBlock: ['Chat', 300, `
<div class="codeblock" data-vdp-scope>
  <div class="cb-head"><span class="fn">${I['file-code']}app/api/chat/route.ts</span><button class="btn ghost icon xs" aria-label="Copy" data-vdp="copy">${I['copy']}</button></div>
  <pre class="cb-body" data-copy-src>${[['1', 'import { streamText } from "ai"', ''], ['2', '', ''], ['3', 'export async function POST(req: Request) {', ''], ['4', '  const { messages } = await req.json()', 'hl'], ['5', '  const result = streamText({ model, messages })', 'hl'], ['6', '  return result.toDataStreamResponse()', ''], ['7', '}', '']].map(([n, c, k]) => `<div class="cb-line ${k}"><span class="n">${n}</span><span>${c.replace(/</g, '&lt;')}</span></div>`).join('')}</pre>
  <div id="cb-more" hidden><pre class="cb-body" style="padding-top:0">${[['8', '', ''], ['9', '// Allow streaming responses up to 30 seconds', ''], ['10', 'export const maxDuration = 30', '']].map(([n, c]) => `<div class="cb-line"><span class="n">${n}</span><span>${c}</span></div>`).join('')}</pre></div>
  <div class="cb-more"><button class="btn ghost xs" aria-controls="cb-more" aria-expanded="false" data-vdp="reveal">Show more</button></div>
</div>`],
Questionnaire: ['Chat', 400, `
<div class="questionnaire" data-vdp="questionnaire" tabindex="0">
  <div class="q-top"><span data-q-count></span><span>Press A–D or click</span></div><div class="q-bar"><span></span></div>
  <div class="q-step"><div class="q-title">How often do you ship UI changes?</div><div class="q-list" role="radiogroup">
    ${[['A', 'Daily', 'Several deploys a day'], ['B', 'Weekly', 'A regular release train'], ['C', 'Monthly', 'Bigger, batched releases'], ['D', 'Rarely', 'Only when something breaks']].map(([k, l, d]) => `<button class="q-choice" role="radio" aria-checked="false" data-key="${k}"><span class="ind"></span><span class="body">${l}<span class="sub">${d}</span></span><span class="key">${k}</span></button>`).join('')}</div></div>
  <div class="q-step" data-multi><div class="q-title">Which surfaces use the design system? <span class="desc">(choose any)</span></div><div class="q-list">
    ${[['A', 'Web app'], ['B', 'Marketing site'], ['C', 'Mobile'], ['D', 'Internal tools']].map(([k, l]) => `<button class="q-choice" role="checkbox" aria-checked="false" data-key="${k}"><span class="ind"></span><span class="body">${l}</span><span class="key">${k}</span></button>`).join('')}</div></div>
  <div class="q-step"><div class="q-title">Anything else? <span class="desc">(optional)</span></div><textarea class="input textarea" placeholder="Type your answer…" style="width:100%"></textarea></div>
  <div class="q-step"><div class="empty" style="border-style:solid;max-width:none"><div class="eh"><span class="eicon">${I['check']}</span><div class="et">Thanks!</div><div class="desc">Your answers were recorded.</div></div></div></div>
  <div class="q-nav"><button class="btn ghost" data-q-back>Back</button><button class="btn" data-q-next>Next</button></div>
</div>`],
MessageScroller: ['Chat', 400, `
<div class="scroller" data-vdp="scroller">
  <div class="ms-head">Design review</div>
  <div class="ms-list" aria-live="polite">
    ${[['secondary', 'Can you check the focus states in dark mode?', 'AI', 0], ['primary', 'Sure — which components?', 'OP', 1], ['secondary', 'Dialog, menu and drawer. Each renders focusable controls inside a layered surface.', 'AI', 0], ['primary', 'Dialog and drawer are fine.', 'OP', 1], ['secondary', 'And the menu?', 'AI', 0], ['primary', 'The menu needs its hover and focus tokens split.', 'OP', 1]].map(([v, t, w, e]) => `<div class="msg${e ? ' end' : ''}"><span class="avatar sm">${w}</span><div class="stack"><span class="bubble ${v}">${t}</span></div></div>`).join('')}
  </div>
  <button class="btn outline sm rounded ms-jump" hidden>${I['arrow-down']}Jump to latest</button>
  <form class="ms-form"><input class="input" placeholder="Send a message…" aria-label="Message"><button class="btn icon rounded ms-send" aria-label="Send">${I['arrow-up']}</button></form>
</div>`],
};
for (const [comp, [group, h, body]] of Object.entries(P)) {
  fs.mkdirSync(`ds/project/components/${comp}`, { recursive: true });
  fs.writeFileSync(`ds/project/components/${comp}/preview.html`, doc(comp, group, h, body));
}
console.log(Object.keys(P).length, 'previews');
