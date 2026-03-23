# FundApp

Apache Cordova 製の投資信託管理アプリ。外部 API から取得したファンドデータ（基準価額・前日比・年間リターンなど）を一覧・詳細表示します。Android / iOS / Browser の 3 プラットフォームに対応しています。

---

## アプリ情報

| 項目 | 値 |
|---|---|
| アプリ名 | FundApp |
| パッケージ ID | com.example.fund |
| バージョン | 1.0.0 |
| ライセンス | Apache-2.0 |

---

## 対応プラットフォーム

| プラットフォーム | パッケージ | バージョン |
|---|---|---|
| Android | cordova-android | ^14.0.1 |
| iOS | cordova-ios | ^7.1.1 |
| Browser | cordova-browser | ^7.0.0 |

---

## 主な機能

| 画面 | 説明 |
|---|---|
| **ファンド一覧 (index)** | 投資信託の一覧をリスト表示。タップでダイアログ / ボトムシートに詳細を表示 |
| **詳細 (detail)** | 選択したファンドの日別基準価額・前日比・年間リターンをテーブル表示 |

### 一覧画面の UI コンポーネント

- **ダイアログモーダル**: ファンド詳細をオーバーレイで表示
- **ボトムシート**: 画面下部からスライドアップして詳細を表示

---

## 外部 API

| エンドポイント | 説明 |
|---|---|
| `http://toyohide.work/BrainLog/api/getFund` | 投資信託データ（名前・日付・基準価額・前日比・年間リターン・フラグ） |

### API レスポンス例

```json
{
  "data": [
    {
      "name": "eMAXIS Slim 全世界株式（オール・カントリー）",
      "relational_id": "111",
      "record": [
        {
          "date": "2024-09-24",
          "base_price": "24748",
          "compare_front": "+158円(+0.64％)",
          "yearly_return": "24.46％",
          "flag": "1"
        }
      ]
    }
  ]
}
```

---

## プラットフォーム別 HTTP 通信設定 (config.xml)

### Android

| 設定 | 値 | 目的 |
|---|---|---|
| scheme | http | WebView 配信を http://localhost に変更し Mixed Content を解消 |
| usesCleartextTraffic | true | OS レベルで HTTP 通信を許可 |

### iOS

| 設定 | 値 | 目的 |
|---|---|---|
| NSAllowsArbitraryLoads | true | ATS (App Transport Security) を無効化し HTTP API へのアクセスを許可 |

---

## プロジェクト構成

```
cordova_json_sample_4/
├── app/
│   ├── config.xml          # Cordova 設定ファイル（HTTP 通信許可設定含む）
│   ├── package.json        # npm / Cordova 依存関係
│   └── www/
│       ├── index.html      # ファンド一覧画面（ダイアログ・ボトムシート含む）
│       ├── detail.html     # ファンド詳細画面
│       ├── css/            # スタイルシート
│       ├── js/
│       │   ├── fund.js     # ファンドデータ取得ロジック
│       │   ├── index.js    # 一覧画面ロジック
│       │   └── detail.js   # 詳細画面ロジック
│       └── img/            # 画像リソース
└── data.txt                # API レスポンスのサンプルデータ
```

---

## セットアップ・ビルド

```bash
# 依存関係インストール
cd app
npm install

# Android ビルド
npx cordova build android

# iOS ビルド
npx cordova build ios

# ブラウザで実行
npx cordova run browser
```
