# 謝辞

Montage 字幕翻訳ツールは、多くの人、プロジェクト、組織の仕事に支えられています。このページは、その方々への感謝を伝える場所です。ご自身でもプロジェクトを手伝いたいという方は、[貢献の方法](../contribute/ja.md)から始めてみてください。

## 人

| 名前 | 役割 | 感謝のことば |
| --- | --- | --- |
| Peter (Meow P) | プロジェクト開発者 | プロジェクトの設計、開発、保守を率い、最初の構想を動くツールに仕上げました。 |
| Joey | コミュニティメンバー | たくさんのテストとフィードバックでプロジェクトの改善に貢献し、まだ粗いプロトタイプだった頃から変わらず支えてくれました。 |

## プロジェクトとモデル

人名や用語の認識を速める字幕用の単語リストと、SDH（聴覚障害者向け字幕）の内容の認識には、次のオープンソースプロジェクトを活用しています。

| プロジェクト | 作者 | ライセンス | 用途 |
| --- | --- | --- | --- |
| [stopwords-iso](https://github.com/stopwords-iso/stopwords-iso) | stopwords-iso | MIT | 多言語の一般的な単語 |
| [most-common-words-by-language](https://www.npmjs.com/package/most-common-words-by-language) | メンテナー | MIT | 単語の頻度リスト |
| [FrequencyWords](https://github.com/hermitdave/FrequencyWords) | hermitdave（OpenSubtitles のデータをもとに作成） | CC BY-SA 4.0 | 上記リストの基になる頻度データ |
| [stdlib first-name datasets](https://github.com/stdlib-js/stdlib) | stdlib | Apache-2.0 | 英語のファーストネーム |
| [Subtitle Edit](https://github.com/SubtitleEdit/subtitleedit) | Subtitle Edit の貢献者 | MIT | SDH の内容の認識 |

アプリでダウンロードできるローカルの認識モデルは、次の開発者によるものです。

| モデル | 作者 | ライセンス | 用途 |
| --- | --- | --- | --- |
| [BERT multilingual NER](https://huggingface.co/Xenova/bert-base-multilingual-cased-ner-hrl) | Davlan（ブラウザー向けに変換：Xenova） | AFL-3.0 | 多言語での人名の認識 |
| [DistilBERT multilingual NER](https://huggingface.co/Xenova/distilbert-base-multilingual-cased-ner-hrl) | Davlan（ブラウザー向けに変換：Xenova） | AFL-3.0 | 同じ言語に対応する軽量版 |
| [XLM-RoBERTa Japanese NER](https://huggingface.co/jiting/xlm-roberta-ner-japanese_onnx) | tsmatz（ブラウザー向けに変換：jiting） | MIT | 日本語での人名の認識 |

## 組織とプラットフォーム

- [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/) と [Crowdin](https://crowdin.com/project/montage-subtitle-translator) は、インターフェースの翻訳をホストしており、世界中のボランティアが一緒に取り組めるようにしてくれています。
- [Hugging Face](https://huggingface.co/) は、上記のモデルをホストしています。
- [GitHub](https://github.com/MontageSubs/subtitle-translator) と [Cloudflare](https://www.cloudflare.com/) は、コード、サイト、そのサービスをホストしています。

## 掲載について

お力添えくださった方は、どなたでもこのページに掲載できます。掲載するかどうかは、すべてご自身で決めていただけます。お名前やニックネームの掲載をご希望の場合も、掲載を望まない場合も、メンテナーにお伝えいただくか、[コミュニティ](../community/ja.md)でお知らせください。ご本人の同意なく、個人情報を追加することはありません。
