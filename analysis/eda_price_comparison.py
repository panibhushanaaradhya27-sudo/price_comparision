from pathlib import Path

import pandas as pd


PROJECT_ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = PROJECT_ROOT / "data" / "ecommerce_price_comparison.csv"
HISTORY_PATH = PROJECT_ROOT / "data" / "price_history.csv"
SUMMARY_PATH = PROJECT_ROOT / "outputs" / "eda_summary.txt"


def prepare_data() -> pd.DataFrame:
    df = pd.read_csv(DATA_PATH)
    df["final_price"] = df["selling_price"] + df["delivery_charge"]
    df["discount_amount"] = df["original_price"] - df["selling_price"]
    df["discount_percent"] = (df["discount_amount"] / df["original_price"]) * 100

    min_price = df["final_price"].min()
    max_price = df["final_price"].max()
    price_range = max(max_price - min_price, 1)

    df["price_score"] = 100 - ((df["final_price"] - min_price) / price_range * 100)
    df["rating_score"] = (df["rating"] / 5) * 100
    df["review_score"] = (df["reviews"] / df["reviews"].max()) * 100
    df["value_score"] = (
        df["price_score"] * 0.55
        + df["rating_score"] * 0.30
        + df["review_score"] * 0.15
    )
    return df


def prepare_history() -> pd.DataFrame:
    return pd.read_csv(HISTORY_PATH, parse_dates=["date"])


def build_summary(df: pd.DataFrame, history: pd.DataFrame) -> str:
    best_offer = df.sort_values("value_score", ascending=False).iloc[0]
    cheapest_offer = df.sort_values("final_price").iloc[0]
    best_discount = df.sort_values("discount_percent", ascending=False).iloc[0]
    best_rated = df.sort_values(["rating", "reviews"], ascending=False).iloc[0]

    platform_summary = (
        df.groupby("platform")
        .agg(
            average_final_price=("final_price", "mean"),
            average_discount=("discount_percent", "mean"),
            average_rating=("rating", "mean"),
            average_value_score=("value_score", "mean"),
        )
        .round(2)
        .sort_values("average_value_score", ascending=False)
    )

    brand_summary = (
        df.groupby("brand")
        .agg(
            average_price=("final_price", "mean"),
            average_rating=("rating", "mean"),
            average_discount=("discount_percent", "mean"),
        )
        .round(2)
        .sort_values("average_rating", ascending=False)
    )

    seasonal_summary = (
        history.groupby("season")["discount_percent"]
        .mean()
        .round(2)
        .sort_values(ascending=False)
    )

    overpriced = df[
        (df["final_price"] > df["final_price"].median())
        & (df["rating"] < df["rating"].median())
    ].sort_values("final_price", ascending=False)

    lines = [
        "Price Comparison EDA Summary",
        "=" * 30,
        f"Total offers analyzed: {len(df)}",
        f"Products analyzed: {df['product'].nunique()}",
        f"Platforms compared: {df['platform'].nunique()}",
        "",
        "Best recommended offer:",
        f"{best_offer['product']} on {best_offer['platform']} with value score {best_offer['value_score']:.2f}",
        "",
        "Lowest final price:",
        f"{cheapest_offer['product']} on {cheapest_offer['platform']} at INR {cheapest_offer['final_price']:.2f}",
        "",
        "Highest discount:",
        f"{best_discount['product']} on {best_discount['platform']} at {best_discount['discount_percent']:.2f}%",
        "",
        "Best rating signal:",
        f"{best_rated['product']} on {best_rated['platform']} with {best_rated['rating']} rating and {best_rated['reviews']} reviews",
        "",
        "Platform summary:",
        platform_summary.to_string(),
        "",
        "Brand analysis:",
        brand_summary.to_string(),
        "",
        "Seasonal discount analysis:",
        seasonal_summary.to_string(),
        "",
        "Potentially overpriced products:",
        overpriced[["product", "platform", "final_price", "rating", "value_score"]]
        .round(2)
        .to_string(index=False),
        "",
        "Recommendation logic:",
        "Value score = 55% price score + 30% rating score + 15% review score",
        "",
        "Dashboard note:",
        "Chart images are generated dynamically by backend.py and are not saved as static PNG files.",
    ]
    return "\n".join(lines)


def main() -> None:
    df = prepare_data()
    history = prepare_history()
    SUMMARY_PATH.parent.mkdir(parents=True, exist_ok=True)
    SUMMARY_PATH.write_text(build_summary(df, history), encoding="utf-8")
    print("EDA summary completed successfully.")
    print(f"Summary saved at: {SUMMARY_PATH}")
    print("Dynamic chart rendering is handled by backend.py.")


if __name__ == "__main__":
    main()
