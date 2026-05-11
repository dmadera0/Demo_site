/**
 * Demosite.com — Chat Widget
 * demo-widget.js
 *
 * Vanilla JS widget modeled on serenity-widget.js.
 * Calls: POST {apiUrl}/prod/demosite
 */
(function (global) {
  'use strict';

  var cfg = {};
  var sessionId = null;
  var isOpen = false;
  var isTyping = false;

  function uid() {
    return 'sess-' + Math.random().toString(36).slice(2, 10) + '-' + Date.now();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shadeColor(hex, pct) {
    var num = parseInt(hex.replace('#', ''), 16);
    var r = Math.min(255, Math.max(0, (num >> 16) + pct));
    var g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + pct));
    var b = Math.min(255, Math.max(0, (num & 0xff) + pct));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  function injectStyles(primary) {
    var dark = shadeColor(primary, -25);
    var style = document.createElement('style');
    style.id = 'demosite-widget-styles';
    style.textContent = [
      ':root{--dw-primary:' + primary + ';--dw-dark:' + dark + ';--dw-surface:#ffffff;--dw-bg:#f8f9fa;--dw-border:#e5e7eb;--dw-text:#1a1a1a;--dw-muted:#4b5563;}',
      '#dw-launcher{position:fixed;bottom:24px;right:24px;width:56px;height:56px;border-radius:50%;background:var(--dw-primary);border:none;cursor:pointer;box-shadow:0 4px 18px rgba(0,0,0,0.25);display:flex;align-items:center;justify-content:center;transition:transform .2s,box-shadow .2s;z-index:99999;outline:none;}',
      '#dw-launcher:hover{transform:scale(1.08);box-shadow:0 6px 26px rgba(0,0,0,0.32);}',
      '#dw-launcher:active{transform:scale(0.96);}',
      '#dw-launcher.open .dw-icon-chat{display:none;}',
      '#dw-launcher.open .dw-icon-close{display:block !important;}',
      '#dw-badge{position:absolute;top:-3px;right:-3px;background:#ef4444;color:#fff;width:18px;height:18px;border-radius:50%;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;border:2px solid #fff;}',
      '#dw-panel{position:fixed;bottom:92px;right:24px;width:360px;max-width:calc(100vw - 32px);height:520px;max-height:calc(100vh - 116px);background:var(--dw-surface);border-radius:16px;box-shadow:0 8px 40px rgba(0,0,0,0.16);display:flex;flex-direction:column;overflow:hidden;z-index:99998;transform:translateY(12px) scale(0.97);opacity:0;pointer-events:none;transition:transform .25s cubic-bezier(.34,1.56,.64,1),opacity .2s ease;}',
      '#dw-panel.visible{transform:translateY(0) scale(1);opacity:1;pointer-events:auto;}',
      '#dw-header{background:linear-gradient(135deg,var(--dw-dark),var(--dw-primary));padding:14px 16px;display:flex;align-items:center;gap:11px;flex-shrink:0;}',
      '#dw-avatar{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;}',
      '#dw-header-text{flex:1;}',
      '#dw-agent-name{font-size:14px;font-weight:600;color:#fff;line-height:1.2;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}',
      '#dw-status{font-size:11px;color:rgba(255,255,255,0.78);display:flex;align-items:center;gap:5px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}',
      '.dw-dot{width:7px;height:7px;border-radius:50%;background:#4ade80;display:inline-block;}',
      '#dw-close-btn{background:none;border:none;cursor:pointer;color:rgba(255,255,255,0.8);padding:4px;border-radius:6px;display:flex;align-items:center;justify-content:center;}',
      '#dw-messages{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}',
      '#dw-messages::-webkit-scrollbar{width:4px;}',
      '#dw-messages::-webkit-scrollbar-thumb{background:var(--dw-border);border-radius:4px;}',
      '.dw-msg{display:flex;gap:8px;max-width:86%;}',
      '.dw-msg.user{align-self:flex-end;flex-direction:row-reverse;}',
      '.dw-bubble{padding:10px 13px;border-radius:14px;font-size:13.5px;line-height:1.55;word-break:break-word;}',
      '.dw-msg.bot .dw-bubble{background:var(--dw-bg);border:1px solid var(--dw-border);color:var(--dw-text);border-bottom-left-radius:4px;}',
      '.dw-msg.user .dw-bubble{background:var(--dw-primary);color:#fff;border-bottom-right-radius:4px;}',
      '#dw-typing{display:flex;gap:8px;max-width:86%;}',
      '#dw-typing .dw-bubble{display:flex;gap:5px;align-items:center;}',
      '.dw-dot-a{width:7px;height:7px;border-radius:50%;background:var(--dw-muted);animation:dwBounce 1.2s infinite ease-in-out;}',
      '.dw-dot-a:nth-child(2){animation-delay:.2s;}',
      '.dw-dot-a:nth-child(3){animation-delay:.4s;}',
      '#dw-input-area{padding:12px 13px;border-top:1px solid var(--dw-border);display:flex;gap:8px;align-items:flex-end;background:var(--dw-surface);flex-shrink:0;}',
      '#dw-input{flex:1;resize:none;border:1.5px solid var(--dw-border);border-radius:10px;padding:9px 12px;font-size:13.5px;font-family:inherit;color:var(--dw-text);background:var(--dw-bg);outline:none;max-height:100px;overflow-y:auto;line-height:1.5;transition:border-color .15s;}',
      '#dw-input:focus{border-color:var(--dw-primary);}',
      '#dw-input::placeholder{color:var(--dw-muted);}',
      '#dw-send{width:36px;height:36px;border-radius:50%;background:var(--dw-primary);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:background .15s,transform .1s;}',
      '#dw-send:hover{background:var(--dw-dark);}',
      '#dw-send:active{transform:scale(0.93);}',
      '#dw-send:disabled{background:var(--dw-border);cursor:default;}',
      '#dw-footer{text-align:center;padding:5px 0 9px;font-size:10.5px;color:var(--dw-muted);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}',
      '@keyframes dwBounce{0%,60%,100%{transform:translateY(0);}30%{transform:translateY(-5px);}}',
      '@media(max-width:480px){#dw-panel{right:12px;bottom:84px;width:calc(100vw - 24px);}#dw-launcher{right:16px;bottom:16px;}}'
    ].join('');
    document.head.appendChild(style);
  }

  function buildWidget() {
    var launcher = document.createElement('button');
    launcher.id = 'dw-launcher';
    launcher.setAttribute('aria-label', 'Open chat');
    launcher.innerHTML =
      '<svg class="dw-icon-chat" width="22" height="22" fill="none" viewBox="0 0 24 24">' +
      '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<svg class="dw-icon-close" width="18" height="18" fill="none" viewBox="0 0 24 24" style="display:none">' +
      '<path d="M18 6 6 18M6 6l12 12" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>' +
      '<span id="dw-badge" style="display:none">1</span>';

    var panel = document.createElement('div');
    panel.id = 'dw-panel';
    panel.setAttribute('role', 'dialog');
    panel.innerHTML =
      '<div id="dw-header">' +
        '<div id="dw-avatar">💬</div>' +
        '<div id="dw-header-text">' +
          '<div id="dw-agent-name">' + escapeHtml(cfg.agentName) + '</div>' +
          '<div id="dw-status"><span class="dw-dot"></span>Online</div>' +
        '</div>' +
        '<button id="dw-close-btn" aria-label="Close chat">' +
          '<svg width="16" height="16" fill="none" viewBox="0 0 24 24">' +
          '<path d="M18 6 6 18M6 6l12 12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>' +
        '</button>' +
      '</div>' +
      '<div id="dw-messages" role="log" aria-live="polite"></div>' +
      '<div id="dw-input-area">' +
        '<textarea id="dw-input" placeholder="Type a message…" rows="1" maxlength="2000"></textarea>' +
        '<button id="dw-send" disabled aria-label="Send">' +
          '<svg width="15" height="15" fill="none" viewBox="0 0 24 24">' +
          '<path d="m22 2-11 11M22 2 15 22l-4-9-9-4 20-7z" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
      '</div>' +
      '<div id="dw-footer">Powered by <strong>Demosite</strong></div>';

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    launcher.addEventListener('click', togglePanel);
    panel.querySelector('#dw-close-btn').addEventListener('click', closePanel);

    var input = panel.querySelector('#dw-input');
    var sendBtn = panel.querySelector('#dw-send');

    input.addEventListener('input', function () {
      sendBtn.disabled = !input.value.trim();
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 100) + 'px';
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (!sendBtn.disabled) sendMessage();
      }
    });

    sendBtn.addEventListener('click', sendMessage);
  }

  function openPanel() {
    isOpen = true;
    document.getElementById('dw-panel').classList.add('visible');
    document.getElementById('dw-launcher').classList.add('open');
    document.getElementById('dw-launcher').setAttribute('aria-label', 'Close chat');
    document.getElementById('dw-badge').style.display = 'none';
    document.getElementById('dw-input').focus();
  }

  function closePanel() {
    isOpen = false;
    document.getElementById('dw-panel').classList.remove('visible');
    document.getElementById('dw-launcher').classList.remove('open');
    document.getElementById('dw-launcher').setAttribute('aria-label', 'Open chat');
  }

  function togglePanel() {
    if (isOpen) closePanel(); else openPanel();
  }

  function appendMessage(role, text) {
    var msgs = document.getElementById('dw-messages');
    var typing = document.getElementById('dw-typing');
    if (typing) typing.remove();
    var wrap = document.createElement('div');
    wrap.className = 'dw-msg ' + role;
    var safe = escapeHtml(text).replace(/\n/g, '<br>');
    wrap.innerHTML = '<div class="dw-bubble">' + safe + '</div>';
    msgs.appendChild(wrap);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function showTyping() {
    var msgs = document.getElementById('dw-messages');
    var el = document.createElement('div');
    el.id = 'dw-typing';
    el.className = 'dw-msg bot';
    el.innerHTML = '<div class="dw-bubble"><span class="dw-dot-a"></span><span class="dw-dot-a"></span><span class="dw-dot-a"></span></div>';
    msgs.appendChild(el);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function sendMessage() {
    var input = document.getElementById('dw-input');
    var sendBtn = document.getElementById('dw-send');
    var text = input.value.trim();
    if (!text || isTyping) return;

    input.value = '';
    input.style.height = 'auto';
    sendBtn.disabled = true;
    appendMessage('user', text);
    isTyping = true;
    showTyping();

    /* Mirrors serenity-widget.js pattern exactly */
    var base = cfg.apiUrl.replace(/\/$/, '');
    var endpoint = base + '/prod/demosite';

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: sessionId, userId: cfg.tenantId, message: text })
    })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        isTyping = false;
        var reply = (data && data.response) ? data.response : 'Sorry, I could not get a response. Please try again.';
        appendMessage('bot', reply);
      })
      .catch(function () {
        isTyping = false;
        var typing = document.getElementById('dw-typing');
        if (typing) typing.remove();
        appendMessage('bot', 'Connection failed. Please check your internet and try again.');
      });
  }

  function init(options) {
    if (!options || !options.apiUrl) {
      console.error('[DemoWidget] apiUrl is required.');
      return;
    }
    cfg = {
      tenantId:        options.tenantId        || 'demosite',
      apiUrl:          options.apiUrl,
      primaryColor:    options.primaryColor     || '#2563eb',
      agentName:       options.agentName        || 'Demosite Support',
      greetingMessage: options.greetingMessage  || 'Hi! Welcome to Demosite. How can we help?',
      position:        options.position         || 'bottom-right'
    };
    sessionId = uid();

    function setup() {
      injectStyles(cfg.primaryColor);
      buildWidget();
      setTimeout(function () {
        appendMessage('bot', cfg.greetingMessage);
        var badge = document.getElementById('dw-badge');
        if (badge && !isOpen) badge.style.display = 'flex';
      }, 800);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setup);
    } else {
      setup();
    }
  }

  global.DemoChat = { init: init };

}(window));