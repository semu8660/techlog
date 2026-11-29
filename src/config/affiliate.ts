// 収益化ID・リンクの一元管理ファイル。
// 取得したIDをここに記入するだけで全記事に反映されます（初期値は空＝無効）。
export const AFFILIATE = {
  amazon: { associateId: 'semu8660-22', // 例: 'yourname-22'
    baseUrl: 'https://www.amazon.co.jp/dp/' },
  rakuten: { affiliateId: '5a20acf4.8311c74f.5a20acf5.10219d40', // 楽天アフィリエイトID
    baseUrl: 'https://hb.afl.rakuten.co.jp/' },
  a8: { mediaId: '' },
  moshi: { publisherId: '' },
  adsense: { clientId: '', // 例: 'ca-pub-xxxxxxxxxxxxxxxx'
    slotInArticle: '', slotSidebar: '' },
};
export function amazonLink(asin: string): string {
  const id = AFFILIATE.amazon.associateId;
  const url = `${AFFILIATE.amazon.baseUrl}${asin}/`;
  return id ? `${url}?tag=${id}` : url;
}
