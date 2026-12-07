---
title: "Mengapa topic model tetap perlu diperiksa manusia"
description: "Skor koherensi yang bagus tidak berarti topiknya masuk akal. Rutinitas singkat untuk memeriksanya dengan membaca."
date: 2026-11-20
tags: ["NLP", "BERTopic", "Evaluasi"]
lang: id
pair: human-check
sample: true
---
Saat pertama kali mengelompokkan abstrak dengan BERTopic, skor koherensinya terlihat baik. Lalu saya membaca topiknya, dan dua di antaranya campuran gagasan yang tidak berhubungan.

## Yang tidak bisa dikatakan skor

Koherensi mengukur seberapa sering kata teratas sebuah topik muncul bersama. Skor itu tidak memberi tahu apakah manusia akan menamai topik itu sama, atau apakah dua topik seharusnya jadi satu.

## Rutinitas singkat

1. Cetak sepuluh kata teratas untuk setiap topik.
2. Baca lima dokumen acak dari tiap topik.
3. Tulis satu kalimat yang menamai topik itu. Kalau tidak bisa, topiknya lemah.
4. Periksa kelompok outlier. Sering kali di sana tersembunyi tema yang nyata.

```python
from bertopic import BERTopic

topic_model = BERTopic(language="multilingual", min_topic_size=15)
topics, probs = topic_model.fit_transform(docs)
topic_model.get_topic_info().head(10)
```

## Kesimpulan

Pakai skor untuk membandingkan pengaturan, dan pakai bacaan Anda sendiri untuk memutuskan hasil mana yang dipercaya.
