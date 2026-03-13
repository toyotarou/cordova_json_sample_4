/**
 * FundStore - 投資信託データの取得と管理
 * pokemon.js と同じモジュールパターンで実装
 */
const FundStore = (() => {
  const API_URL = 'http://toyohide.work/BrainLog/api/getFund';

  let _funds = [];

  /** 全ファンドデータを取得して内部に保持する */
  const fetchAll = async () => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
    const data = await res.json();
    console.log('Fetched fund data:', data);
    _funds = data.data;
    return _funds;
  };

  return { fetchAll };
})();
