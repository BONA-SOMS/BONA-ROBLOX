import { lua, lauxlib, lualib, to_luastring, to_jsstring } from 'fengari';
import './style.css';

const $ = (id) => document.getElementById(id);
const editor = $('editor');
const output = $('output');
const scriptsKey = 'bona-roblox-scripts-v1';
let scripts = JSON.parse(localStorage.getItem(scriptsKey) || 'null') || [
  { id: 'main', name: 'Main.lua', code: '-- BONA Roblox workspace\n-- Roblox Luau snippets can be prepared here for Studio.\nprint("Hello from BONA!")\nlocal total = 10 + 25\nprint("Total:", total)' }
];
let activeId = scripts[0].id;

function active() { return scripts.find(s => s.id === activeId) || scripts[0]; }
function persist() { localStorage.setItem(scriptsKey, JSON.stringify(scripts)); }
function renderScripts() {
  $('scriptList').innerHTML = '';
  scripts.forEach(s => {
    const b = document.createElement('button');
    b.className = 'script-item' + (s.id === activeId ? ' active' : '');
    b.innerHTML = '<span class="lua-icon">λ</span><span></span>';
    b.querySelector('span:nth-child(2)').textContent = s.name;
    b.onclick = () => switchScript(s.id);
    $('scriptList').appendChild(b);
  });
}
function switchScript(id) {
  active().code = editor.value;
  activeId = id;
  editor.value = active().code;
  $('currentName').textContent = active().name;
  renderScripts();
  updateLines();
  updateCursor();
}
function updateLines() {
  const count = editor.value.split('\n').length;
  $('lineNumbers').textContent = Array.from({length: count}, (_, i) => i + 1).join('\n');
}
function log(message, kind = '') {
  const row = document.createElement('div');
  row.className = 'log ' + kind;
  row.textContent = message;
  output.appendChild(row);
  output.scrollTop = output.scrollHeight;
}
function clearOutput() { output.innerHTML = ''; }
function newScript() {
  const s = { id: String(Date.now()) + Math.random(), name: 'Script' + (scripts.length + 1) + '.lua', code: '-- New Roblox Luau script\nprint("Hello from BONA")' };
  scripts.push(s);
  persist();
  switchScript(s.id);
}
function runLua() {
  clearOutput();
  log('Starting local standard-Lua sandbox…', 'system');
  const L = lauxlib.luaL_newstate();
  lualib.luaL_openlibs(L);
  lua.lua_pushjsfunction(L, (state) => {
    const n = lua.lua_gettop(state);
    const parts = [];
    for (let i = 1; i <= n; i++) {
      const s = lauxlib.luaL_tolstring(state, i, null);
      parts.push(to_jsstring(s));
      lua.lua_pop(state, 1);
    }
    log(parts.join('\t'));
    return 0;
  });
  lua.lua_setglobal(L, to_luastring('print'));
  const loadStatus = lauxlib.luaL_loadstring(L, to_luastring(editor.value));
  if (loadStatus !== lua.LUA_OK) {
    log(to_jsstring(lua.lua_tojsstring(L, -1) || to_luastring('Lua compile error')), 'error');
    lua.lua_close(L);
    return;
  }
  const status = lua.lua_pcall(L, 0, lua.LUA_MULTRET, 0);
  if (status !== lua.LUA_OK) {
    const err = lua.lua_tojsstring(L, -1);
    log(err ? to_jsstring(err) : 'Lua runtime error', 'error');
  } else {
    log('Finished.', 'success');
  }
  lua.lua_close(L);
}
function exportScript() {
  active().code = editor.value;
  persist();
  const blob = new Blob([editor.value], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = active().name.replace(/[^a-zA-Z0-9._-]/g, '_');
  a.click();
  URL.revokeObjectURL(url);
  log('Exported ' + active().name, 'success');
}
function insertSnippet(value) {
  const start = editor.selectionStart;
  const end = editor.selectionEnd;
  editor.setRangeText(value, start, end, 'end');
  editor.focus();
  active().code = editor.value;
  updateLines();
  updateCursor();
}
editor.addEventListener('input', () => { active().code = editor.value; updateLines(); });
editor.addEventListener('scroll', () => { $('lineNumbers').scrollTop = editor.scrollTop; });
editor.addEventListener('keyup', updateCursor);
editor.addEventListener('click', updateCursor);
function updateCursor() {
  const before = editor.value.slice(0, editor.selectionStart).split('\n');
  $('cursorStatus').textContent = 'Ln ' + before.length + ', Col ' + (before[before.length - 1].length + 1);
}
$('newScript').onclick = $('newSide').onclick = newScript;
$('saveBtn').onclick = () => { active().code = editor.value; persist(); log('Saved ' + active().name, 'success'); };
$('runBtn').onclick = runLua;
$('clearBtn').onclick = clearOutput;
$('exportBtn').onclick = exportScript;
$('apiBtn').onclick = () => { $('apiPanel').hidden = !$('apiPanel').hidden; };
$('closeApi').onclick = () => { $('apiPanel').hidden = true; };
document.querySelectorAll('.snippet').forEach(button => {
  button.addEventListener('click', () => insertSnippet(button.dataset.insert.replace(/\\n/g, '\n')));
});
$('floatingBtn').onclick = () => {
  if (window.BonaAndroid && window.BonaAndroid.enableFloatingPanel) {
    window.BonaAndroid.enableFloatingPanel();
  } else {
    log('Floating companion is available in the installed Android APK, not the browser preview.', 'system');
  }
};
editor.value = active().code;
$('currentName').textContent = active().name;
renderScripts();
updateLines();
updateCursor();
