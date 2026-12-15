// 版权所有 (c) 2026 Wisp Breeze。保留所有权利。依 Elastic 许可证授权，详见 LICENSE。
(() => {
    'use strict';
    try {
        // 同一页面重复引用也只跑一次
        if (window['__deviceRedirectRan']) return;
        window['__deviceRedirectRan'] = true;

        // 存储 API 在隐私模式/file:// 下可能抛错，全部降级为"无哨兵"但不影响跳转
        const store = {
            get(k) { try { return sessionStorage.getItem(k); } catch (_) { return null; } },
            set(k, v) { try { sessionStorage.setItem(k, v); } catch (_) { return false; } return true; },
            del(k) { try { sessionStorage.removeItem(k); } catch (_) { return false; } return true; }
        };

        // 一次导航只允许一次跳转：目标文件缺失或落到 404 页时不会链式乱跳
        const guarded = store.get('__deviceRedirectGuard') === '1';
        store.del('__deviceRedirectGuard');

        // 从当前 URL 推导同目录的另一端文件名（index.html <-> index-m.html）
        const path = location.pathname;
        const dir = path.slice(0, path.lastIndexOf('/') + 1);
        const file = path.slice(dir.length) || 'index.html';
        const isMobilePage = /-m\.html?$/i.test(file);
        const mobileFile = isMobilePage ? file : file.replace(/(\.html?)$/i, '-m$1');
        const desktopFile = isMobilePage ? file.replace(/-m(\.html?)$/i, '$1') : file;
        // 不符合命名约定的文件直接放弃，绝不跳向自身
        if (mobileFile === file && !isMobilePage) return;
        if (desktopFile === file && isMobilePage) return;

        const isPhone = () => {
            const ua = navigator.userAgent.toLowerCase();
            const platform = (navigator['platform'] || '').toLowerCase();
            const touch = navigator.maxTouchPoints || 0;
            const isMacUa = /macintosh|macintel/i.test(ua);
            // 设计约定：平板归属桌面端，先做平板硬排除再判断手机
            // iPad 原生 UA、iPadOS 13+ 伪装成 Mac 的 UA
            if (/ipad/i.test(ua)) return false;
            // 注意：iPad/iPad Pro 的 UA 可能带 "Mobile/15E148" 且 maxTouchPoints 未必可靠，
            // 因此 Mac UA + 触控或 Mobile 标记必须优先按 iPad 处理，不能落到下面的手机判定
            if (isMacUa && (touch > 1 || /mobile\//i.test(ua))) return false;
            if (/macintel/i.test(platform) && touch > 1) return false;
            // Apple 移动端设备里除 iPhone/iPod 外均视为 iPad
            if (/like mac os x/i.test(ua) && !/iphone|ipod/i.test(ua)) return false;
            // 屏幕短边 >= 600px（平板级画布，手机短边一般 360~440px）一律按平板处理，
            // 不依赖 UA/UA-CH，兜住 iPad Pro 等大屏设备在 UA 伪装或 UA-CH 误报 mobile 的情况
            const sw = (typeof screen !== 'undefined' && screen.width) || 0;
            const sh = (typeof screen !== 'undefined' && screen.height) || 0;
            if (sw && sh && Math.min(sw, sh) >= 600) return false;
            // 安卓平板 / 其他平板
            if (/android/i.test(ua) && !/mobile/i.test(ua)) return false;
            if (/tablet|playbook|silk/i.test(ua)) return false;
            // 大屏触控设备按平板处理
            if (touch > 0 && innerWidth >= 768 && !/iphone|ipod|android.*mobile/i.test(ua)) return false;
            // 现代 API 只采信 true，false 不覆盖 UA（模拟器常返回桌面值）
            const uaData = navigator['userAgentData'];
            if (uaData && uaData.mobile === true) return true;
            // 手机 UA 显式匹配，不再使用泛化的 "mobile"（iPad UA 自带 Mobile/xxxx）
            return /iphone|ipod|windows phone|iemobile|blackberry|bb10|webos|opera mini|opera mobi|palm|android.*mobile|\(mobile[;)]/i.test(ua);
        };

        // 竖屏判断：优先 screen.orientation，退回到 window.orientation / 宽高比较
        const isPortrait = () => {
            const so = screen['orientation'];
            if (so && typeof so.type === 'string') return /^portrait/i.test(so.type);
            const o = window['orientation'];
            if (typeof o === 'number') return o === 0 || o === 180;
            return innerHeight >= innerWidth;
        };

        const phone = isPhone();

        const jump = (target) => {
            store.set('__deviceRedirectGuard', '1');
            location.replace(dir + target + location.search + location.hash);
        };

        // 期望端：非手机（iPad / iPad Pro / 平板 / PC）恒为桌面版；
        // 手机竖屏 -> 移动版，手机横屏 -> 桌面版
        const wantMobile = phone && isPortrait();

        if (!guarded) {
            let target = null;
            if (wantMobile && !isMobilePage) target = mobileFile;
            else if (!wantMobile && isMobilePage) target = desktopFile;
            if (target) { jump(target); return; }
        }

        // 只有手机才跟随旋转切换；iPad / iPad Pro / PC 始终留在桌面版，不注册监听
        if (!phone) return;

        // 防抖：一次旋转会连续触发多次 orientationchange/resize，合并为一次判定
        const DELAY = 300;
        let timer = 0;
        let lastPortrait = isPortrait();

        const sync = () => {
            timer = 0;
            const portrait = isPortrait();
            if (portrait === lastPortrait) return; // 方向实际未变化，忽略
            lastPortrait = portrait;
            if (portrait && !isMobilePage) jump(mobileFile);
            else if (!portrait && isMobilePage) jump(desktopFile);
        };

        const schedule = () => {
            if (timer) clearTimeout(timer);
            timer = setTimeout(sync, DELAY);
        };

        const so = screen['orientation'];
        if (so && typeof so.addEventListener === 'function') so.addEventListener('change', schedule);
        window.addEventListener('orientationchange', schedule);
        window.addEventListener('resize', schedule);
    } catch (_) {
        // 任何意外都静默降级，绝不向页面抛错
    }
})();
