---
name: openreview-blocks-automated-reading
description: fetching a paper from openreview.net, or a NeurIPS/ICLR/workshop listing whose only full-text link is OpenReview
type: gotcha
date: 2026-12-07
---

openreview.net serves a browser-verification challenge to web fetches, so the paper can't be read automatically, and the user can't log in to OpenReview either. Don't retry it. Look instead for: an arXiv copy (search by exact title and by each author), the workshop's own site (e.g. fast-workshop.github.io), and the senior author's homepage or paper list. Workshop papers often reach arXiv around the camera-ready deadline. If nothing turns up, suggest emailing the authors.
