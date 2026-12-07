---
title: "Cleaning mixed Indonesian and English text for embeddings"
description: "Why you should clean lightly before embedding, and remove stop words only where the topic words are built."
date: 2026-10-28
tags: ["NLP", "Preprocessing"]
lang: en
pair: mixed-text
sample: true
---
Abstracts often switch between Indonesian and English. A common reflex is to strip everything down before modeling, but that can hurt more than it helps.

## Keep sentences intact for the embedding

Sentence-embedding models read word order and context. Removing stop words or stemming before embedding throws that context away. Clean only what is clearly noise, such as duplicated lines, page headers, and broken characters.

## Remove stop words where topic words are built

Stop words get in the way when naming topics. In BERTopic you can remove them at the vectorizer step, which leaves the embeddings untouched.

```python
from sklearn.feature_extraction.text import CountVectorizer
from bertopic import BERTopic

# stopwords: a list that merges Indonesian and English stop words
vectorizer = CountVectorizer(stop_words=stopwords, ngram_range=(1, 2))
topic_model = BERTopic(language="multilingual", vectorizer_model=vectorizer)
```

## Check what is left

Print the top words per topic. If common function words still appear, extend your stop word list and rerun only the vectorizer step.
