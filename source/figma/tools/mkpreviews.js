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
const esc = h => h.replace(/"/g, '&quot;');
const CHK = c => `<button type="button" class="check" role="checkbox" aria-checked="${c}" data-vdp="check"${c==='dis'?' disabled':''}>${I['check']}</button>`;
const P = {
Button: ['Actions', 210, `
<div class="col">
  <div class="row"><button class="btn">Button</button><button class="btn outline">Outline</button><button class="btn secondary">Secondary</button><button class="btn ghost">Ghost</button><button class="btn destructive">Destructive</button><button class="btn link">Link</button></div>
  <div class="row"><button class="btn xs">Extra small</button><button class="btn sm">Small</button><button class="btn">Default</button><button class="btn lg">Large</button><button class="btn" disabled>Disabled</button></div>
  <div class="row"><button class="btn outline">Open ${I['arrow-up-right']}</button><button class="btn secondary" data-vdp="loading" data-vdp-loading-html="${esc(SPIN)}Saving">Save (click me)</button><button class="btn outline rounded">Rounded</button><button class="btn icon outline" aria-label="Add">${I['plus']}</button><button class="btn icon sm" aria-label="Add">${I['circle-fading-plus']}</button></div>
  <div class="muted-text" style="font-size:12px">Hover: filled buttons drop to 80% opacity, outline and ghost fill with muted. Tab to see the focus ring.</div>
</div>`],
ButtonGroup: ['Actions', 120, `
<div class="col">
  <div class="group"><button class="btn outline">Archive</button><button class="btn outline">Report</button><button class="btn outline">Snooze</button><button class="btn outline icon" aria-label="More">${I['ellipsis']}</button></div>
  <div class="group"><button class="btn secondary sm">Copy</button><button class="btn secondary sm icon" aria-label="Options">${I['chevron-down']}</button></div>
</div>`],
Toggle: ['Actions', 130, `
<div class="col">
  <div class="row"><button class="tgl outline" aria-pressed="false" data-vdp="toggle">Toggle</button><button class="tgl outline" aria-pressed="true" data-vdp="toggle">On</button><button class="tgl" aria-pressed="false" data-vdp="toggle">Ghost</button><button class="tgl outline" aria-pressed="false" disabled>Disabled</button></div>
  <div class="group" data-vdp-group="single" role="group" aria-label="Alignment"><button class="tgl outline" aria-pressed="true" data-vdp="toggle">Left</button><button class="tgl outline" aria-pressed="false" data-vdp="toggle">Center</button><button class="tgl outline" aria-pressed="false" data-vdp="toggle">Right</button></div>
</div>`],
Badge: ['Data display', 72, `
<div class="row"><span class="badge">Default</span><span class="badge secondary">Secondary</span><span class="badge destructive">Destructive</span><span class="badge outline">Outline</span><span class="badge ghost">Ghost</span><span class="badge secondary">${I['badge-check']}Verified</span><span class="badge outline">${SPIN}Syncing</span></div>`],
Input: ['Forms', 230, `
<div class="col">
  <div class="field"><label class="label" for="em">Email <span class="req">*</span></label><input id="em" class="input" type="email" placeholder="m@example.com"><div class="desc">We'll never share your email.</div></div>
  <div class="row"><input class="input" style="width:200px" placeholder="Type here"><input class="input" style="width:200px" aria-invalid="true" value="Invalid"><input class="input" style="width:200px" placeholder="Disabled" disabled></div>
</div>`],
InputGroup: ['Forms', 100, `
<div class="col">
  <label class="ig">${I['search']}<input placeholder="Search…" aria-label="Search"><span class="kbd">⌘</span><span class="kbd">K</span></label>
  <label class="ig"><span class="addon">https://</span><input placeholder="example.com" aria-label="Website">${I['info']}</label>
</div>`],
Textarea: ['Forms', 130, `
<div class="field"><label class="label" for="msg">Message</label><textarea id="msg" class="input textarea" placeholder="Type your message here."></textarea></div>`],
NativeSelect: ['Forms', 72, `
<div class="row"><span class="nselect-wrap"><select class="input nselect" aria-label="Fruit"><option>Native Select</option><option>Apple</option><option>Banana</option><optgroup label="Citrus"><option>Orange</option></optgroup></select>${I['chevron-down']}</span><span class="nselect-wrap"><select class="input nselect" aria-invalid="true" aria-label="Invalid"><option>Invalid</option></select>${I['chevron-down']}</span></div>`],
Checkbox: ['Forms', 130, `
<div class="col">
  <div class="choice" data-vdp="choice">${CHK('true')}<span><span class="label">Accept terms and conditions</span><br><span class="desc">By clicking this checkbox, you agree to the terms.</span></span></div>
  <div class="choice" data-vdp="choice">${CHK('false')}<span class="label">Enable notifications</span></div>
  <div class="row"><button type="button" class="check invalid" role="checkbox" aria-checked="false" aria-invalid="true" data-vdp="check" aria-label="Invalid">${I['check']}</button><button type="button" class="check" role="checkbox" aria-checked="false" disabled aria-label="Disabled">${I['check']}</button></div>
</div>`],
RadioGroup: ['Forms', 110, `
<div class="col" role="radiogroup" aria-label="Density" data-vdp="radiogroup">
  <div class="choice" data-vdp="choice"><button type="button" class="radio" role="radio" aria-checked="true" aria-label="Default"></button><span class="label">Default</span></div>
  <div class="choice" data-vdp="choice"><button type="button" class="radio" role="radio" aria-checked="false" aria-label="Comfortable"></button><span class="label">Comfortable</span></div>
  <div class="choice" data-vdp="choice"><button type="button" class="radio" role="radio" aria-checked="false" aria-label="Compact"></button><span class="label">Compact</span></div>
</div>`],
Switch: ['Forms', 90, `
<div class="col">
  <div class="choice" style="align-items:center" data-vdp="choice"><button type="button" class="switch" role="switch" aria-checked="true" data-vdp="check" aria-label="Airplane mode"></button><span class="label">Airplane mode</span></div>
  <div class="row"><button type="button" class="switch" role="switch" aria-checked="false" data-vdp="check" aria-label="Default"></button><button type="button" class="switch sm" role="switch" aria-checked="false" data-vdp="check" aria-label="Small"></button><button type="button" class="switch" role="switch" aria-checked="true" disabled aria-label="Disabled"></button></div>
</div>`],
Card: ['Layout', 300, `
<div class="card">
  <div class="hd"><div class="title">Login to your account</div><div class="desc">Enter your email below to login to your account</div></div>
  <div class="bd"><div class="field"><label class="label" for="ce">Email</label><input id="ce" class="input" placeholder="m@example.com"></div></div>
  <div class="ft"><button class="btn">Login</button><button class="btn outline">Login with Google</button></div>
</div>`],
Dialog: ['Overlays', 320, `
<div class="dialog-root" data-vdp="dialog-root" data-vdp-start-open>
  <button class="btn outline" data-vdp-open>Open dialog</button>
  <div class="scrim"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dt">
    <div class="hd"><div class="title"><span id="dt">Login to your account</span><button class="btn ghost icon xs" aria-label="Close" data-vdp-close>${I['x']}</button></div><div class="desc">Enter your email below to login to your account</div></div>
    <div class="bd"><div class="field" style="max-width:none"><label class="label" for="de">Email</label><input id="de" class="input" placeholder="m@example.com"></div></div>
    <div class="ft"><button class="btn" data-vdp-close>Login</button><button class="btn outline" data-vdp-close>Cancel</button></div>
  </div></div>
</div>`],
AlertDialog: ['Overlays', 300, `
<div class="dialog-root" data-vdp="dialog-root" data-vdp-start-open>
  <button class="btn outline" data-vdp-open>Share project</button>
  <div class="scrim" data-vdp-modal><div class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="at" style="width:320px">
    <div class="hd"><div class="title" id="at">Share this project?</div><div class="desc">Anyone with the link will be able to view and edit this project.</div></div>
    <div class="ft"><button class="btn outline" data-vdp-close>Cancel</button><button class="btn" data-vdp-close>Continue</button></div>
  </div></div>
</div>`],
Alert: ['Feedback', 190, `
<div class="col">
  <div class="alert" role="status"><div><div class="t">${I['circle-check']}Account updated successfully</div><div class="d">Your profile information has been saved. Changes will be reflected immediately.</div></div></div>
  <div class="alert destructive" role="alert"><div><div class="t">${I['info']}Payment failed</div><div class="d">Your card was declined. Update your billing details and try again.</div></div></div>
</div>`],
Toast: ['Feedback', 100, `
<div class="toast" role="status" data-vdp-removable><div style="flex:1"><div class="t">Event has been created</div><div class="d">Sunday, December 03, 2023 at 9:00 AM</div></div><button class="btn ghost icon sm" aria-label="Close" data-vdp="remove">${I['x']}</button></div>`],
Tabs: ['Navigation', 170, `
<div class="col">
  <div data-vdp-tabs-scope><div class="tabs" role="tablist" data-vdp="tabs"><button class="tab on" role="tab" aria-controls="p1">Overview</button><button class="tab" role="tab" aria-controls="p2">Analytics</button><button class="tab" role="tab" aria-controls="p3">Reports</button><button class="tab" role="tab" disabled style="opacity:.5">Disabled</button></div>
  <div id="p1" class="panel" role="tabpanel">Overview panel</div><div id="p2" class="panel" role="tabpanel">Analytics panel</div><div id="p3" class="panel" role="tabpanel">Reports panel</div></div>
  <div class="tabs line" role="tablist" data-vdp="tabs"><button class="tab on" role="tab">Overview</button><button class="tab" role="tab">Analytics</button><button class="tab" role="tab">Reports</button></div>
</div>`],
Tooltip: ['Overlays', 110, `
<div class="row" style="gap:16px;padding-top:44px"><span class="tip-host" data-vdp="tooltip"><button class="btn outline">Hover me</button><span class="tip-pop tip" role="tooltip"><span class="box">Add to library</span><span class="arrow"></span></span></span><span class="tip-host" data-vdp="tooltip"><button class="btn outline">Save</button><span class="tip-pop tip" role="tooltip"><span class="box">Save <span class="kbd">⌘</span><span class="kbd">S</span></span><span class="arrow"></span></span></span></div>`],
Kbd: ['Data display', 60, `
<div class="row"><span class="kbd">⇧</span><span class="kbd">⌘</span><span class="kbd">K</span><span class="desc">Use <span class="kbd">Ctrl</span> + <span class="kbd">B</span> to toggle the sidebar</span></div>`],
Avatar: ['Data display', 80, `
<div class="row"><span class="avatar sm">CN</span><span class="avatar">CN<span class="dot"></span></span><span class="avatar lg">LR</span><span class="avatars"><span class="avatar">AB</span><span class="avatar">CD</span><span class="avatar">EF</span><span class="avatar">+3</span></span></div>`],
Item: ['Data display', 170, `
<div class="col">
  <div class="item outline"><div class="body"><div class="t">Create an account</div><div class="desc">Set up your workspace in a few steps.</div></div><button class="btn outline sm">Action</button></div>
  <a class="item outline" href="#" onclick="return false"><span class="media">${I['bell']}</span><div class="body"><div class="t">Notifications</div><div class="desc">You have 3 unread messages.</div></div>${I['chevron-right']}</a>
</div>`],
DropdownMenu: ['Overlays', 200, `
<div class="menu" role="menu"><button class="mi" role="menuitem">${I['user-round']}Profile<span class="sc">⇧⌘P</span></button><button class="mi" role="menuitem">${I['settings-2']}Settings<span class="sc">⌘S</span></button><button class="mi" role="menuitem">${I['command']}Keyboard shortcuts</button><div class="sep" style="height:1px;margin:4px -4px"></div><button class="mi destructive" role="menuitem">${I['delete']}Delete</button></div>`],
Spinner: ['Feedback', 60, `
<div class="row">${['12', '16', '20', '24'].map(s => SPIN.replace('<svg ', `<svg style="width:${s}px;height:${s}px" `)).join('')}<button class="btn sm" disabled>${SPIN}Loading</button></div>`],
Skeleton: ['Feedback', 90, `
<div class="row" style="align-items:flex-start"><div class="skel" style="width:40px;height:40px;border-radius:var(--radius-full)"></div><div class="col" style="gap:8px"><div class="skel" style="width:240px;height:16px"></div><div class="skel" style="width:180px;height:16px"></div></div></div>`],
Separator: ['Layout', 90, `
<div class="col" style="max-width:320px"><div><div class="label">VDP System</div><div class="desc">A shadcn/ui based kit.</div></div><div class="sep" role="separator" style="height:1px"></div><div class="row" style="height:20px">Blog<div class="sep" style="width:1px;align-self:stretch"></div>Docs<div class="sep" style="width:1px;align-self:stretch"></div>Source</div></div>`],
Bubble: ['Chat', 400, `
<div class="col" style="gap:10px" data-vdp-scope>
  <div><span class="bubble primary">This is the default primary bubble.</span></div>
  <div><span class="bubble secondary">This is the secondary variant.</span></div>
  <div><span class="bubble tinted">This one is tinted. The tint is a softer color derived from the primary color.</span></div>
  <div><span class="bubble outline">We can also use an outlined variant.</span></div>
  <div><span class="bubble muted"><span id="long" class="clamp">The accessibility review found two focus states that were visually too subtle in dark mode. I checked the dialog, menu, and drawer paths because each one renders focusable controls inside a layered surface. The dialog and drawer are fine. The menu needs the hover and focus tokens split so keyboard focus stays visible.</span><button class="more" aria-expanded="false" aria-controls="long" data-vdp="collapsible">Show more</button></span></div>
  <div style="padding-bottom:16px"><span class="bubble destructive">Or a destructive variant with a reaction.<span class="reactions">👍 😮 +2</span></span></div>
</div>`],
Message: ['Chat', 210, `
<div class="col" style="max-width:520px">
  <div class="msg"><span class="avatar">AI</span><div class="stack"><div class="meta">Assistant</div><span class="bubble secondary">The dialog and drawer are fine. The menu needs its hover and focus tokens split.</span><div class="meta"><button class="btn ghost icon xs" aria-label="Copy">${I['file-text']}</button><button class="btn ghost icon xs" aria-label="Retry">${I['arrow-left']}</button></div></div></div>
  <div class="msg end"><span class="avatar">OP</span><div class="stack"><span class="bubble primary">Great, let's split them.</span><div class="meta">Read 9:41</div></div></div>
</div>`],
Attachment: ['Chat', 150, `
<div class="col">
  <div class="attach" data-vdp-removable><span class="media">${I['file-text']}</span><div class="body"><div class="t">quarterly-report.pdf</div><div class="d">PDF · 2.4 MB</div></div><button class="btn ghost icon sm" aria-label="Remove" data-vdp="remove">${I['x']}</button></div>
  <div class="attach error" data-vdp-removable><span class="media">${I['file-code']}</span><div class="body"><div class="t">route.ts</div><div class="d">Upload failed</div></div><button class="btn ghost icon sm" aria-label="Remove" data-vdp="remove">${I['x']}</button></div>
</div>`],
Marker: ['Chat', 90, `
<div class="col"><div class="marker" role="separator"><span class="rule"></span>${I['chevron-down']}<span>Marker content</span><span class="rule"></span></div><div class="marker">${SPIN}<span>Thinking…</span></div></div>`],
Trace: ['Chat', 120, `
<div class="col" style="gap:2px"><div class="trace">${I['terminal']}<span class="t">Ran node --version</span><span class="stat">+48 −12</span></div><div class="trace">${I['search']}<span class="t">Searched 4 sources</span><span class="stat">+12 −0</span></div><div class="trace destructive">${I['info']}<span class="t">Command failed</span><span class="stat">+0 −3</span></div><div class="muted-text" style="font-size:12px;padding:4px 8px">Hover a line: its title turns foreground.</div></div>`],
};
for (const [comp, [group, h, body]] of Object.entries(P)) {
  fs.mkdirSync(`ds/project/components/${comp}`, { recursive: true });
  fs.writeFileSync(`ds/project/components/${comp}/preview.html`, doc(comp, group, h, body));
}
console.log(Object.keys(P).length, 'previews');
