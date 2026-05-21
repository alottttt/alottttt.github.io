/* 标签切换逻辑 */
document.addEventListener('DOMContentLoaded', function () {

    var tabButtons = document.querySelectorAll('.tab-btn');
    var tabPanels = document.querySelectorAll('.tab-panel');

    function switchTab(targetId) {
        // 切换按钮激活态
        tabButtons.forEach(function (btn) {
            var isTarget = btn.getAttribute('data-tab') === targetId;
            btn.classList.toggle('active', isTarget);
            btn.setAttribute('aria-selected', isTarget ? 'true' : 'false');
        });

        // 切换面板
        tabPanels.forEach(function (panel) {
            var isTarget = panel.id === 'panel-' + targetId;
            panel.classList.toggle('active', isTarget);
        });
    }

    // 给每个按钮绑定点击事件
    tabButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var tabId = this.getAttribute('data-tab');
            if (tabId) {
                switchTab(tabId);

                // 同步 URL hash（可选：方便分享链接）
                if (history.replaceState) {
                    history.replaceState(null, '', '#' + tabId);
                }
            }
        });
    });

    // 页面加载时，检查 URL hash 恢复标签状态
    var hash = window.location.hash.replace('#', '');
    var validTabs = ['education', 'experience', 'skills'];
    if (hash && validTabs.indexOf(hash) !== -1) {
        switchTab(hash);
    }
});
