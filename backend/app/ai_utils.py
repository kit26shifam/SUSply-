"""Heuristic AI helpers (future-ready placeholders for ML/vision pipelines)."""


def analyze_listing_text(title: str, description: str) -> dict:
    text = f"{title} {description}".lower()

    category = "Other Essentials"
    co2 = 5.0
    waste = 0.5
    savings = 30.0
    min_p, max_p = 0, 25
    tags = ["Campus Reuse", "Eco Friendly"]

    if any(k in text for k in ["calc", "ti-84", "casio", "fx-"]):
        category = "Scientific Calculators"
        co2, waste, savings = 6.8, 0.3, 55.0
        min_p, max_p = 15, 45
        tags = ["Calculus Ready", "TI / Casio", "Exam Permitted", "Battery Tested"]
    elif any(k in text for k in ["textbook", "book", "physics", "calculus", "algorithm", "edition"]):
        category = "Engineering Textbooks"
        co2, waste, savings = 11.2, 1.9, 90.0
        min_p, max_p = 10, 40
        tags = ["Textbook", "No Highlighting", "Syllabus Aligned", "Hardcover"]
    elif any(k in text for k in ["coat", "apron"]):
        category = "Lab Coats"
        co2, waste, savings = 9.2, 0.75, 28.0
        min_p, max_p = 0, 12
        tags = ["OSHA Compliant", "Pure Cotton", "Freshly Laundered"]
    elif any(k in text for k in ["kit", "molecular", "caliper", "beaker", "sensor"]):
        category = "Lab Equipment"
        co2, waste, savings = 7.5, 0.6, 40.0
        min_p, max_p = 10, 30
        tags = ["Lab Grade", "All Parts Present", "Clean Spec"]
    elif any(k in text for k in ["hub", "arduino", "keyboard", "charger", "usb"]):
        category = "Electronics"
        co2, waste, savings = 14.0, 0.45, 50.0
        min_p, max_p = 15, 50
        tags = ["Working Electronics", "Tested", "Energy Efficient"]
    elif any(k in text for k in ["notebook", "pen", "binder", "flashcard"]):
        category = "Stationery"
        co2, waste, savings = 3.0, 0.8, 18.0
        min_p, max_p = 0, 10
        tags = ["Unused Sheets", "College Essentials"]

    condition = "Like New"
    if any(k in text for k in ["new", "sealed", "unopened"]):
        condition = "New"
    elif any(k in text for k in ["fair", "heavy", "crease", "wear"]):
        condition = "Fair"
    elif any(k in text for k in ["good", "minor"]):
        condition = "Good"

    return {
        "suggestedCategory": category,
        "suggestedCondition": condition,
        "suggestedPriceRange": {"min": min_p, "max": max_p},
        "estimatedCarbonOffsetKg": co2,
        "wasteDivertedKg": waste,
        "estimatedMoneySavedUSD": savings,
        "tags": tags,
        "isSimulated": True,
    }


def parse_natural_language_search(query: str) -> dict:
    q = query.lower()
    filters: dict = {"category": None, "listingType": None, "condition": None, "keywords": query.strip()}

    if any(k in q for k in ["calculator", "scientific", "ti-84", "casio"]):
        filters["category"] = "Scientific Calculators"
    elif any(k in q for k in ["textbook", "book", "physics", "algorithm"]):
        filters["category"] = "Engineering Textbooks"
    elif any(k in q for k in ["coat", "apron"]):
        filters["category"] = "Lab Coats"
    elif any(k in q for k in ["kit", "caliper", "molecular"]):
        filters["category"] = "Lab Equipment"
    elif any(k in q for k in ["stationery", "notebook", "paper"]):
        filters["category"] = "Stationery"
    elif any(k in q for k in ["electronic", "hub", "arduino"]):
        filters["category"] = "Electronics"

    if any(k in q for k in ["free", "donate", "donation"]):
        filters["listingType"] = "Donate"
    elif any(k in q for k in ["exchange", "swap", "trade"]):
        filters["listingType"] = "Exchange"
    elif any(k in q for k in ["buy", "cheap", "resale", "price"]):
        filters["listingType"] = "Resale"

    if any(k in q for k in ["new", "mint", "sealed"]):
        filters["condition"] = "New"

    return filters
