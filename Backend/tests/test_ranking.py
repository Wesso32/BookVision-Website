"""Verify Arabic and English text normalization used by ranking."""

from app.services.ranking import normalize_text


def test_normalize_text_normalizes_arabic_letters():
    assert normalize_text("الأبعاد") == normalize_text("الابعاد")
    assert normalize_text("إنسان") == normalize_text("انسان")


def test_normalize_text_removes_arabic_diacritics_and_tatweel():
    assert normalize_text("أبعادٌ ـ مجهولة") == "ابعاد مجهولة"


def test_normalize_text_preserves_english_behavior():
    assert normalize_text("Atomic Habits!") == "atomic habits"
