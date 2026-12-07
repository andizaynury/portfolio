---
title: "Why topic models still need a human check"
description: "A good coherence score does not mean your topics make sense. A short routine for checking them by reading."
date: 2026-11-20
tags: ["NLP", "BERTopic", "Evaluation"]
lang: en
pair: human-check
sample: true
---
When I first clustered abstracts with BERTopic, the coherence score looked fine. Then I read the topics, and two of them were a mix of unrelated ideas.

## What a score cannot tell you

Coherence measures how often a topic's top words appear together. It does not tell you whether a person would name the topic the same way, or whether two topics should have been one.

## A short routine

1. Print the top ten words for every topic.
2. Read five random documents from each topic.
3. Write one sentence naming the topic. If you cannot, the topic is weak.
4. Look at the outlier group. It often hides a real theme.

```python
from bertopic import BERTopic

topic_model = BERTopic(language="multilingual", min_topic_size=15)
topics, probs = topic_model.fit_transform(docs)
topic_model.get_topic_info().head(10)
```

## Takeaway

Use the score to compare settings, and use your own reading to decide which result to trust.
