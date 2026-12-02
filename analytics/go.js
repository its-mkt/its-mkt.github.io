/*
 * 옛 사이트 분석(its.itket.com/analytics/) 주소 → 광고 인사이트 '화면별 통계'(cafe24) 같은 화면으로 넘긴다.
 * 2026-12-02 its-mkt/analytics 저장소를 ad-insight 로 합치고 그 Pages 를 껐다. index.html(/analytics/)과 404.html(/analytics/… 깊은 주소)이 함께 쓴다.
 *   /analytics/itket                     → /its/ad-insight/itket/analytics
 *   /analytics/oncore/conversion?m=…     → /its/ad-insight/oncore/analytics?tab=conversion  (기간 m 은 새 화면의 기간 바가 정한다)
 *   /analytics/itket/page?q=/goods/123   → /its/ad-insight/itket/analytics?tab=page&q=/goods/123
 * 예전 해시 주소(#conversion/2026-10, #page/검색어/2026-10)도 탭·검색어를 살린다.
 */
(function () {
  var m = location.pathname.match(/^\/analytics(?:\/|$)(.*)$/);
  if (!m) return;
  var parts = m[1].split('/').filter(Boolean);
  var site = parts[0] === 'oncore' || parts[0] === 'itket' ? parts.shift() : 'itket';
  var tabs = ['overview', 'conversion', 'content', 'page'];
  var tab = parts[0] || 'overview', q = '';
  var hash = location.hash.replace(/^#/, '');
  if (hash) {
    var h = hash.split('/');
    tab = h[0];
    if (tab === 'page') { try { q = decodeURIComponent(h[1] || ''); } catch (e) { q = ''; } }
  } else if (tab === 'page') {
    q = new URLSearchParams(location.search).get('q') || '';
  }
  if (tabs.indexOf(tab) < 0) tab = 'overview';
  var params = [];
  if (tab !== 'overview') params.push('tab=' + tab);
  if (tab === 'page' && q.trim()) params.push('q=' + encodeURIComponent(q.trim()).replace(/%2F/gi, '/'));
  location.replace('https://itketweb.cafe24.com/its/ad-insight/' + site + '/analytics' + (params.length ? '?' + params.join('&') : ''));
})();
