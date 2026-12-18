window.__ModuleLoader__.load({
  id: 'dsh-deepseek-cat-ledger',
  factory(require) {
    const React = require('react');
    const { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } = React;
    const h = React.createElement;
    const NS = 'naimao-wallet';
    const STORAGE_KEY = 'naimao-wallet:v2';
    const LEGACY_KEY = 'naimao-wallet:v1';
    const POSITION_KEY = 'naimao-wallet:position:v1';
    const ROOT_WIDTH = 184;
    const ROOT_HEIGHT = 190;
    const PANEL_WIDTH = 312;
    const REMIND_EVERY_MS = 25000;
    const AUTO_REFRESH_MS = 60000;
    const CLIENT_VERSION = '1.1.0';

    const DICT = {
      zh: {
        'pet.label': 'Deepseek小猫记账本：点击查看 DeepSeek 花费',
        'pet.hint': '点我看花费 · 拖我换位置',
        'badge.today': '今日已花',
        'notice.spend': '记好啦，又花了一笔！',
        'notice.spendNear': '记好啦，预算快见底啦！本月已花',
        'notice.spendOver': '记好啦，预算告急！本月已超出',
        'notice.dsSpend': 'DeepSeek 刚花了',
        'notice.dsToday': 'DeepSeek 今日已花',
        'notice.dsEmpty': 'DeepSeek 今天还没花钱',
        'notice.overShort': '本月已超预算',
        'notice.nearShort': '预算快见底啦',
        'notice.today': '今日已花',
        'notice.empty': '今天还没花钱，真棒！',
        'notice.over': '预算告急！本月已超出',
        'notice.near': '预算快见底啦，本月已花',
        'notice.autoReady': 'DeepSeek 已连接，开始自动记账',
        'notice.autoUpToDate': '余额已是最新',
        'notice.autoSignedOut': '还没登录 DeepSeek，暂时无法自动记账',
        'notice.autoFailed': '暂时读不到 DeepSeek 余额，稍后再试',
        'notice.autoUnsupported': '当前钱包币种暂不支持自动记账',
        'panel.kicker': '奶猫替你盯着 DeepSeek 钱包',
        'panel.title': 'Deepseek小猫记账本',
        'panel.close': '关闭 Deepseek小猫记账本面板',
        'panel.today': '今天花了',
        'panel.month': '本月已花',
        'panel.noBudget': '还没设月预算',
        'panel.budget': '月预算',
        'panel.overBy': '已超出',
        'auto.title': 'DeepSeek 自动账单',
        'auto.loading': '正在读取 DeepSeek 余额…',
        'auto.balance': '账户余额',
        'auto.refresh': '刷新 DeepSeek 余额',
        'auto.refreshShort': '刷新',
        'auto.syncing': '同步中…',
        'auto.synced': '已同步',
        'auto.signedOut': '登录 DeepSeek 后自动记账',
        'auto.failed': '暂时读不到余额，稍后自动重试',
        'auto.unsupported': '暂不支持当前钱包币种',
        'auto.baseline': '已连接，等待第一笔余额变化',
        'auto.estimate': '按余额减少额估算；充值、赠送增加不计为花费，非 DSH 的 DeepSeek 消费也会计入。',
        'auto.auto': 'DeepSeek 自动',
        'auto.manual': '手动记账',
        'form.amount': '这笔花了多少',
        'form.amountPlaceholder': '0.00',
        'form.notePlaceholder': '备注（可选），例如：奶茶',
        'form.add': '记一笔',
        'form.invalid': '请输入 0.01 到 999999999.99 之间的金额，最多两位小数。',
        'budget.open': '设置月预算',
        'budget.edit': '修改月预算',
        'budget.none': '未设置',
        'budget.label': '每月预算',
        'budget.placeholder': '例如 1500',
        'budget.save': '保存',
        'budget.cancel': '取消',
        'budget.invalid': '请输入有效预算，最多两位小数；留空或 0 可清除预算。',
        'budget.saved': '预算已记下，奶猫会替你盯紧。',
        'budget.cleared': '已清除月预算，奶猫先不管预算啦。',
        'budget.clearHint': '留空或填 0 可清除月预算。',
        'manual.title': '顺手记一笔其他花费（可选）',
        'manual.hint': '不是 DeepSeek 消费的日常开销，可以记在这里。',
        'list.title': '今日手动明细',
        'list.count': '笔',
        'list.empty': '今天还没有手动记录。',
        'list.defaultNote': '一笔花费',
        'list.delete': '删除这笔记录',
        'list.total': '手动合计',
        'footer.local': '余额与账本只保存在本机浏览器',
      },
      en: {
        'pet.label': 'Deepseek Cat Ledger: click to view DeepSeek spending',
        'pet.hint': 'Click for spending · drag to move',
        'badge.today': 'Spent today',
        'notice.spend': 'Logged! Another little purchase.',
        'notice.spendNear': 'Logged! Budget is nearly gone. Spent this month:',
        'notice.spendOver': 'Logged — budget alert! Over by',
        'notice.dsSpend': 'DeepSeek just spent',
        'notice.dsToday': 'DeepSeek spent today:',
        'notice.dsEmpty': 'DeepSeek has spent nothing today',
        'notice.overShort': 'over budget this month by',
        'notice.nearShort': 'budget is nearly gone',
        'notice.today': 'Spent today:',
        'notice.empty': 'Nothing spent today. Nice!',
        'notice.over': 'Budget alert! Over by',
        'notice.near': 'Budget is nearly gone. Spent this month:',
        'notice.autoReady': 'DeepSeek connected. Tracking automatically.',
        'notice.autoUpToDate': 'Balance is up to date',
        'notice.autoSignedOut': 'Sign in to DeepSeek to track spending automatically',
        'notice.autoFailed': 'Could not read the DeepSeek balance. Retrying soon.',
        'notice.autoUnsupported': 'This wallet currency is not supported yet',
        'panel.kicker': 'Your little DeepSeek wallet watchdog',
        'panel.title': 'Deepseek Cat Ledger',
        'panel.close': 'Close Deepseek Cat Ledger panel',
        'panel.today': 'Spent today',
        'panel.month': 'This month',
        'panel.noBudget': 'No monthly budget yet',
        'panel.budget': 'Budget',
        'panel.overBy': 'Over by',
        'auto.title': 'DeepSeek auto ledger',
        'auto.loading': 'Reading your DeepSeek balance…',
        'auto.balance': 'Account balance',
        'auto.refresh': 'Refresh DeepSeek balance',
        'auto.refreshShort': 'Sync',
        'auto.syncing': 'Syncing…',
        'auto.synced': 'Synced',
        'auto.signedOut': 'Sign in to DeepSeek for auto tracking',
        'auto.failed': 'Balance unavailable; retrying soon',
        'auto.unsupported': 'This wallet currency is not supported',
        'auto.baseline': 'Connected, waiting for the first balance change',
        'auto.estimate': 'Estimated from balance decreases. Top-ups and bonus increases are not counted as spending. DeepSeek use outside DSH is included.',
        'auto.auto': 'DeepSeek auto',
        'auto.manual': 'Manual entries',
        'form.amount': 'How much was this purchase?',
        'form.amountPlaceholder': '0.00',
        'form.notePlaceholder': 'Note (optional), e.g. milk tea',
        'form.add': 'Log it',
        'form.invalid': 'Enter an amount from 0.01 to 999999999.99 with at most two decimals.',
        'budget.open': 'Set monthly budget',
        'budget.edit': 'Edit monthly budget',
        'budget.none': 'Not set',
        'budget.label': 'Monthly budget',
        'budget.placeholder': 'e.g. 1500',
        'budget.save': 'Save',
        'budget.cancel': 'Cancel',
        'budget.invalid': 'Enter a valid budget with at most two decimals, or leave it blank / use 0 to clear it.',
        'budget.saved': 'Budget saved. Naimao will keep an eye on it.',
        'budget.cleared': 'Monthly budget cleared.',
        'budget.clearHint': 'Leave blank or enter 0 to clear the monthly budget.',
        'manual.title': 'Log another expense (optional)',
        'manual.hint': 'Use this for everyday spending that is not DeepSeek usage.',
        'list.title': 'Today’s manual entries',
        'list.count': 'entries',
        'list.empty': 'No manual entries today.',
        'list.defaultNote': 'Purchase',
        'list.delete': 'Delete this entry',
        'list.total': 'Manual total',
        'footer.local': 'Balances and ledger stay in this browser',
      },
    };

    // A pear-shaped Naimao redrawn from the reference the user supplied:
    // a yellow pear body, wide black eyes with pale green rings, tiny smile,
    // pointed ears, a tail nub and little paws.
    const NAIMAO_ART = [
      '<defs>',
      '<radialGradient id="nm-pear-grad" cx=".42" cy=".25" r=".9"><stop offset="0" stop-color="#FFE879"/><stop offset=".55" stop-color="#FFD746"/><stop offset="1" stop-color="#ECB52A"/></radialGradient>',
      '<linearGradient id="nm-foot-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE26C"/><stop offset="1" stop-color="#F2BA2D"/></linearGradient>',
      '<radialGradient id="nm-belly-glow" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#FFE15C" stop-opacity=".7"/><stop offset="1" stop-color="#FFE15C" stop-opacity="0"/></radialGradient>',
      '<linearGradient id="nm-ear-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFDE59"/><stop offset="1" stop-color="#F4BC30"/></linearGradient>',
      '</defs>',
      '<ellipse cx="103" cy="175" rx="76" ry="8" fill="#4D3118" opacity=".16"/>',
      '<g class="nm-tail">',
      '<ellipse cx="31" cy="134" rx="18" ry="19" fill="#E9B229"/>',
      '<ellipse cx="31" cy="130" rx="12" ry="11" fill="#FFE15E" opacity=".7"/>',
      '</g>',
      '<g class="nm-ear-left">',
      '<path d="M64 63 C59 52 56 36 58 25 C59 20 63 18 67 21 C77 29 85 39 91 49 Z" fill="url(#nm-ear-grad)" stroke="#B77B20" stroke-width="1.6" stroke-linejoin="round"/>',
      '<path d="M66 51 C64 43 63 35 65 29 C70 34 77 41 81 47 Z" fill="#F4B332"/>',
      '</g>',
      '<g class="nm-ear-right">',
      '<path d="M116 46 C124 36 133 27 141 20 C145 17 149 19 150 24 C152 36 148 51 141 61 Z" fill="url(#nm-ear-grad)" stroke="#B77B20" stroke-width="1.6" stroke-linejoin="round"/>',
      '<path d="M132 45 C137 39 142 33 145 29 C146 37 144 45 141 51 Z" fill="#F4B332"/>',
      '</g>',
      '<g class="nm-body">',
      '<path d="M100 39 C79 39 66 53 59 71 C52 89 45 107 37 123 C26 142 36 157 66 163 C97 169 131 168 157 162 C180 157 187 143 176 123 C165 105 153 89 145 70 C137 51 122 39 100 39 Z" fill="url(#nm-pear-grad)" stroke="#BF8628" stroke-width="1.5"/>',
      '<ellipse cx="103" cy="130" rx="51" ry="29" fill="url(#nm-belly-glow)"/>',
      '<ellipse cx="89" cy="54" rx="24" ry="8" fill="#FFF4AA" opacity=".34" transform="rotate(-10 89 54)"/>',
      '<ellipse cx="79" cy="164" rx="21" ry="9.5" fill="url(#nm-foot-grad)" stroke="#B77B20" stroke-width="1.4"/>',
      '<path d="M69 167v7M79 168v7M89 167v7" stroke="#B77B20" stroke-width="2.1" stroke-linecap="round"/>',
      '<ellipse cx="148" cy="162" rx="19" ry="9" fill="url(#nm-foot-grad)" stroke="#B77B20" stroke-width="1.4"/>',
      '<path d="M140 165v7M149 166v7M158 165v7" stroke="#B77B20" stroke-width="2.1" stroke-linecap="round"/>',
      '</g>',
      '<g class="nm-face">',
      '<circle cx="74" cy="78" r="14.5" fill="#DDE6A2" stroke="#B2B86A" stroke-width="1.4"/>',
      '<circle cx="74" cy="78" r="11.5" fill="#C5D57B"/>',
      '<circle cx="74" cy="78" r="6.3" fill="#1D211A"/>',
      '<circle cx="71.4" cy="75.3" r="1.7" fill="#FFFFFF" opacity=".7"/>',
      '<circle cx="132" cy="70" r="14" fill="#DDE6A2" stroke="#B2B86A" stroke-width="1.4"/>',
      '<circle cx="132" cy="70" r="11" fill="#C5D57B"/>',
      '<circle cx="132" cy="70" r="6.1" fill="#1D211A"/>',
      '<circle cx="129.5" cy="67.4" r="1.7" fill="#FFFFFF" opacity=".7"/>',
      '<path d="M95 100 Q104 107 119 98" fill="none" stroke="#8D671F" stroke-width="2.7" stroke-linecap="round"/>',
      '<path d="M91 99 Q94 101 96 103M122 98 Q119 101 117 103" fill="none" stroke="#8D671F" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>',
      '</g>',
    ].join('');

    const CSS = [
      '.nm-wallet-root{position:fixed;width:184px;height:190px;color:var(--dsw-alias-label-primary);font-family:inherit;z-index:40;user-select:none;-webkit-user-select:none}',
      '.nm-pet-button{display:block;width:184px;height:166px;padding:0;margin:0;border:0;border-radius:36px;background:transparent;color:inherit;cursor:grab;touch-action:none;transform-origin:50% 92%;animation:nm-sway 4.6s ease-in-out infinite;outline:none}',
      '.nm-pet-button:active{cursor:grabbing}',
      '.nm-pet-button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}',
      '.nm-pet-svg{display:block;width:184px;height:170px;margin-top:-2px;overflow:visible;pointer-events:none}',
      '.nm-pet-wrap.nm-pulse-spend .nm-pet-button{animation:nm-spend .66s cubic-bezier(.36,.07,.19,.97) 2}',
      '.nm-pet-wrap.nm-pulse-remind .nm-pet-button{animation:nm-remind 1.25s ease-in-out 1}',
      '.nm-pet-wrap.nm-pulse-greet .nm-pet-button{animation:nm-greet .8s ease-in-out 1}',
      '.nm-tail{transform-box:fill-box;transform-origin:100% 55%;animation:nm-tail 2.3s ease-in-out infinite}',
      '.nm-ear-left{transform-box:fill-box;transform-origin:70% 100%;animation:nm-ear-left 3.8s ease-in-out infinite}',
      '.nm-ear-right{transform-box:fill-box;transform-origin:30% 100%;animation:nm-ear-right 3.8s ease-in-out infinite}',
      '.nm-spend-badge{display:flex;align-items:center;justify-content:center;gap:5px;box-sizing:border-box;min-width:150px;max-width:260px;margin:-6px auto 0;padding:5px 11px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:18px;white-space:nowrap;cursor:pointer;box-shadow:0 5px 16px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent)}',
      '.nm-spend-badge:hover{border-color:var(--dsw-alias-border-l2)}',
      '.nm-spend-badge:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
      '.nm-badge-dot{width:7px;height:7px;flex:0 0 auto;border-radius:50%;background:var(--dsw-alias-state-success-primary)}',
      '.nm-badge-label{color:var(--dsw-alias-label-secondary);font-size:11px}',
      '.nm-badge-value{font-weight:700;font-variant-numeric:tabular-nums}',
      '.nm-spend-badge.nm-is-near .nm-badge-dot{background:var(--dsw-alias-state-warn-primary)}',
      '.nm-spend-badge.nm-is-over{border-color:var(--dsw-alias-state-error-primary)}',
      '.nm-spend-badge.nm-is-over .nm-badge-dot{background:var(--dsw-alias-state-error-primary)}',
      '.nm-spend-badge.nm-is-over .nm-badge-value{color:var(--dsw-alias-state-error-primary)}',
      '.nm-notice{position:absolute;bottom:160px;z-index:2;width:max-content;max-width:230px;padding:7px 11px;border:1px solid var(--dsw-alias-border-l1);border-radius:14px 14px 5px 14px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);font-size:12px;line-height:18px;text-align:left;box-shadow:0 6px 18px color-mix(in srgb,var(--dsw-alias-label-primary) 14%,transparent);pointer-events:none;animation:nm-pop .22s ease-out both}',
      '.nm-notice b{font-variant-numeric:tabular-nums;font-weight:700}',
      '.nm-notice.nm-notice-over{border-color:var(--dsw-alias-state-error-primary)}',
      '.nm-panel{position:absolute;box-sizing:border-box;padding:14px;border:1px solid var(--dsw-alias-border-l1);border-radius:18px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:0 18px 48px color-mix(in srgb,var(--dsw-alias-label-primary) 20%,transparent);overflow-y:auto;overscroll-behavior:contain;user-select:text;-webkit-user-select:text;cursor:default;animation:nm-panel-in .16s ease-out both;outline:none}',
      '.nm-panel-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:11px}',
      '.nm-panel-kicker{color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:15px;letter-spacing:.02em}',
      '.nm-panel-title{font-size:17px;font-weight:700;line-height:23px}',
      '.nm-icon-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:20px;line-height:1;cursor:pointer}',
      '.nm-icon-btn:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}',
      '.nm-icon-btn:focus-visible,.nm-primary:focus-visible,.nm-secondary:focus-visible,.nm-quick:focus-visible,.nm-linkbtn:focus-visible,.nm-delete:focus-visible,.nm-refresh-btn:focus-visible,.nm-manual-summary:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
      '.nm-total-card{padding:11px 12px;margin-bottom:7px;border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:var(--dsw-alias-bg-layer-1)}',
      '.nm-total-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}',
      '.nm-total-label{color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px}',
      '.nm-total-value{margin:1px 0 3px;font-size:28px;font-weight:750;line-height:35px;letter-spacing:-.025em;font-variant-numeric:tabular-nums}',
      '.nm-total-card.nm-is-over .nm-total-value{color:var(--dsw-alias-state-error-primary)}',
      '.nm-refresh-btn{display:inline-flex;align-items:center;gap:4px;flex:0 0 auto;margin-top:2px;padding:4px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:10.5px;line-height:16px;cursor:pointer;white-space:nowrap}',
      '.nm-refresh-btn:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}',
      '.nm-refresh-btn .nm-refresh-icon{display:inline-block;font-size:14px;line-height:1}',
      '.nm-refresh-btn.nm-spinning .nm-refresh-icon{animation:nm-spin 1s linear infinite}',
      '.nm-split-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:1px;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:17px}',
      '.nm-split-row b{color:var(--dsw-alias-label-primary);font-weight:600;font-variant-numeric:tabular-nums}',
      '.nm-source-name{display:inline-flex;align-items:center;gap:5px}',
      '.nm-status-dot{width:6px;height:6px;flex:0 0 auto;border-radius:50%;background:var(--dsw-alias-label-secondary)}',
      '.nm-status-dot.nm-sync-ready{background:var(--dsw-alias-state-success-primary)}',
      '.nm-status-dot.nm-sync-checking{background:var(--dsw-alias-state-warn-primary);animation:nm-dot 1.05s ease-in-out infinite}',
      '.nm-status-dot.nm-sync-failed,.nm-status-dot.nm-sync-unsupported{background:var(--dsw-alias-state-error-primary)}',
      '.nm-auto-meta{display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:2px 8px;margin-top:6px;padding-top:6px;border-top:1px dashed var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:15px}',
      '.nm-auto-meta b{color:var(--dsw-alias-label-primary);font-weight:600;font-variant-numeric:tabular-nums}',
      '.nm-estimate{margin:0 2px 10px;color:var(--dsw-alias-label-secondary);font-size:10px;line-height:15px;opacity:.92}',
      '.nm-budget-row{display:flex;align-items:center;justify-content:space-between;gap:8px;color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:17px}',
      '.nm-budget-row span,.nm-budget-row b{white-space:nowrap}',
      '.nm-budget-row b{color:var(--dsw-alias-label-primary);font-weight:600;font-variant-numeric:tabular-nums}',
      '.nm-budget-row.nm-budget-over b{color:var(--dsw-alias-state-error-primary)}',
      '.nm-progress{height:5px;margin-top:7px;border-radius:999px;background:var(--dsw-alias-bg-layer-2);overflow:hidden}',
      '.nm-progress-fill{height:100%;border-radius:inherit;background:var(--dsw-alias-state-success-primary);transition:width .25s ease}',
      '.nm-progress-fill.nm-is-near{background:var(--dsw-alias-state-warn-primary)}',
      '.nm-progress-fill.nm-is-over{background:var(--dsw-alias-state-error-primary)}',
      '.nm-budget-area{margin:0 0 10px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1)}',
      '.nm-linkbtn{display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:18px;text-align:left;cursor:pointer}',
      '.nm-linkbtn b{color:var(--dsw-alias-label-primary);font-weight:600;font-variant-numeric:tabular-nums}',
      '.nm-linkbtn:hover b{color:var(--dsw-alias-brand-primary)}',
      '.nm-budget-edit-row{display:flex;align-items:center;gap:7px;margin-top:8px}',
      '.nm-budget-edit-row .nm-input{flex:1 1 0;width:auto}',
      '.nm-field-label{display:block;margin:0 0 5px;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px}',
      '.nm-input{display:block;box-sizing:border-box;width:100%;min-width:0;padding:7px 9px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;outline:none;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:18px}',
      '.nm-input:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 2px color-mix(in srgb,var(--dsw-alias-brand-primary) 18%,transparent)}',
      '.nm-error{margin:6px 0 0;color:var(--dsw-alias-state-error-primary);font-size:11px;line-height:16px}',
      '.nm-field-hint{margin:6px 0 0;color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:15px}',
      '.nm-manual{margin:0;border-top:1px solid var(--dsw-alias-border-l1);padding-top:10px}',
      '.nm-manual-summary{display:flex;align-items:center;gap:5px;list-style:none;cursor:pointer;border-radius:6px;color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:19px;outline:none}',
      '.nm-manual-summary::-webkit-details-marker{display:none}',
      '.nm-manual-summary:hover{color:var(--dsw-alias-label-primary)}',
      '.nm-manual-summary .nm-chevron{display:inline-block;font-size:15px;line-height:1;transition:transform .15s ease}',
      '.nm-manual[open] .nm-manual-summary .nm-chevron{transform:rotate(90deg)}',
      '.nm-manual-tag{margin-left:auto;color:var(--dsw-alias-label-secondary);font-size:10px;white-space:nowrap}',
      '.nm-manual-body{padding-top:9px}',
      '.nm-manual-hint{margin:0 0 8px;color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:16px}',
      '.nm-form{margin:0 0 11px}',
      '.nm-amount-line{display:flex;align-items:stretch;gap:7px}',
      '.nm-amount-wrap{display:flex;align-items:center;flex:1 1 auto;min-width:0;padding:0 9px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary)}',
      '.nm-amount-wrap:focus-within{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 2px color-mix(in srgb,var(--dsw-alias-brand-primary) 18%,transparent)}',
      '.nm-amount-symbol{font-size:15px;font-weight:650;line-height:1}',
      '.nm-amount-input{width:100%;min-width:0;box-sizing:border-box;padding:8px 6px 8px 5px;border:0;outline:none;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:16px;font-weight:650;font-variant-numeric:tabular-nums}',
      '.nm-amount-input::placeholder,.nm-input::placeholder{color:var(--dsw-alias-label-secondary);opacity:.72}',
      '.nm-primary{flex:0 0 auto;white-space:nowrap;padding:8px 13px;border:0;border-radius:10px;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);font:inherit;font-size:12.5px;font-weight:650;line-height:20px;cursor:pointer}',
      '.nm-primary:hover{filter:brightness(1.06)}',
      '.nm-secondary{flex:0 0 auto;white-space:nowrap;padding:7px 11px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:18px;cursor:pointer}',
      '.nm-secondary:hover{border-color:var(--dsw-alias-border-l2)}',
      '.nm-quick-row{display:flex;gap:6px;margin:7px 0}',
      '.nm-quick{padding:3px 9px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;line-height:17px;cursor:pointer}',
      '.nm-quick:hover{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary)}',
      '.nm-list-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 6px;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:17px}',
      '.nm-entries{display:flex;flex-direction:column;gap:1px;margin:0;padding:0;list-style:none}',
      '.nm-entry{display:flex;align-items:center;gap:8px;min-width:0;padding:6px 2px}',
      '.nm-entry+.nm-entry{border-top:1px solid var(--dsw-alias-border-l1)}',
      '.nm-entry-time{flex:0 0 auto;width:60px;color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:16px;white-space:nowrap;font-variant-numeric:tabular-nums}',
      '.nm-entry-note{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;line-height:18px}',
      '.nm-entry-amount{flex:0 0 auto;font-size:12px;font-weight:650;line-height:18px;font-variant-numeric:tabular-nums}',
      '.nm-delete{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:28px;height:28px;padding:0;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:17px;line-height:1;cursor:pointer}',
      '.nm-delete:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-state-error-primary)}',
      '.nm-empty{padding:8px 0 4px;color:var(--dsw-alias-label-secondary);font-size:11.5px;line-height:18px}',
      '.nm-total-line{display:flex;align-items:center;justify-content:space-between;margin-top:8px;padding-top:8px;border-top:1px solid var(--dsw-alias-border-l1);font-size:11.5px;line-height:18px}',
      '.nm-total-line b{font-size:13px;font-variant-numeric:tabular-nums}',
      '.nm-footer{margin-top:9px;color:var(--dsw-alias-label-secondary);font-size:10px;line-height:15px;text-align:center;opacity:.85}',
      '@keyframes nm-sway{0%,100%{transform:rotate(-4.5deg) translateY(0) scaleX(1)}25%{transform:rotate(2deg) translateY(-2px) scaleX(1.015)}50%{transform:rotate(4.5deg) translateY(0) scaleX(1)}75%{transform:rotate(-2deg) translateY(-2px) scaleX(.992)}}',
      '@keyframes nm-spend{0%{transform:rotate(0) translateY(0) scale(1)}20%{transform:rotate(10deg) translateY(-11px) scale(1.045,1.025)}40%{transform:rotate(-9deg) translateY(0) scale(.98,1.02)}60%{transform:rotate(8deg) translateY(-8px) scale(1.035,1.025)}80%{transform:rotate(-4deg) translateY(0) scale(.992,1.01)}100%{transform:rotate(0) translateY(0) scale(1)}}',
      '@keyframes nm-remind{0%,100%{transform:rotate(0) translateY(0)}18%{transform:rotate(-8deg) translateY(-5px) scale(1.02)}38%{transform:rotate(7deg) translateY(0) scale(1.02,.99)}58%{transform:rotate(-6deg) translateY(-4px)}78%{transform:rotate(4deg) translateY(0)}90%{transform:rotate(-1.5deg)}}',
      '@keyframes nm-greet{0%,100%{transform:rotate(0) scale(1)}35%{transform:rotate(-5deg) translateY(-6px) scale(1.04)}68%{transform:rotate(4deg) translateY(-2px) scale(1.015)}}',
      '@keyframes nm-tail{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(9deg)}}',
      '@keyframes nm-ear-left{0%,100%{transform:rotate(0deg)}50%{transform:rotate(4deg)}}',
      '@keyframes nm-ear-right{0%,100%{transform:rotate(0deg)}50%{transform:rotate(-4deg)}}',
      '@keyframes nm-dot{0%,100%{opacity:.45}50%{opacity:1}}',
      '@keyframes nm-spin{to{transform:rotate(360deg)}}',
      '@keyframes nm-pop{from{opacity:0;transform:translateY(5px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}',
      '@keyframes nm-panel-in{from{opacity:0;transform:translateY(4px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}',
      '@media (prefers-reduced-motion:reduce){.nm-pet-button,.nm-pet-wrap.nm-pulse-spend .nm-pet-button,.nm-pet-wrap.nm-pulse-remind .nm-pet-button,.nm-pet-wrap.nm-pulse-greet .nm-pet-button,.nm-tail,.nm-ear-left,.nm-ear-right,.nm-notice,.nm-panel,.nm-status-dot.nm-sync-checking,.nm-refresh-icon{animation:none!important}.nm-progress-fill,.nm-chevron{transition:none}}',
    ].join('');

    function pad2(n) {
      return String(n).padStart(2, '0');
    }

    function dayKey(date) {
      const d = date || new Date();
      return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
    }

    // FINANCE_HELPERS_START
    function currencySymbol(currency) {
      return currency === 'USD' ? '$' : '¥';
    }

    function commaGroups(value) {
      return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function formatCents(cents, currency) {
      const safe = Math.max(0, Math.round(Number(cents) || 0));
      return currencySymbol(currency) + commaGroups(Math.floor(safe / 100)) + '.' + pad2(safe % 100);
    }

    function formatMicros(micros, currency) {
      const safe = Math.max(0, Math.round(Number(micros) || 0));
      const symbol = currencySymbol(currency);
      if (safe === 0) return symbol + '0.00';
      if (safe < 10000) {
        const digits = safe < 100 ? 6 : 4;
        let text = (safe / 1000000).toFixed(digits).replace(/0+$/, '');
        if (text.endsWith('.')) text += '00';
        return symbol + text;
      }
      const cents = Math.round(safe / 10000);
      return symbol + commaGroups(Math.floor(cents / 100)) + '.' + pad2(cents % 100);
    }

    function parseDecimalToMicros(input) {
      const raw = String(input == null ? '' : input).trim();
      const m = /^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:[eE]([+-]?\d+))?$/.exec(raw);
      if (!m) return null;
      const negative = m[1] === '-';
      const intPart = m[2] || '';
      const fracPart = m[3] !== undefined ? m[3] : (m[4] || '');
      const exponent = Number(m[5] || '0');
      if (!Number.isSafeInteger(exponent) || Math.abs(exponent) > 400) return null;
      let digits = (intPart + fracPart).replace(/^0+(?=\d)/, '');
      if (!digits) digits = '0';
      const shift = 6 + exponent - fracPart.length;
      let result;
      if (shift >= 0) {
        if (shift > 32 || digits.length + shift > 32) return null;
        result = Number(BigInt(digits) * (10n ** BigInt(shift)));
      } else {
        if (-shift > 400) return null;
        const divisor = 10n ** BigInt(-shift);
        let q = BigInt(digits) / divisor;
        if ((BigInt(digits) % divisor) * 2n >= divisor) q += 1n;
        result = Number(q);
      }
      if (!Number.isSafeInteger(result)) return null;
      if (result === 0) return 0;
      return negative ? -result : result;
    }

    function summarizeWallets(normalWallets, bonusWallets) {
      const all = [].concat(Array.isArray(normalWallets) ? normalWallets : [], Array.isArray(bonusWallets) ? bonusWallets : []);
      if (all.length === 0) return { currency: 'CNY', micros: 0 };
      const currency = all.some(function (w) { return w && w.currency === 'CNY'; }) ? 'CNY'
        : all.some(function (w) { return w && w.currency === 'USD'; }) ? 'USD' : null;
      if (!currency) return null;
      let total = 0;
      for (let i = 0; i < all.length; i += 1) {
        const wallet = all[i];
        if (!wallet || wallet.currency !== currency) continue;
        const micros = parseDecimalToMicros(wallet.balance);
        if (micros === null || micros < 0 || total + micros > Number.MAX_SAFE_INTEGER) return null;
        total += micros;
      }
      return { currency: currency, micros: total };
    }

    function pruneDays(input) {
      const clean = {};
      if (!input || typeof input !== 'object') return clean;
      const keys = Object.keys(input).filter(function (key) {
        return /^\d{4}-\d{2}-\d{2}$/.test(key) && Number.isSafeInteger(input[key]) && input[key] >= 0;
      }).sort().reverse().slice(0, 370);
      for (let i = 0; i < keys.length; i += 1) clean[keys[i]] = input[keys[i]];
      return clean;
    }
    // FINANCE_HELPERS_END

    function parseMoney(text, allowZero) {
      const value = String(text == null ? '' : text).trim();
      if (!/^\d{1,9}(?:\.\d{0,2})?$/.test(value)) return null;
      const parts = value.split('.');
      const cents = Number(parts[0]) * 100 + Number((parts[1] || '').padEnd(2, '0'));
      if (!Number.isSafeInteger(cents)) return null;
      if ((!allowZero && cents <= 0) || (allowZero && cents < 0)) return null;
      return cents;
    }

    function centsForInput(cents) {
      return cents % 100 === 0 ? String(cents / 100) : (cents / 100).toFixed(2);
    }

    function makeId() {
      try {
        if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
      } catch (_) {}
      return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
    }

    function sanitizeEntries(input) {
      if (!Array.isArray(input)) return [];
      return input.filter(function (entry) {
        return entry && typeof entry.id === 'string' && typeof entry.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(entry.date) && Number.isSafeInteger(entry.cents) && entry.cents > 0 && entry.cents <= 99999999999 && Number.isFinite(entry.ts);
      }).map(function (entry) {
        return {
          id: entry.id,
          ts: entry.ts,
          date: entry.date,
          cents: entry.cents,
          note: typeof entry.note === 'string' ? entry.note.slice(0, 40) : '',
        };
      }).sort(function (a, b) { return a.ts - b.ts; }).slice(-500);
    }

    function normalizeAuto(raw) {
      const base = { accountKey: null, currency: 'CNY', lastMicros: null, days: {}, lastCheckedAt: null, lastSpendAt: null, lastDeltaMicros: 0 };
      if (!raw || typeof raw !== 'object') return base;
      return {
        accountKey: typeof raw.accountKey === 'string' && raw.accountKey ? raw.accountKey.slice(0, 220) : null,
        currency: raw.currency === 'USD' ? 'USD' : 'CNY',
        lastMicros: Number.isSafeInteger(raw.lastMicros) && raw.lastMicros >= 0 ? raw.lastMicros : null,
        days: pruneDays(raw.days),
        lastCheckedAt: Number.isFinite(raw.lastCheckedAt) ? raw.lastCheckedAt : null,
        lastSpendAt: Number.isFinite(raw.lastSpendAt) ? raw.lastSpendAt : null,
        lastDeltaMicros: Number.isSafeInteger(raw.lastDeltaMicros) && raw.lastDeltaMicros >= 0 ? raw.lastDeltaMicros : 0,
      };
    }

    function normalizeWallet(saved) {
      const source = saved && typeof saved === 'object' ? saved : {};
      const entries = source.manualEntries !== undefined ? source.manualEntries : source.entries;
      return {
        version: 2,
        budgetCents: Number.isSafeInteger(source.budgetCents) && source.budgetCents >= 0 && source.budgetCents <= 99999999999 ? source.budgetCents : 0,
        manualEntries: sanitizeEntries(entries),
        auto: normalizeAuto(source.auto),
      };
    }

    function loadState() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) return normalizeWallet(JSON.parse(raw));
        const legacy = window.localStorage.getItem(LEGACY_KEY);
        if (legacy) return normalizeWallet(JSON.parse(legacy));
      } catch (_) {}
      return normalizeWallet(null);
    }

    function clampPosition(x, y) {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      return {
        x: Math.round(Math.max(8, Math.min(Number(x) || 0, Math.max(8, vw - ROOT_WIDTH - 8)))),
        y: Math.round(Math.max(62, Math.min(Number(y) || 62, Math.max(62, vh - ROOT_HEIGHT - 8)))),
      };
    }

    function defaultPosition() {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      return clampPosition(vw - ROOT_WIDTH - 24, Math.min(106, Math.max(62, vh - ROOT_HEIGHT - 20)));
    }

    function loadPosition() {
      try {
        const saved = JSON.parse(window.localStorage.getItem(POSITION_KEY) || 'null');
        if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) return clampPosition(saved.x, saved.y);
      } catch (_) {}
      return defaultPosition();
    }

    function timeLabel(ts, lang) {
      const d = new Date(ts);
      const hours = d.getHours();
      const minutes = pad2(d.getMinutes());
      if (lang === 'zh') return (hours < 12 ? '上午 ' : '下午 ') + pad2(hours % 12 || 12) + ':' + minutes;
      return pad2(hours) + ':' + minutes;
    }

    function withTimeout(promise, ms) {
      return new Promise(function (resolve, reject) {
        const timer = window.setTimeout(function () { reject(new Error('timeout')); }, ms);
        Promise.resolve(promise).then(function (value) {
          window.clearTimeout(timer);
          resolve(value);
        }, function (error) {
          window.clearTimeout(timer);
          reject(error);
        });
      });
    }

    const getLocaleSnapshot = function () { return ctx.locale.getSnapshot(); };
    const subscribeLocale = function (listener) { return ctx.locale.subscribe(listener); };
    let ctx;
    function useLocale() {
      useSyncExternalStore(subscribeLocale, getLocaleSnapshot, getLocaleSnapshot);
      return ctx.locale.bind(NS);
    }

    function NaimaoWallet() {
      const t = useLocale();
      const localeSnapshot = ctx.locale.getSnapshot();
      const lang = String(localeSnapshot.active || '').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
      const [nowTick, setNowTick] = useState(Date.now());
      const [wallet, setWallet] = useState(loadState);
      const [pos, setPos] = useState(loadPosition);
      const [viewport, setViewport] = useState(function () {
        return { w: window.innerWidth || 1280, h: window.innerHeight || 800 };
      });
      const [open, setOpen] = useState(false);
      const [budgetOpen, setBudgetOpen] = useState(false);
      const [amount, setAmount] = useState('');
      const [note, setNote] = useState('');
      const [budgetInput, setBudgetInput] = useState('');
      const [formError, setFormError] = useState('');
      const [budgetError, setBudgetError] = useState('');
      const [pulse, setPulse] = useState(null);
      const [notice, setNotice] = useState(null);
      const [sync, setSync] = useState({ status: 'idle', checkedAt: null });
      const rootRef = useRef(null);
      const panelRef = useRef(null);
      const dragRef = useRef(null);
      const suppressClickRef = useRef(false);
      const pulseTimerRef = useRef(null);
      const noticeTimerRef = useRef(null);
      const amountRef = useRef(null);
      const petButtonRef = useRef(null);
      const badgeButtonRef = useRef(null);
      const triggerRef = useRef('pet');
      const restoreFocusRef = useRef(false);
      const walletRef = useRef(wallet);
      walletRef.current = wallet;
      const lastSyncAttemptRef = useRef(0);
      const mountedRef = useRef(true);

      const today = dayKey(new Date(nowTick));
      const month = today.slice(0, 7);
      const currency = wallet.auto.currency || 'CNY';
      const money = function (cents) { return formatCents(cents, currency); };
      const microsMoney = function (micros) { return formatMicros(micros, currency); };
      const todayEntries = useMemo(function () {
        return wallet.manualEntries.filter(function (entry) { return entry.date === today; }).slice().sort(function (a, b) { return b.ts - a.ts; });
      }, [wallet.manualEntries, today]);
      const manualTodayCents = useMemo(function () {
        return todayEntries.reduce(function (sum, entry) { return sum + entry.cents; }, 0);
      }, [todayEntries]);
      const manualMonthCents = useMemo(function () {
        return wallet.manualEntries.reduce(function (sum, entry) { return entry.date.slice(0, 7) === month ? sum + entry.cents : sum; }, 0);
      }, [wallet.manualEntries, month]);
      const autoTodayMicros = wallet.auto.days[today] || 0;
      const autoMonthMicros = useMemo(function () {
        let sum = 0;
        const days = wallet.auto.days;
        Object.keys(days).forEach(function (key) { if (key.slice(0, 7) === month) sum += days[key]; });
        return sum;
      }, [wallet.auto.days, month]);
      const todayMicros = autoTodayMicros + manualTodayCents * 10000;
      const monthMicros = autoMonthMicros + manualMonthCents * 10000;
      const budget = wallet.budgetCents;
      const budgetMicros = budget * 10000;
      const ratio = budgetMicros > 0 ? monthMicros / budgetMicros : 0;
      const isOver = budget > 0 && monthMicros > budgetMicros;
      const isNear = budget > 0 && !isOver && ratio >= 0.8;
      const autoHasData = wallet.auto.lastMicros !== null;

      useEffect(function () {
        try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wallet)); } catch (_) {}
      }, [wallet]);

      useEffect(function () {
        try { window.localStorage.setItem(POSITION_KEY, JSON.stringify(pos)); } catch (_) {}
      }, [pos]);

      useEffect(function () {
        const clock = window.setInterval(function () { setNowTick(Date.now()); }, 60000);
        return function () { window.clearInterval(clock); };
      }, []);

      useEffect(function () {
        function onResize() {
          setViewport({ w: window.innerWidth || 1280, h: window.innerHeight || 800 });
          setPos(function (current) { return clampPosition(current.x, current.y); });
        }
        window.addEventListener('resize', onResize);
        return function () { window.removeEventListener('resize', onResize); };
      }, []);

      useEffect(function () {
        if (!open) return undefined;
        function onPointerDown(event) {
          if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
        }
        function onKeyDown(event) {
          if (event.key === 'Escape') {
            restoreFocusRef.current = true;
            setOpen(false);
          }
        }
        document.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('keydown', onKeyDown);
        return function () {
          document.removeEventListener('pointerdown', onPointerDown, true);
          document.removeEventListener('keydown', onKeyDown);
        };
      }, [open]);

      useEffect(function () {
        if (open) {
          const focusTimer = window.setTimeout(function () {
            if (panelRef.current) panelRef.current.focus();
          }, 30);
          return function () { window.clearTimeout(focusTimer); };
        }
        if (restoreFocusRef.current) {
          restoreFocusRef.current = false;
          const target = triggerRef.current === 'badge' ? badgeButtonRef.current : petButtonRef.current;
          if (target) target.focus();
        }
        return undefined;
      }, [open]);

      useEffect(function () {
        mountedRef.current = true;
        return function () {
          mountedRef.current = false;
          if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
          if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
        };
      }, []);

      const showPulse = useCallback(function (kind, duration) {
        setPulse({ kind: kind, id: Date.now() });
        if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
        pulseTimerRef.current = window.setTimeout(function () { setPulse(null); }, duration || 1300);
      }, []);

      const showNotice = useCallback(function (kind, extra) {
        setNotice({ kind: kind, cents: extra || 0, id: Date.now() });
        if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
        noticeTimerRef.current = window.setTimeout(function () { setNotice(null); }, 3600);
      }, []);

      const refreshBalance = useCallback(async function (manual) {
        const now = Date.now();
        if (!manual && now - lastSyncAttemptRef.current < 5000) return;
        lastSyncAttemptRef.current = now;
        setSync(function (previous) { return { status: 'checking', checkedAt: previous.checkedAt }; });
        try {
          if (!ctx.remote || !ctx.remote.account || typeof ctx.remote.account.getBalance !== 'function') {
            throw new Error('remote unavailable');
          }
          const meta = {
            version: CLIENT_VERSION,
            locale: String(ctx.locale.getSnapshot().active || 'zh-CN'),
            timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60,
          };
          const balanceResult = await withTimeout(ctx.remote.account.getBalance(meta), 15000);
          let profileResult = null;
          try {
            if (typeof ctx.remote.account.getProfile === 'function') {
              profileResult = await withTimeout(ctx.remote.account.getProfile(meta), 6000);
            }
          } catch (_) {}
          if (!balanceResult || !balanceResult.ok) throw new Error('balance request failed');
          const balance = balanceResult.value;
          if (!mountedRef.current) return;
          if (balance === null) {
            setSync(function (previous) { return { status: 'signed-out', checkedAt: previous.checkedAt }; });
            if (manual) showNotice('autoSignedOut', 0);
            return;
          }
          if (!balance || balance.status !== 'ready') {
            setSync(function (previous) { return { status: 'failed', checkedAt: previous.checkedAt }; });
            if (manual) showNotice('autoFailed', 0);
            return;
          }
          const walletSummary = summarizeWallets(balance.value, balance.bonusWallets);
          if (!walletSummary) {
            setSync(function (previous) { return { status: 'unsupported', checkedAt: previous.checkedAt }; });
            if (manual) showNotice('autoUnsupported', 0);
            return;
          }
          const profile = profileResult && profileResult.ok ? profileResult.value : null;
          const profileId = profile && profile.status === 'ready' && profile.value && profile.value.id ? String(profile.value.id) : null;
          const observedKey = profileId ? 'id:' + profileId : null;
          const prevWallet = walletRef.current;
          const prevAuto = prevWallet.auto;
          const accountChanged = !!(observedKey && prevAuto.accountKey && observedKey !== prevAuto.accountKey);
          const hadBaseline = !accountChanged && prevAuto.lastMicros !== null && prevAuto.currency === walletSummary.currency;
          let spentMicros = 0;
          const days = Object.assign({}, prevAuto.days);
          if (hadBaseline && walletSummary.micros < prevAuto.lastMicros) {
            spentMicros = prevAuto.lastMicros - walletSummary.micros;
            const spentDay = dayKey(new Date(now));
            days[spentDay] = (days[spentDay] || 0) + spentMicros;
          }
          const nextWallet = {
            version: 2,
            budgetCents: prevWallet.budgetCents,
            manualEntries: prevWallet.manualEntries,
            auto: {
              accountKey: observedKey || prevAuto.accountKey,
              currency: walletSummary.currency,
              lastMicros: walletSummary.micros,
              days: pruneDays(days),
              lastCheckedAt: now,
              lastSpendAt: spentMicros > 0 ? now : prevAuto.lastSpendAt,
              lastDeltaMicros: spentMicros,
            },
          };
          walletRef.current = nextWallet;
          if (!mountedRef.current) return;
          setWallet(nextWallet);
          setSync({ status: 'ready', checkedAt: now });
          if (spentMicros > 0) {
            showPulse('spend', 1400);
            showNotice('autoSpend', spentMicros);
          } else if (manual) {
            showPulse('greet', 850);
            showNotice(hadBaseline ? 'autoUpToDate' : 'autoReady', 0);
          }
        } catch (_) {
          if (mountedRef.current) {
            setSync(function (previous) { return { status: 'failed', checkedAt: previous.checkedAt }; });
            if (manual) showNotice('autoFailed', 0);
          }
        }
      }, [showPulse, showNotice]);

      useEffect(function () {
        refreshBalance(false);
        const timer = window.setInterval(function () {
          if (!document.hidden) refreshBalance(false);
        }, AUTO_REFRESH_MS);
        function onVisibility() { if (!document.hidden) refreshBalance(false); }
        function onFocus() { refreshBalance(false); }
        document.addEventListener('visibilitychange', onVisibility);
        window.addEventListener('focus', onFocus);
        return function () {
          window.clearInterval(timer);
          document.removeEventListener('visibilitychange', onVisibility);
          window.removeEventListener('focus', onFocus);
        };
      }, [refreshBalance]);

      useEffect(function () {
        const timer = window.setInterval(function () {
          if (document.hidden) return;
          if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          showPulse('remind', 1250);
          showNotice('remind', 0);
        }, REMIND_EVERY_MS);
        return function () { window.clearInterval(timer); };
      }, [showPulse, showNotice]);

      const openPanel = useCallback(function () {
        if (open) {
          setOpen(false);
          return;
        }
        setOpen(true);
        showPulse('greet', 850);
        showNotice('greet', 0);
      }, [open, showPulse, showNotice]);

      const onPointerDownPet = useCallback(function (event) {
        if (event.button !== 0) return;
        suppressClickRef.current = false;
        dragRef.current = {
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          originX: pos.x,
          originY: pos.y,
          moved: false,
        };
        try { event.currentTarget.setPointerCapture(event.pointerId); } catch (_) {}
      }, [pos.x, pos.y]);

      const onPointerMovePet = useCallback(function (event) {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
        drag.moved = true;
        setPos(clampPosition(drag.originX + dx, drag.originY + dy));
      }, []);

      const finishDrag = useCallback(function (event) {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        if (drag.moved) suppressClickRef.current = true;
        dragRef.current = null;
        try { event.currentTarget.releasePointerCapture(event.pointerId); } catch (_) {}
      }, []);

      const onPetClick = useCallback(function () {
        if (suppressClickRef.current) {
          suppressClickRef.current = false;
          return;
        }
        triggerRef.current = 'pet';
        openPanel();
      }, [openPanel]);

      const submitExpense = useCallback(function (event) {
        event.preventDefault();
        const cents = parseMoney(amount, false);
        if (!cents) {
          setFormError(t('form.invalid'));
          return;
        }
        const now = Date.now();
        const entry = { id: makeId(), ts: now, date: dayKey(new Date(now)), cents: cents, note: note.trim().slice(0, 40) };
        const current = walletRef.current;
        const next = Object.assign({}, current, { manualEntries: current.manualEntries.concat(entry).slice(-500) });
        walletRef.current = next;
        setWallet(next);
        setAmount('');
        setNote('');
        setFormError('');
        setNowTick(now);
        restoreFocusRef.current = true;
        setOpen(false);
        setBudgetOpen(false);
        showPulse('spend', 1400);
        showNotice('spend', cents);
      }, [amount, note, t, showPulse, showNotice]);

      const deleteEntry = useCallback(function (id) {
        const current = walletRef.current;
        const next = Object.assign({}, current, {
          manualEntries: current.manualEntries.filter(function (entry) { return entry.id !== id; }),
        });
        walletRef.current = next;
        setWallet(next);
      }, []);

      const openBudgetEditor = useCallback(function () {
        setBudgetInput(budget > 0 ? centsForInput(budget) : '');
        setBudgetError('');
        setBudgetOpen(true);
      }, [budget]);

      const submitBudget = useCallback(function (event) {
        event.preventDefault();
        const raw = budgetInput.trim();
        const cents = raw === '' ? 0 : parseMoney(raw, true);
        if (cents === null) {
          setBudgetError(t('budget.invalid'));
          return;
        }
        const current = walletRef.current;
        const next = Object.assign({}, current, { budgetCents: cents });
        walletRef.current = next;
        setWallet(next);
        setBudgetError('');
        setBudgetOpen(false);
        showPulse('greet', 850);
        showNotice(cents === 0 ? 'budgetCleared' : 'budget', 0);
      }, [budgetInput, t, showPulse, showNotice]);

      const chooseQuick = useCallback(function (cents) {
        setAmount(centsForInput(cents));
        setFormError('');
        if (amountRef.current) amountRef.current.focus();
      }, []);

      const onManualToggle = useCallback(function (event) {
        if (event.currentTarget.open) {
          window.setTimeout(function () { if (amountRef.current) amountRef.current.focus(); }, 25);
        }
      }, []);

      const noticeFor = function () {
        if (!notice) return null;
        if (notice.kind === 'spend') {
          if (isOver) return { text: t('notice.spendOver') + ' ' + microsMoney(monthMicros - budgetMicros), over: true };
          if (isNear) return { text: t('notice.spendNear') + ' ' + microsMoney(monthMicros), over: false };
          return { text: t('notice.spend') + ' ' + money(notice.cents), over: false };
        }
        if (notice.kind === 'autoSpend') {
          let text = t('notice.dsSpend') + ' ' + microsMoney(notice.cents);
          if (isOver) text += ' · ' + t('notice.overShort') + ' ' + microsMoney(monthMicros - budgetMicros);
          else if (isNear) text += ' · ' + t('notice.nearShort');
          return { text: text, over: isOver };
        }
        if (notice.kind === 'autoReady') return { text: t('notice.autoReady'), over: false };
        if (notice.kind === 'autoUpToDate') return { text: t('notice.autoUpToDate'), over: false };
        if (notice.kind === 'autoSignedOut') return { text: t('notice.autoSignedOut'), over: false };
        if (notice.kind === 'autoFailed') return { text: t('notice.autoFailed'), over: false };
        if (notice.kind === 'autoUnsupported') return { text: t('notice.autoUnsupported'), over: false };
        if (notice.kind === 'budget') {
          if (isOver) return { text: t('notice.over') + ' ' + microsMoney(monthMicros - budgetMicros), over: true };
          if (isNear) return { text: t('notice.near') + ' ' + microsMoney(monthMicros), over: false };
          return { text: t('budget.saved'), over: false };
        }
        if (notice.kind === 'budgetCleared') return { text: t('budget.cleared'), over: false };
        if (isOver) return { text: t('notice.over') + ' ' + microsMoney(monthMicros - budgetMicros), over: true };
        if (isNear) return { text: t('notice.near') + ' ' + microsMoney(monthMicros), over: false };
        if (autoTodayMicros > 0) return { text: t('notice.dsToday') + ' ' + microsMoney(autoTodayMicros), over: false };
        if (todayMicros > 0) return { text: t('notice.today') + ' ' + microsMoney(todayMicros), over: false };
        if (autoHasData || sync.status === 'ready') return { text: t('notice.dsEmpty'), over: false };
        if (sync.status === 'signed-out') return { text: t('notice.autoSignedOut'), over: false };
        if (sync.status === 'failed') return { text: t('notice.autoFailed'), over: false };
        if (sync.status === 'unsupported') return { text: t('notice.autoUnsupported'), over: false };
        return { text: t('notice.empty'), over: false };
      };
      const noticeCopy = noticeFor();

      let autoMeta;
      if (wallet.auto.lastMicros !== null) autoMeta = t('auto.balance') + ' ' + microsMoney(wallet.auto.lastMicros);
      else if (sync.status === 'idle' || sync.status === 'checking') autoMeta = t('auto.loading');
      else autoMeta = t('auto.baseline');
      let autoStatus = '';
      if (sync.status === 'checking') autoStatus = t('auto.syncing');
      else if (sync.status === 'ready' && sync.checkedAt) autoStatus = t('auto.synced') + ' ' + timeLabel(sync.checkedAt, lang);
      else if (sync.status === 'signed-out') autoStatus = t('auto.signedOut');
      else if (sync.status === 'failed') autoStatus = t('auto.failed');
      else if (sync.status === 'unsupported') autoStatus = t('auto.unsupported');
      else if (wallet.auto.lastMicros !== null && wallet.auto.lastCheckedAt) autoStatus = t('auto.synced') + ' ' + timeLabel(wallet.auto.lastCheckedAt, lang);

      const panelW = Math.min(PANEL_WIDTH, viewport.w - 16);
      const fitsRight = pos.x + ROOT_WIDTH + 8 + panelW <= viewport.w - 8;
      const fitsLeft = pos.x - 8 - panelW >= 8;
      let panelStyle = { width: panelW + 'px' };
      let noticeSide = pos.x > viewport.w / 2 ? { right: '0' } : { left: '0' };
      let panelMaxHeight = Math.min(520, Math.max(190, viewport.h - 16));
      if (fitsRight) {
        panelStyle.left = (ROOT_WIDTH + 8) + 'px';
        panelStyle.top = (Math.max(8, Math.min(pos.y, viewport.h - panelMaxHeight - 8)) - pos.y) + 'px';
      } else if (fitsLeft) {
        panelStyle.right = (ROOT_WIDTH + 8) + 'px';
        panelStyle.top = (Math.max(8, Math.min(pos.y, viewport.h - panelMaxHeight - 8)) - pos.y) + 'px';
      } else {
        const alignedLeft = Math.max(8, Math.min(pos.x, viewport.w - panelW - 8));
        const alignedTop = Math.max(8, Math.min(pos.y, viewport.h - panelMaxHeight - 8));
        panelStyle.left = (alignedLeft - pos.x) + 'px';
        panelStyle.top = (alignedTop - pos.y) + 'px';
      }
      panelStyle.maxHeight = panelMaxHeight + 'px';
      noticeSide.bottom = '160px';

      const badgeClasses = 'nm-spend-badge' + (isOver ? ' nm-is-over' : isNear ? ' nm-is-near' : '');
      const panelTitleId = 'nm-wallet-title';
      const budgetLabel = t('budget.label') + ' (' + currency + ')';

      return h(React.Fragment, null,
        h('style', null, CSS),
        h('div', {
          ref: rootRef,
          className: 'nm-wallet-root',
          style: { left: pos.x + 'px', top: pos.y + 'px' },
          'data-naimao-wallet': 'true',
        },
        h('div', { className: 'nm-pet-wrap' + (pulse ? ' nm-pulse-' + pulse.kind : '') },
          h('button', {
            type: 'button',
            ref: petButtonRef,
            className: 'nm-pet-button',
            'aria-label': t('pet.label'),
            'aria-expanded': open ? 'true' : 'false',
            'aria-controls': 'nm-wallet-panel',
            title: t('pet.hint'),
            onPointerDown: onPointerDownPet,
            onPointerMove: onPointerMovePet,
            onPointerUp: finishDrag,
            onPointerCancel: finishDrag,
            onClick: onPetClick,
          }, h('svg', {
            className: 'nm-pet-svg',
            viewBox: '0 0 200 184',
            xmlns: 'http://www.w3.org/2000/svg',
            'aria-hidden': 'true',
            focusable: 'false',
            dangerouslySetInnerHTML: { __html: NAIMAO_ART },
          }))
        ),
        noticeCopy ? h('div', {
          className: 'nm-notice' + (noticeCopy.over ? ' nm-notice-over' : ''),
          role: 'status',
          'aria-live': 'polite',
          style: noticeSide,
        }, noticeCopy.text) : null,
        h('button', {
          type: 'button',
          ref: badgeButtonRef,
          className: badgeClasses,
          onClick: function () { triggerRef.current = 'badge'; openPanel(); },
          'aria-label': t('badge.today') + ' ' + microsMoney(todayMicros) + ' · ' + t('pet.label'),
          'aria-expanded': open ? 'true' : 'false',
          'aria-controls': 'nm-wallet-panel',
        },
        h('span', { className: 'nm-badge-dot', 'aria-hidden': 'true' }),
        h('span', { className: 'nm-badge-label' }, t('badge.today')),
        h('span', { className: 'nm-badge-value' }, microsMoney(todayMicros))),
        open ? h('div', {
          id: 'nm-wallet-panel',
          ref: panelRef,
          tabIndex: -1,
          className: 'nm-panel',
          role: 'dialog',
          'aria-labelledby': panelTitleId,
          style: panelStyle,
        },
        h('div', { className: 'nm-panel-head' },
          h('div', null,
            h('div', { className: 'nm-panel-kicker' }, t('panel.kicker')),
            h('div', { id: panelTitleId, className: 'nm-panel-title' }, t('panel.title'))),
          h('button', {
            type: 'button',
            className: 'nm-icon-btn',
            'aria-label': t('panel.close'),
            onClick: function () { restoreFocusRef.current = true; setOpen(false); },
          }, '×')),
        h('div', { className: 'nm-total-card' + (isOver ? ' nm-is-over' : '') },
          h('div', { className: 'nm-total-head' },
            h('div', null,
              h('div', { className: 'nm-total-label' }, t('panel.today')),
              h('div', { className: 'nm-total-value' }, microsMoney(todayMicros))),
            h('button', {
              type: 'button',
              className: 'nm-refresh-btn' + (sync.status === 'checking' ? ' nm-spinning' : ''),
              'aria-label': t('auto.refresh'),
              title: t('auto.refresh'),
              onClick: function () { refreshBalance(true); },
            },
            h('span', { className: 'nm-refresh-icon', 'aria-hidden': 'true' }, '↻'),
            t('auto.refreshShort'))),
          h('div', { className: 'nm-split-row' },
            h('span', { className: 'nm-source-name' },
              h('span', { className: 'nm-status-dot nm-sync-' + sync.status, 'aria-hidden': 'true' }),
              t('auto.auto')),
            h('b', null, autoHasData ? microsMoney(autoTodayMicros) : '--')),
          manualTodayCents > 0 ? h('div', { className: 'nm-split-row' },
            h('span', null, t('auto.manual')),
            h('b', null, money(manualTodayCents))) : null,
          h('div', { className: 'nm-auto-meta' },
            h('span', null, autoMeta),
            autoStatus ? h('span', null, autoStatus) : null),
          budget > 0
            ? h('div', { className: 'nm-budget-row' + (isOver ? ' nm-budget-over' : ''), style: { marginTop: '8px' } },
                isOver
                  ? h(React.Fragment, null,
                      h('span', null, t('panel.overBy')),
                      h('b', null, microsMoney(monthMicros - budgetMicros)))
                  : h(React.Fragment, null,
                      h('span', null, t('panel.budget') + ' ' + money(budget)),
                      h('b', null, t('panel.month') + ' ' + microsMoney(monthMicros))))
            : h('div', { className: 'nm-budget-row', style: { marginTop: '8px' } }, h('span', null, t('panel.noBudget'))),
          budget > 0 ? h('div', {
            className: 'nm-progress',
            role: 'progressbar',
            'aria-label': t('panel.budget'),
            'aria-valuemin': 0,
            'aria-valuemax': budgetMicros,
            'aria-valuenow': Math.min(monthMicros, budgetMicros),
            'aria-valuetext': Math.round(ratio * 100) + '%',
          }, h('div', {
            className: 'nm-progress-fill' + (isOver ? ' nm-is-over' : isNear ? ' nm-is-near' : ''),
            style: { width: ratio <= 0 ? '0%' : Math.min(100, Math.max(2, ratio * 100)) + '%' },
          })) : null),
        h('div', { className: 'nm-estimate' }, t('auto.estimate')),
        h('div', { className: 'nm-budget-area' },
          !budgetOpen
            ? h('button', { type: 'button', className: 'nm-linkbtn', onClick: openBudgetEditor },
                h('span', null, budget > 0 ? t('budget.edit') : t('budget.open')),
                h('b', null, budget > 0 ? money(budget) : t('budget.none')))
            : h('form', { onSubmit: submitBudget, noValidate: true },
                h('label', { className: 'nm-field-label', htmlFor: 'nm-wallet-budget' }, budgetLabel),
                h('div', { className: 'nm-budget-edit-row' },
                  h('input', {
                    id: 'nm-wallet-budget',
                    className: 'nm-input',
                    type: 'text',
                    inputMode: 'decimal',
                    autoComplete: 'off',
                    placeholder: t('budget.placeholder'),
                    value: budgetInput,
                    'aria-invalid': budgetError ? 'true' : undefined,
                    onChange: function (event) { setBudgetInput(event.target.value); if (budgetError) setBudgetError(''); },
                  }),
                  h('button', { type: 'submit', className: 'nm-primary' }, t('budget.save')),
                  h('button', { type: 'button', className: 'nm-secondary', onClick: function () { setBudgetOpen(false); setBudgetError(''); } }, t('budget.cancel'))),
                h('div', { className: 'nm-field-hint' }, t('budget.clearHint')),
                budgetError ? h('div', { className: 'nm-error', role: 'alert' }, budgetError) : null)),
        h('details', { className: 'nm-manual', onToggle: onManualToggle },
          h('summary', { className: 'nm-manual-summary' },
            h('span', { className: 'nm-chevron', 'aria-hidden': 'true' }, '›'),
            h('span', null, t('manual.title')),
            h('span', { className: 'nm-manual-tag' }, todayEntries.length + ' ' + t('list.count'))),
          h('div', { className: 'nm-manual-body' },
            h('div', { className: 'nm-manual-hint' }, t('manual.hint')),
            h('form', { className: 'nm-form', onSubmit: submitExpense, noValidate: true },
              h('label', { className: 'nm-field-label', htmlFor: 'nm-wallet-amount' }, t('form.amount')),
              h('div', { className: 'nm-amount-line' },
                h('div', { className: 'nm-amount-wrap' },
                  h('span', { className: 'nm-amount-symbol', 'aria-hidden': 'true' }, currencySymbol(currency)),
                  h('input', {
                    id: 'nm-wallet-amount',
                    ref: amountRef,
                    className: 'nm-amount-input',
                    type: 'text',
                    inputMode: 'decimal',
                    autoComplete: 'off',
                    placeholder: t('form.amountPlaceholder'),
                    value: amount,
                    'aria-invalid': formError ? 'true' : undefined,
                    onChange: function (event) { setAmount(event.target.value); if (formError) setFormError(''); },
                  })),
                h('button', { type: 'submit', className: 'nm-primary' }, t('form.add'))),
              h('div', { className: 'nm-quick-row' },
                [1000, 2000, 5000].map(function (cents) {
                  return h('button', {
                    key: cents,
                    type: 'button',
                    className: 'nm-quick',
                    onClick: function () { chooseQuick(cents); },
                  }, currencySymbol(currency) + (cents / 100));
                })),
              h('input', {
                className: 'nm-input',
                type: 'text',
                maxLength: 40,
                autoComplete: 'off',
                placeholder: t('form.notePlaceholder'),
                'aria-label': t('form.notePlaceholder'),
                value: note,
                onChange: function (event) { setNote(event.target.value); },
              }),
              formError ? h('div', { className: 'nm-error', role: 'alert' }, formError) : null),
            h('div', { className: 'nm-list-head' },
              h('span', null, t('list.title')),
              h('span', null, todayEntries.length + ' ' + t('list.count'))),
            todayEntries.length === 0
              ? h('div', { className: 'nm-empty' }, t('list.empty'))
              : h('ul', { className: 'nm-entries' }, todayEntries.map(function (entry) {
                  return h('li', { key: entry.id, className: 'nm-entry' },
                    h('span', { className: 'nm-entry-time' }, timeLabel(entry.ts, lang)),
                    h('span', { className: 'nm-entry-note' }, entry.note || t('list.defaultNote')),
                    h('span', { className: 'nm-entry-amount' }, '-' + money(entry.cents)),
                    h('button', {
                      type: 'button',
                      className: 'nm-delete',
                      'aria-label': t('list.delete') + ' ' + money(entry.cents),
                      title: t('list.delete'),
                      onClick: function () { deleteEntry(entry.id); },
                    }, '×'));
                })),
            todayEntries.length > 0 ? h('div', { className: 'nm-total-line' },
              h('span', null, t('list.total')),
              h('b', null, money(manualTodayCents))) : null)),
        h('div', { className: 'nm-footer' }, t('footer.local'))) : null));
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.account'],
      apply(pluginCtx) {
        ctx = pluginCtx;
        pluginCtx.effect(function () { return pluginCtx.locale.register(NS, 'zh', DICT.zh); });
        pluginCtx.effect(function () { return pluginCtx.locale.register(NS, 'zh-CN', DICT.zh); });
        pluginCtx.effect(function () { return pluginCtx.locale.register(NS, 'en', DICT.en); });
        pluginCtx.effect(function () { return pluginCtx.locale.register(NS, 'en-US', DICT.en); });
        pluginCtx.slots.inject('shell.overlay', function () {
          return pluginCtx.slots.register({
            name: 'shell.overlay',
            id: 'deepseek-cat-ledger',
            order: 40,
          }, NaimaoWallet);
        });
      },
    };
  },
});
