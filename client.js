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
    const LOW_BALANCE_MICROS = 3 * 1000000;
    const LOW_BALANCE_REMIND_MS = 60000;
    const LOW_BALANCE_ANIM_MS = 5000;
    const CLIENT_VERSION = '2.0.0';
    const PET_ASSET_BASE = '/plugins/dsh-deepseek-cat-ledger/assets';
    const DAILY_EXPRESSION_CHECK_MS = 5 * 60 * 1000;
    const EXPRESSION_SETS = {
      happy: ['happy1.webp', 'happy2.webp', 'happy3.webp', 'happy4.webp'],
      tired: ['tired1.webp', 'tired2.webp', 'tired3.webp', 'tired4.webp'],
      angry: ['angry1.webp', 'angry2.webp', 'angry3.webp', 'angry4.webp'],
      shock: ['shock1.webp', 'shock2.webp', 'shock3.webp', 'shock4.webp'],
      cute: ['cute1.webp', 'cute2.webp', 'cute3.webp', 'cute4.webp'],
    };
    const EXPRESSION_MS = { happy: 1440, tired: 1960, angry: 800, shock: 1200, cute: 1440 };
    const PET_PRELOAD_FILES = Object.keys(EXPRESSION_SETS).reduce(function (all, key) {
      return all.concat(EXPRESSION_SETS[key]);
    }, []);
    const PET_STATIC_IDLE_FILES = ['cute1.png', 'cute2.png', 'cute3.png', 'cute4.png'];
    const LOW_BALANCE_PHRASE_KEYS = [
      'notice.lowBalance1',
      'notice.lowBalance2',
      'notice.lowBalance3',
      'notice.lowBalance4',
      'notice.lowBalance5',
    ];
    const DEDUCT_PHRASE_KEYS = [
      'notice.deduct1',
      'notice.deduct2',
      'notice.deduct3',
      'notice.deduct4',
      'notice.deduct5',
    ];
    const pendingRecharges = [];

    const DICT = {
      zh: {
        'pet.label': 'Deepseek小猫记账本：点击查看 DeepSeek 花费',
        'pet.hint': '点我看花费 · 拖我换位置',
        'badge.today': '本喵今天吃掉了',
        'notice.spend': '记好啦，又花了一笔！',
        'notice.dsSpend': 'DeepSeek 刚花了',
        'notice.deduct': 'DeepSeek 扣费',
        'notice.deduct1': '本喵的小鱼干又少一条',
        'notice.deduct2': '喵呜，心在滴血',
        'notice.deduct3': '铲屎官又破费了',
        'notice.deduct4': '这笔账，本喵记下啦',
        'notice.deduct5': '本喵的存款 −1',
        'notice.recharge': '充值成功',
        'notice.dsToday': 'DeepSeek 今天的伙食费',
        'notice.dsEmpty': 'DeepSeek 今天还没花钱',
        'notice.today': '今日已花',
        'notice.empty': '今天还没花钱，真棒！',
        'notice.autoReady': 'DeepSeek 已连接，开始自动记账',
        'notice.autoUpToDate': '余额已是最新',
        'notice.autoSignedOut': '还没登录 DeepSeek，暂时无法自动记账',
        'notice.autoFailed': '暂时读不到 DeepSeek 余额，稍后再试',
        'notice.autoUnsupported': '当前钱包币种暂不支持自动记账',
        'notice.lowBalanceBefore': '余额只剩',
        'notice.lowBalance1': '，铲屎官快投喂',
        'notice.lowBalance2': '，喵生艰难',
        'notice.lowBalance3': '，小鱼干告急',
        'notice.lowBalance4': '，钱包在哭',
        'notice.lowBalance5': '，别让本喵啃空气',
        'panel.kicker': '暹罗猫替你盯着 DeepSeek 钱包',
        'panel.title': 'Deepseek小猫记账本',
        'panel.close': '关闭 Deepseek小猫记账本面板',
        'panel.today': '今天花了',
        'panel.month': '本月花费总额',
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
        'badge.today': 'I ate today',
        'notice.spend': 'Logged! Another little purchase.',
        'notice.dsSpend': 'DeepSeek just spent',
        'notice.deduct': 'DeepSeek charge',
        'notice.deduct1': 'Another fish treat gone',
        'notice.deduct2': 'Meow — my heart is bleeding',
        'notice.deduct3': 'The human is spending again',
        'notice.deduct4': 'Noted in my little ledger',
        'notice.deduct5': 'My savings: −1',
        'notice.recharge': 'Top-up received',
        'notice.dsToday': 'DeepSeek\'s meals today',
        'notice.dsEmpty': 'DeepSeek has spent nothing today',
        'notice.today': 'Spent today:',
        'notice.empty': 'Nothing spent today. Nice!',
        'notice.autoReady': 'DeepSeek connected. Tracking automatically.',
        'notice.autoUpToDate': 'Balance is up to date',
        'notice.autoSignedOut': 'Sign in to DeepSeek to track spending automatically',
        'notice.autoFailed': 'Could not read the DeepSeek balance. Retrying soon.',
        'notice.autoUnsupported': 'This wallet currency is not supported yet',
        'notice.lowBalanceBefore': 'Balance is only',
        'notice.lowBalance1': ' — feed me, human!',
        'notice.lowBalance2': ' — life as a cat is tough',
        'notice.lowBalance3': ' — fish treats are running out',
        'notice.lowBalance4': ' — my wallet is crying',
        'notice.lowBalance5': ' — don\'t make me eat air',
        'panel.kicker': 'Your Siamese cat DeepSeek wallet watchdog',
        'panel.title': 'Deepseek Cat Ledger',
        'panel.close': 'Close Deepseek Cat Ledger panel',
        'panel.today': 'Spent today',
        'panel.month': 'Total spent this month',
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

    const CSS = [
      '.nm-wallet-root{position:fixed;width:184px;height:190px;color:var(--dsw-alias-label-primary);font-family:inherit;z-index:40;user-select:none;-webkit-user-select:none}',
      '.nm-pet-button{display:block;width:184px;height:166px;padding:0;margin:0;border:0;border-radius:36px;background:transparent;color:inherit;cursor:grab;touch-action:none;transform-origin:50% 92%;outline:none}',
      '.nm-pet-button:active{cursor:grabbing}',
      '.nm-pet-button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}',
      '.nm-pet-img{display:block;width:184px;height:170px;margin-top:-2px;object-fit:contain;pointer-events:none;user-select:none;-webkit-user-drag:none}',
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
      '.nm-notice{position:absolute;z-index:2;width:max-content;max-width:230px;padding:7px 11px;border:1px solid var(--dsw-alias-border-l1);border-radius:14px 14px 5px 14px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);font-size:12px;line-height:18px;text-align:left;box-shadow:0 6px 18px color-mix(in srgb,var(--dsw-alias-label-primary) 14%,transparent);pointer-events:none;animation:nm-pop .22s ease-out both}',
      '.nm-notice b{font-variant-numeric:tabular-nums;font-weight:700}',
      '.nm-notice.nm-notice-deduct,.nm-notice.nm-notice-recharge{display:flex;align-items:center;gap:8px;max-width:260px;padding:8px 12px;border-radius:16px 16px 6px 16px}',
      '.nm-notice.nm-notice-deduct{border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 55%,var(--dsw-alias-border-l1))}',
      '.nm-notice.nm-notice-recharge{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 55%,var(--dsw-alias-border-l1))}',
      '.nm-notice-coin{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:26px;height:26px;border-radius:50%;font-size:14px;font-weight:800;line-height:1;color:var(--dsw-alias-state-warn-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 14%,transparent)}',
      '.nm-notice-recharge .nm-notice-coin{color:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 14%,transparent)}',
      '.nm-notice-main{display:flex;flex-direction:column;gap:1px;min-width:0}',
      '.nm-notice-kicker{color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:14px;letter-spacing:.01em}',
      '.nm-notice-line{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap}',
      '.nm-notice-amount{font-size:14px;font-weight:750;line-height:18px;font-variant-numeric:tabular-nums}',
      '.nm-notice-sub{color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:14px;white-space:normal;overflow-wrap:anywhere}',
      '.nm-panel{position:absolute;box-sizing:border-box;padding:14px;border:1px solid var(--dsw-alias-border-l1);border-radius:18px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:0 18px 48px color-mix(in srgb,var(--dsw-alias-label-primary) 20%,transparent);overflow-y:auto;overscroll-behavior:contain;user-select:text;-webkit-user-select:text;cursor:default;animation:nm-panel-in .16s ease-out both;outline:none}',
      '.nm-panel-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:11px}',
      '.nm-panel-kicker{color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:15px;letter-spacing:.02em}',
      '.nm-panel-title{font-size:17px;font-weight:700;line-height:23px}',
      '.nm-icon-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:20px;line-height:1;cursor:pointer}',
      '.nm-icon-btn:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}',
      '.nm-icon-btn:focus-visible,.nm-primary:focus-visible,.nm-quick:focus-visible,.nm-delete:focus-visible,.nm-refresh-btn:focus-visible,.nm-manual-summary:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
      '.nm-total-card{padding:11px 12px;margin-bottom:7px;border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:var(--dsw-alias-bg-layer-1)}',
      '.nm-total-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}',
      '.nm-total-label{color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px}',
      '.nm-total-value{margin:1px 0 3px;font-size:28px;font-weight:750;line-height:35px;letter-spacing:-.025em;font-variant-numeric:tabular-nums}',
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
      '.nm-month-total{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-top:8px;padding-top:8px;border-top:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-size:11px;line-height:18px}',
      '.nm-month-total b{color:var(--dsw-alias-label-primary);font-size:18px;font-weight:750;line-height:24px;font-variant-numeric:tabular-nums}',
      '.nm-estimate{margin:0 2px 10px;color:var(--dsw-alias-label-secondary);font-size:10px;line-height:15px;opacity:.92}',
      '.nm-field-label{display:block;margin:0 0 5px;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px}',
      '.nm-input{display:block;box-sizing:border-box;width:100%;min-width:0;padding:7px 9px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;outline:none;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:18px}',
      '.nm-input:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 2px color-mix(in srgb,var(--dsw-alias-brand-primary) 18%,transparent)}',
      '.nm-error{margin:6px 0 0;color:var(--dsw-alias-state-error-primary);font-size:11px;line-height:16px}',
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
      '@media (prefers-reduced-motion:reduce){.nm-pet-button,.nm-pet-wrap.nm-pulse-spend .nm-pet-button,.nm-pet-wrap.nm-pulse-remind .nm-pet-button,.nm-pet-wrap.nm-pulse-greet .nm-pet-button,.nm-tail,.nm-ear-left,.nm-ear-right,.nm-notice,.nm-panel,.nm-status-dot.nm-sync-checking,.nm-refresh-icon{animation:none!important}.nm-chevron{transition:none}}',
    ].join('');

    function pad2(n) {
      return String(n).padStart(2, '0');
    }

    function dayKey(date) {
      const d = date || new Date();
      return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
    }

    function expressionAssetUrl(file) {
      return PET_ASSET_BASE + '/' + file + '?v=' + CLIENT_VERSION;
    }

    function prefersReducedMotion() {
      return typeof window !== 'undefined'
        && typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function pickRandom(list) {
      return list[Math.floor(Math.random() * list.length)];
    }

    function sampleDailyExpression(micros) {
      const spentMicros = Number(micros) || 0;
      const roll = Math.random();
      if (spentMicros < 5000000) return roll < 0.6 ? 'happy' : null;
      if (spentMicros <= 10000000) {
        if (roll < 0.3) return 'happy';
        if (roll < 0.6) return 'tired';
        return null;
      }
      if (roll < 0.2) return 'happy';
      if (roll < 0.6) return 'tired';
      if (roll < 0.7) return 'shock';
      if (roll < 0.8) return 'angry';
      return null;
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
      const normal = Array.isArray(normalWallets) ? normalWallets : [];
      const bonus = Array.isArray(bonusWallets) ? bonusWallets : [];
      const all = normal.concat(bonus);
      if (all.length === 0) return { currency: 'CNY', micros: 0, normalMicros: 0 };
      const currency = all.some(function (w) { return w && w.currency === 'CNY'; }) ? 'CNY'
        : all.some(function (w) { return w && w.currency === 'USD'; }) ? 'USD' : null;
      if (!currency) return null;
      let normalTotal = 0;
      let bonusTotal = 0;
      for (let i = 0; i < normal.length; i += 1) {
        const wallet = normal[i];
        if (!wallet || wallet.currency !== currency) continue;
        const micros = parseDecimalToMicros(wallet.balance);
        if (micros === null || micros < 0 || normalTotal + micros > Number.MAX_SAFE_INTEGER) return null;
        normalTotal += micros;
      }
      for (let i = 0; i < bonus.length; i += 1) {
        const wallet = bonus[i];
        if (!wallet || wallet.currency !== currency) continue;
        const micros = parseDecimalToMicros(wallet.balance);
        if (micros === null || micros < 0 || bonusTotal + micros > Number.MAX_SAFE_INTEGER) return null;
        bonusTotal += micros;
      }
      const total = normalTotal + bonusTotal;
      if (!Number.isSafeInteger(total)) return null;
      return { currency: currency, micros: total, normalMicros: normalTotal };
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
      const base = { accountKey: null, currency: 'CNY', lastMicros: null, lastNormalMicros: null, days: {}, lastCheckedAt: null, lastSpendAt: null, lastDeltaMicros: 0 };
      if (!raw || typeof raw !== 'object') return base;
      return {
        accountKey: typeof raw.accountKey === 'string' && raw.accountKey ? raw.accountKey.slice(0, 220) : null,
        currency: raw.currency === 'USD' ? 'USD' : 'CNY',
        lastMicros: Number.isSafeInteger(raw.lastMicros) && raw.lastMicros >= 0 ? raw.lastMicros : null,
        lastNormalMicros: Number.isSafeInteger(raw.lastNormalMicros) && raw.lastNormalMicros >= 0 ? raw.lastNormalMicros : null,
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

    function clampPositionFor(x, y, vw, vh) {
      return {
        x: Math.round(Math.max(8, Math.min(Number(x) || 0, Math.max(8, vw - ROOT_WIDTH - 8)))),
        y: Math.round(Math.max(62, Math.min(Number(y) || 62, Math.max(62, vh - ROOT_HEIGHT - 8)))),
      };
    }

    function clampPosition(x, y) {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      return clampPositionFor(x, y, vw, vh);
    }

    function anchorPosition(current, previous, next) {
      const oldW = previous && previous.w ? previous.w : (window.innerWidth || 1280);
      const oldH = previous && previous.h ? previous.h : (window.innerHeight || 800);
      const nextW = next && next.w ? next.w : (window.innerWidth || 1280);
      const nextH = next && next.h ? next.h : (window.innerHeight || 800);
      const oldRight = oldW - (current.x + ROOT_WIDTH);
      const oldBottom = oldH - (current.y + ROOT_HEIGHT);
      const anchorLeft = current.x <= oldRight;
      const anchorTop = current.y <= oldBottom;
      const nextX = anchorLeft ? current.x : nextW - ROOT_WIDTH - oldRight;
      const nextY = anchorTop ? current.y : nextH - ROOT_HEIGHT - oldBottom;
      return clampPositionFor(nextX, nextY, nextW, nextH);
    }

    function noticePlacement(pos, viewport, special) {
      const gap = 8;
      const width = special ? 260 : 230;
      const height = special ? 68 : 40;
      const leftSpace = pos.x;
      const rightSpace = viewport.w - (pos.x + ROOT_WIDTH);
      const aboveSpace = pos.y;
      const belowSpace = viewport.h - (pos.y + ROOT_HEIGHT);
      const edgeAlign = pos.x > viewport.w / 2 ? { right: '0px' } : { left: '0px' };
      if (aboveSpace >= height + gap) {
        return Object.assign({ bottom: (ROOT_HEIGHT + gap) + 'px' }, edgeAlign);
      }
      if (leftSpace >= width + gap || rightSpace >= width + gap) {
        return leftSpace >= rightSpace
          ? { right: (ROOT_WIDTH + gap) + 'px', top: '0px' }
          : { left: (ROOT_WIDTH + gap) + 'px', top: '0px' };
      }
      if (belowSpace >= height + gap) {
        return Object.assign({ top: (ROOT_HEIGHT + gap) + 'px' }, edgeAlign);
      }
      if (leftSpace >= 120 || rightSpace >= 120) {
        const onLeft = leftSpace >= rightSpace;
        const available = onLeft ? leftSpace : rightSpace;
        return onLeft
          ? { right: (ROOT_WIDTH + gap) + 'px', top: '0px', maxWidth: Math.max(120, available - gap) + 'px' }
          : { left: (ROOT_WIDTH + gap) + 'px', top: '0px', maxWidth: Math.max(120, available - gap) + 'px' };
      }
      return aboveSpace >= belowSpace
        ? Object.assign({ bottom: (ROOT_HEIGHT + gap) + 'px' }, edgeAlign)
        : Object.assign({ top: (ROOT_HEIGHT + gap) + 'px' }, edgeAlign);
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

    function SiameseWallet() {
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
      const [amount, setAmount] = useState('');
      const [note, setNote] = useState('');
      const [formError, setFormError] = useState('');
      const [pulse, setPulse] = useState(null);
      const [notice, setNotice] = useState(null);
      const [sync, setSync] = useState({ status: 'idle', checkedAt: null });
      const [petAnim, setPetAnim] = useState(null);
      const [idleFile, setIdleFile] = useState(function () {
        return pickRandom(EXPRESSION_SETS.cute);
      });
      const rootRef = useRef(null);
      const panelRef = useRef(null);
      const dragRef = useRef(null);
      const suppressClickRef = useRef(false);
      const pulseTimerRef = useRef(null);
      const noticeTimerRef = useRef(null);
      const animTimerRef = useRef(null);
      const rechargeTimerRef = useRef(null);
      const rechargeProcessingRef = useRef(false);
      const activeAnimRef = useRef(null);
      const noticeRef = useRef(null);
      const preloadRef = useRef([]);
      const idleFileRef = useRef(idleFile);
      const viewportRef = useRef(viewport);
      const lastLowBalanceReminderRef = useRef(0);
      const amountRef = useRef(null);
      const petButtonRef = useRef(null);
      const badgeButtonRef = useRef(null);
      const triggerRef = useRef('pet');
      const restoreFocusRef = useRef(false);
      const walletRef = useRef(wallet);
      walletRef.current = wallet;
      noticeRef.current = notice;
      idleFileRef.current = idleFile;
      viewportRef.current = viewport;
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
      const autoHasData = wallet.auto.lastMicros !== null;
      const reducedMotion = prefersReducedMotion();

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
          const next = { w: window.innerWidth || 1280, h: window.innerHeight || 800 };
          const previous = viewportRef.current;
          viewportRef.current = next;
          setViewport(next);
          setPos(function (current) { return anchorPosition(current, previous, next); });
        }
        window.addEventListener('resize', onResize);
        document.addEventListener('fullscreenchange', onResize);
        document.addEventListener('webkitfullscreenchange', onResize);
        return function () {
          window.removeEventListener('resize', onResize);
          document.removeEventListener('fullscreenchange', onResize);
          document.removeEventListener('webkitfullscreenchange', onResize);
        };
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
          if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
          if (rechargeTimerRef.current) window.clearTimeout(rechargeTimerRef.current);
          rechargeProcessingRef.current = false;
          activeAnimRef.current = null;
        };
      }, []);

      useEffect(function () {
        const files = prefersReducedMotion() ? PET_STATIC_IDLE_FILES : PET_PRELOAD_FILES;
        const images = files.map(function (file) {
          const image = new Image();
          image.src = expressionAssetUrl(file);
          return image;
        });
        preloadRef.current = images;
        return function () {
          images.forEach(function (image) { image.src = ''; });
          preloadRef.current = [];
        };
      }, []);

      const showPulse = useCallback(function (kind, duration) {
        setPulse({ kind: kind, id: Date.now() });
        if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
        pulseTimerRef.current = window.setTimeout(function () { setPulse(null); }, duration || 1300);
      }, []);

      const showNotice = useCallback(function (kind, extra, duration, variant) {
        setNotice({ kind: kind, cents: extra || 0, id: Date.now(), variant: variant || null });
        if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
        noticeTimerRef.current = window.setTimeout(function () { setNotice(null); }, duration || 3600);
      }, []);

      const chooseIdle = useCallback(function () {
        const variants = EXPRESSION_SETS.cute;
        if (!variants || variants.length === 0) return;
        const currentIdle = idleFileRef.current;
        const choices = variants.filter(function (file) { return file !== currentIdle; });
        const next = pickRandom(choices.length > 0 ? choices : variants);
        idleFileRef.current = next;
        setIdleFile(next);
      }, []);

      const playExpression = useCallback(function (category, duration, priority) {
        if (prefersReducedMotion()) return false;
        const variants = EXPRESSION_SETS[category];
        if (!variants || variants.length === 0) return false;
        const level = priority || 0;
        const current = activeAnimRef.current;
        if (current && current.priority > level) return false;
        const file = pickRandom(variants);
        const ms = duration || EXPRESSION_MS[category] || 1200;
        if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
        const token = { priority: level, file: file };
        activeAnimRef.current = token;
        setPetAnim({
          file: file,
          key: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
        });
        animTimerRef.current = window.setTimeout(function () {
          if (activeAnimRef.current !== token) return;
          activeAnimRef.current = null;
          chooseIdle();
          setPetAnim(null);
        }, ms);
        return true;
      }, [chooseIdle]);

      const canShowPet = useCallback(function () {
        if (document.hidden || document.visibilityState !== 'visible') return false;
        if (typeof document.hasFocus === 'function' && !document.hasFocus()) return false;
        const root = rootRef.current;
        if (!root || !root.isConnected) return false;
        const rect = root.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return false;
        const vw = window.innerWidth || 1280;
        const vh = window.innerHeight || 800;
        return rect.bottom > 0 && rect.right > 0 && rect.top < vh && rect.left < vw;
      }, []);

      const flushRechargeQueue = useCallback(function flush() {
        if (rechargeProcessingRef.current) return;
        if (!pendingRecharges.length) return;
        if (!canShowPet()) return;
        const amount = pendingRecharges.shift();
        rechargeProcessingRef.current = true;
        showNotice('recharge', amount);
        playExpression('happy', 3000, 3);
        rechargeTimerRef.current = window.setTimeout(function () {
          rechargeProcessingRef.current = false;
          rechargeTimerRef.current = null;
          flush();
        }, 3600);
      }, [canShowPet, playExpression, showNotice]);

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
          let rechargeMicros = 0;
          const days = Object.assign({}, prevAuto.days);
          if (hadBaseline && walletSummary.micros < prevAuto.lastMicros) {
            spentMicros = prevAuto.lastMicros - walletSummary.micros;
            const spentDay = dayKey(new Date(now));
            days[spentDay] = (days[spentDay] || 0) + spentMicros;
          } else if (hadBaseline && prevAuto.lastNormalMicros !== null && walletSummary.normalMicros > prevAuto.lastNormalMicros) {
            rechargeMicros = walletSummary.normalMicros - prevAuto.lastNormalMicros;
          }
          const nextWallet = {
            version: 2,
            manualEntries: prevWallet.manualEntries,
            auto: {
              accountKey: observedKey || prevAuto.accountKey,
              currency: walletSummary.currency,
              lastMicros: walletSummary.micros,
              lastNormalMicros: walletSummary.normalMicros,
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
            showNotice('autoSpend', spentMicros, undefined, pickRandom(DEDUCT_PHRASE_KEYS));
            playExpression(Math.random() < 0.5 ? 'shock' : 'angry', 3000, 2);
          } else if (rechargeMicros > 0) {
            pendingRecharges.push(rechargeMicros);
            flushRechargeQueue();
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
      }, [showPulse, showNotice, playExpression, flushRechargeQueue]);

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
        function onActive() { flushRechargeQueue(); }
        document.addEventListener('visibilitychange', onActive);
        window.addEventListener('focus', onActive);
        const timer = window.setInterval(onActive, 1000);
        onActive();
        return function () {
          document.removeEventListener('visibilitychange', onActive);
          window.removeEventListener('focus', onActive);
          window.clearInterval(timer);
        };
      }, [flushRechargeQueue]);

      useEffect(function () {
        const timer = window.setInterval(function () {
          if (document.hidden) return;
          const currentWallet = walletRef.current;
          if (currentWallet.auto.lastMicros !== null && currentWallet.auto.lastMicros < LOW_BALANCE_MICROS) return;
          if (activeAnimRef.current) return;
          const currentNotice = noticeRef.current;
          if (currentNotice && (currentNotice.kind === 'autoSpend' || currentNotice.kind === 'recharge')) return;
          if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
          showPulse('remind', 1250);
          showNotice('remind', 0);
        }, REMIND_EVERY_MS);
        return function () { window.clearInterval(timer); };
      }, [showPulse, showNotice]);

      useEffect(function () {
        const balance = wallet.auto.lastMicros;
        if (balance === null || balance >= LOW_BALANCE_MICROS) {
          lastLowBalanceReminderRef.current = 0;
          return undefined;
        }
        function remindLowBalance() {
          if (document.hidden) return;
          const currentBalance = walletRef.current.auto.lastMicros;
          if (currentBalance === null || currentBalance >= LOW_BALANCE_MICROS) return;
          const now = Date.now();
          if (lastLowBalanceReminderRef.current && now - lastLowBalanceReminderRef.current < LOW_BALANCE_REMIND_MS - 1000) return;
          lastLowBalanceReminderRef.current = now;
          playExpression('shock', LOW_BALANCE_ANIM_MS, 2);
          showNotice('lowBalance', 0, LOW_BALANCE_ANIM_MS, pickRandom(LOW_BALANCE_PHRASE_KEYS));
        }
        remindLowBalance();
        const timer = window.setInterval(remindLowBalance, LOW_BALANCE_REMIND_MS);
        return function () { window.clearInterval(timer); };
      }, [wallet.auto.lastMicros, playExpression, showNotice]);

      useEffect(function () {
        const timer = window.setInterval(function () {
          if (document.hidden) return;
          if (activeAnimRef.current) return;
          const currentWallet = walletRef.current;
          const spent = currentWallet.auto.days[dayKey(new Date())] || 0;
          if (prefersReducedMotion()) {
            chooseIdle();
            return;
          }
          const category = sampleDailyExpression(spent);
          if (category) playExpression(category, 0, 1);
          else chooseIdle();
        }, DAILY_EXPRESSION_CHECK_MS);
        return function () { window.clearInterval(timer); };
      }, [playExpression, chooseIdle]);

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
        if (notice.kind === 'spend') return { text: t('notice.spend') + ' ' + money(notice.cents) };
        if (notice.kind === 'autoSpend') return { text: t('notice.dsSpend') + ' ' + microsMoney(notice.cents) };
        if (notice.kind === 'lowBalance') {
          const balance = wallet.auto.lastMicros;
          return { text: t('notice.lowBalanceBefore') + ' ' + (balance === null ? '--' : microsMoney(balance)) + t(notice.variant || LOW_BALANCE_PHRASE_KEYS[0]) };
        }
        if (notice.kind === 'recharge') return { text: t('notice.recharge') + ' ' + microsMoney(notice.cents) };
        if (notice.kind === 'autoReady') return { text: t('notice.autoReady') };
        if (notice.kind === 'autoUpToDate') return { text: t('notice.autoUpToDate') };
        if (notice.kind === 'autoSignedOut') return { text: t('notice.autoSignedOut') };
        if (notice.kind === 'autoFailed') return { text: t('notice.autoFailed') };
        if (notice.kind === 'autoUnsupported') return { text: t('notice.autoUnsupported') };
        if (autoTodayMicros > 0) return { text: t('notice.dsToday') + ' ' + microsMoney(autoTodayMicros) };
        if (todayMicros > 0) return { text: t('notice.today') + ' ' + microsMoney(todayMicros) };
        if (autoHasData || sync.status === 'ready') return { text: t('notice.dsEmpty') };
        if (sync.status === 'signed-out') return { text: t('notice.autoSignedOut') };
        if (sync.status === 'failed') return { text: t('notice.autoFailed') };
        if (sync.status === 'unsupported') return { text: t('notice.autoUnsupported') };
        return { text: t('notice.empty') };
      };
      const noticeCopy = noticeFor();
      const deductNotice = !!(notice && notice.kind === 'autoSpend');
      const rechargeNotice = !!(notice && notice.kind === 'recharge');
      const lowBalanceNotice = !!(notice && notice.kind === 'lowBalance');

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

      const panelTitleId = 'nm-wallet-title';
      const idleFileForDisplay = reducedMotion ? idleFile.replace(/\.webp$/, '.png') : idleFile;
      const idleAsset = expressionAssetUrl(idleFileForDisplay);
      const petImage = petAnim ? expressionAssetUrl(petAnim.file) : idleAsset;
      const petImageKey = petAnim ? petAnim.key : 'idle:' + idleFileForDisplay;
      const noticeClass = 'nm-notice'
        + (deductNotice ? ' nm-notice-deduct' : '')
        + (rechargeNotice ? ' nm-notice-recharge' : '');
      const noticeStyle = noticePlacement(pos, viewport, !!(deductNotice || rechargeNotice || lowBalanceNotice));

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
          }, h('img', {
            key: petImageKey,
            className: 'nm-pet-img',
            src: petImage,
            alt: '',
            draggable: false,
            'aria-hidden': 'true',
          }))
        ),
        noticeCopy ? h('div', {
          className: noticeClass,
          role: 'status',
          'aria-live': 'polite',
          style: noticeStyle,
        },
        deductNotice ? h(React.Fragment, null,
          h('span', { className: 'nm-notice-coin', 'aria-hidden': 'true' }, '¥'),
          h('span', { className: 'nm-notice-main' },
            h('span', { className: 'nm-notice-kicker' }, t('notice.deduct')),
            h('span', { className: 'nm-notice-line' },
              h('b', { className: 'nm-notice-amount' }, '−' + microsMoney(notice.cents))),
            h('span', { className: 'nm-notice-sub' }, t(notice.variant || DEDUCT_PHRASE_KEYS[0])))) :
        rechargeNotice ? h(React.Fragment, null,
          h('span', { className: 'nm-notice-coin', 'aria-hidden': 'true' }, '+'),
          h('span', { className: 'nm-notice-main' },
            h('span', { className: 'nm-notice-kicker' }, t('notice.recharge')),
            h('b', { className: 'nm-notice-amount' }, '+' + microsMoney(notice.cents)))) :
        noticeCopy.text) : null,
        h('button', {
          type: 'button',
          ref: badgeButtonRef,
          className: 'nm-spend-badge',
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
        h('div', { className: 'nm-total-card' },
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
          h('div', { className: 'nm-month-total' },
            h('span', null, t('panel.month')),
            h('b', null, microsMoney(monthMicros)))),
        h('div', { className: 'nm-estimate' }, t('auto.estimate')),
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
      inject: ['slots', 'locale', 'remote', 'remote:account'],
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
          }, SiameseWallet);
        });
      },
    };
  },
});
