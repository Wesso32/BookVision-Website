# Week 5 CLIP Experiment Results

Run date: 13 Jul 2026

Command:

```powershell
cd Backend
python -m app.scripts.run_clip_experiment
```

Configuration:

- Model: `openai/clip-vit-base-patch32`
- Device: CPU
- Candidate set: four known Arabic cover fixtures
- Non-book input: `not-book.jpg`
- CLIP remains experimental and is not part of the recognition request path.

Timing:

- Cold cached-model load and first embedding: 9.76 seconds
- Warm embedding: 0.05 seconds
- The first-ever model download happened separately and is not included in the cold timing.

Results:

| Query | First result | First score | Outcome |
| --- | --- | ---: | --- |
| `الابعاد-المجهولة.jpg` | Same cover | 1.0000 | Correct |
| `انسان-بعد-التحديث.jpg` | Same cover | 1.0000 | Correct |
| `ليالي-الف-ليلة.jpg` | Same cover | 1.0000 | Correct |
| `اشياء-جميلة-difficult.jpg` | Same cover | 1.0000 | Correct |

All four identical known-cover queries ranked themselves first. Similarity between different known covers ranged from `0.7099` to `0.8703`.

The non-book image produced these similarities:

| Candidate | Similarity |
| --- | ---: |
| `اشياء-جميلة-difficult.jpg` | 0.5576 |
| `ليالي-الف-ليلة.jpg` | 0.4544 |
| `الابعاد-المجهولة.jpg` | 0.4105 |
| `انسان-بعد-التحديث.jpg` | 0.3655 |

Conclusion:

- The identical-cover sanity check passed for all four known covers.
- The non-book maximum (`0.5576`) was below every different-cover comparison in this small set.
- CLIP similarity is not a probability and must not create a match by itself.
- This experiment compares exact fixture images. A later experiment should use a second photo or transformed version of each cover to measure robustness.
