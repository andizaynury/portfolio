---
title: "Membersihkan teks campuran Indonesia dan Inggris untuk embedding"
description: "Mengapa pembersihan sebelum embedding sebaiknya ringan, dan stop word dibuang hanya di tahap penyusunan kata topik."
date: 2026-10-28
tags: ["NLP", "Prapemrosesan"]
lang: id
pair: mixed-text
sample: true
---
Abstrak sering berganti antara Bahasa Indonesia dan Inggris. Refleks umumnya adalah membersihkan semuanya habis-habisan sebelum pemodelan, tapi itu bisa merugikan.

## Biarkan kalimat utuh untuk embedding

Model sentence-embedding membaca urutan kata dan konteks. Menghapus stop word atau melakukan stemming sebelum embedding membuang konteks itu. Bersihkan hanya yang jelas merupakan noise, seperti baris ganda, header halaman, dan karakter rusak.

## Hapus stop word di tahap penyusunan kata topik

Stop word mengganggu saat memberi nama topik. Di BERTopic Anda bisa menghapusnya pada tahap vectorizer, sehingga embedding tidak tersentuh.

```python
from sklearn.feature_extraction.text import CountVectorizer
from bertopic import BERTopic

# stopwords: daftar gabungan stop word Indonesia dan Inggris
vectorizer = CountVectorizer(stop_words=stopwords, ngram_range=(1, 2))
topic_model = BERTopic(language="multilingual", vectorizer_model=vectorizer)
```

## Periksa sisanya

Cetak kata teratas per topik. Kalau kata fungsi umum masih muncul, perluas daftar stop word dan jalankan ulang hanya tahap vectorizer.
