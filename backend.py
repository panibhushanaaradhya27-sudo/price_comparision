# pyright: reportCallIssue=false, reportArgumentType=false, reportAttributeAccessIssue=false
"""Flask backend for dynamic EDA visualizations."""

import io
import base64
from pathlib import Path
from functools import lru_cache

import matplotlib

matplotlib.use("Agg")

import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

PROJECT_ROOT = Path(__file__).resolve().parent
DATA_PATH = PROJECT_ROOT / "data" / "ecommerce_price_comparison.csv"
HISTORY_PATH = PROJECT_ROOT / "data" / "price_history.csv"


@lru_cache(maxsize=1)
def prepare_data() -> pd.DataFrame:
    """Load and prepare data with calculated metrics"""
    try:
        df = pd.read_csv(DATA_PATH)
    except FileNotFoundError:
        print(f"CSV file not found at {DATA_PATH}")
        return pd.DataFrame()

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
    """Load price history data"""
    try:
        history = pd.read_csv(HISTORY_PATH, parse_dates=["date"])
        return history
    except FileNotFoundError:
        print(f"History file not found at {HISTORY_PATH}")
        return pd.DataFrame()


def fig_to_base64(fig) -> str:
    """Convert matplotlib figure to base64 string"""
    img_buffer = io.BytesIO()
    fig.savefig(img_buffer, format="png", dpi=100, bbox_inches="tight")
    img_buffer.seek(0)
    img_base64 = base64.b64encode(img_buffer.getvalue()).decode()
    plt.close(fig)
    return f"data:image/png;base64,{img_base64}"


@app.route("/api/product-analysis/<product_name>", methods=["GET"])
def get_product_analysis(product_name):
    """Generate analysis charts for a specific product"""
    df = prepare_data()
    history = prepare_history()

    if df.empty:
        return jsonify({"error": "Data not loaded"}), 500

    # Decode product name if URL encoded
    product_name = product_name.replace("%20", " ").replace("+", " ")

    # Filter data for this product
    product_data = df[df["product"].str.contains(product_name, case=False, na=False)]

    if product_data.empty:
        return jsonify({"error": f"Product '{product_name}' not found"}), 404
    
    sns.set_theme(style="whitegrid")
    charts = {}
    
    try:
        # 1. Price Comparison - Same product across platforms
        fig, ax = plt.subplots(figsize=(10, 6))
        product_sorted = product_data.sort_values("final_price")
        sns.barplot(
            data=product_sorted,
            x="platform",
            y="final_price",
            hue="platform",
            palette="Set2",
            legend=False,
            ax=ax,
        )
        ax.set_title(f"Price Comparison: {product_name}", fontsize=14, weight="bold")
        ax.set_xlabel("Website")
        ax.set_ylabel("Final Price (INR)")
        plt.xticks(rotation=25, ha="right")
        charts["price_comparison"] = fig_to_base64(fig)

        # 2. Platform comparison with ratings
        fig, ax = plt.subplots(figsize=(10, 6))
        product_sorted = product_data.sort_values("rating", ascending=False)
        sns.barplot(
            data=product_sorted,
            x="platform",
            y="rating",
            hue="platform",
            palette="husl",
            legend=False,
            ax=ax,
        )
        ax.set_title(f"Rating by Website: {product_name}", fontsize=14, weight="bold")
        ax.set_xlabel("Website")
        ax.set_ylabel("Rating (out of 5)")
        ax.set_ylim(0, 5)
        plt.xticks(rotation=25, ha="right")
        charts["rating_comparison"] = fig_to_base64(fig)

        # 3. Discount analysis for this product
        fig, ax = plt.subplots(figsize=(10, 6))
        product_discount = product_data.sort_values("discount_percent", ascending=False)
        sns.barplot(
            data=product_discount,
            x="platform",
            y="discount_percent",
            color="#e4572e",
            ax=ax,
        )
        ax.set_title(f"Discount % by Website: {product_name}", fontsize=14, weight="bold")
        ax.set_xlabel("Website")
        ax.set_ylabel("Discount %")
        plt.xticks(rotation=25, ha="right")
        charts["discount_comparison"] = fig_to_base64(fig)

        # 4. Price vs Rating scatter
        if len(product_data) > 0:
            fig, ax = plt.subplots(figsize=(10, 6))
            scatter = ax.scatter(product_data["final_price"], product_data["rating"],
                               s=200, alpha=0.6, c=product_data["reviews"], 
                               cmap="viridis")
            for _, row in product_data.iterrows():
                ax.annotate(row["platform"], 
                           (row["final_price"], row["rating"]),
                           xytext=(5, 5), textcoords='offset points', fontsize=9)
            ax.set_title(f"Price vs Rating: {product_name}", fontsize=14, weight="bold")
            ax.set_xlabel("Final Price (INR)")
            ax.set_ylabel("Rating")
            cbar = plt.colorbar(scatter, ax=ax)
            cbar.set_label("Review Count")
            charts["price_vs_rating"] = fig_to_base64(fig)
        
        # 5. Price distribution across platforms (pie chart if multiple)
        if len(product_data) > 1:
            fig, ax = plt.subplots(figsize=(8, 8))
            colors = sns.color_palette("husl", len(product_data))
            ax.pie(product_data["final_price"], 
                  labels=product_data["platform"],
                  autopct="%1.1f%%",
                  colors=colors,
                  startangle=90)
            ax.set_title(f"Price Distribution Across Websites: {product_name}", 
                        fontsize=14, weight="bold")
            charts["price_distribution"] = fig_to_base64(fig)
        
        # 6. Value Score (recommendation logic) for this product
        if "value_score" in product_data.columns:
            fig, ax = plt.subplots(figsize=(10, 6))
            product_sorted = product_data.sort_values("value_score", ascending=False)
            colors_gradient = sns.color_palette("RdYlGn", len(product_sorted))
            sns.barplot(
                data=product_sorted,
                x="platform",
                y="value_score",
                hue="platform",
                palette=colors_gradient,
                legend=False,
                ax=ax,
            )
            ax.set_title(f"Best Value Score: {product_name}", fontsize=14, weight="bold")
            ax.set_xlabel("Website")
            ax.set_ylabel("Value Score (Price + Rating + Reviews)")
            ax.set_ylim(0, 100)
            plt.xticks(rotation=25, ha="right")
            charts["value_score"] = fig_to_base64(fig)
        
        # 7. Price trend if history data exists
        if not history.empty:
            trend_data = history[history["product"].str.contains(product_name, case=False, na=False)]
            if not trend_data.empty:
                fig, ax = plt.subplots(figsize=(11, 6))
                for platform in trend_data["platform"].unique():
                    platform_data = trend_data[trend_data["platform"] == platform]
                    ax.plot(
                        platform_data["date"],
                        platform_data["final_price"],
                        marker="o",
                        label=platform,
                    )
                ax.set_title(f"Price Trend Over Time: {product_name}", 
                            fontsize=14, weight="bold")
                ax.set_xlabel("Date")
                ax.set_ylabel("Final Price (INR)")
                ax.legend()
                plt.xticks(rotation=45, ha="right")
                charts["price_trend"] = fig_to_base64(fig)

        return jsonify({
            "product": product_name,
            "charts": charts,
            "summary": {
                "lowest_price": float(product_data["final_price"].min()),
                "highest_price": float(product_data["final_price"].max()),
                "avg_rating": float(product_data["rating"].mean()),
                "best_value": product_data.loc[
                    product_data["value_score"].idxmax(), "platform"
                ]
                if "value_score" in product_data.columns
                else "N/A",
            }
        })

    except Exception as e:
        print(f"Error generating charts: {str(e)}")
        return jsonify({"error": str(e)}), 500


@app.route("/api/overall-analysis", methods=["GET"])
def get_overall_analysis():
    """Generate overall EDA analysis charts"""
    df = prepare_data()

    if df.empty:
        return jsonify({"error": "Data not loaded"}), 500

    sns.set_theme(style="whitegrid")
    charts = {}
    
    try:
        # 1. Average price by platform
        fig, ax = plt.subplots(figsize=(10, 6))
        platform_price = (
            df.groupby("platform", as_index=False)["final_price"]
            .mean()
            .sort_values("final_price")
        )
        sns.barplot(
            data=platform_price,
            x="platform",
            y="final_price",
            hue="platform",
            palette="Set2",
            legend=False,
            ax=ax,
        )
        ax.set_title("Average Final Price by Website", fontsize=14, weight="bold")
        ax.set_xlabel("Website")
        ax.set_ylabel("Average Final Price (INR)")
        plt.xticks(rotation=25, ha="right")
        charts["avg_price_by_platform"] = fig_to_base64(fig)

        # 2. Average discount by platform
        fig, ax = plt.subplots(figsize=(10, 6))
        platform_discount = (
            df.groupby("platform", as_index=False)["discount_percent"]
            .mean()
            .sort_values("discount_percent", ascending=False)
        )
        sns.barplot(
            data=platform_discount,
            x="platform",
            y="discount_percent",
            color="#e4572e",
            ax=ax,
        )
        ax.set_title("Average Discount % by Website", fontsize=14, weight="bold")
        ax.set_xlabel("Website")
        ax.set_ylabel("Average Discount %")
        plt.xticks(rotation=25, ha="right")
        charts["avg_discount_by_platform"] = fig_to_base64(fig)

        # 3. Price by category
        fig, ax = plt.subplots(figsize=(10, 6))
        category_price = (
            df.groupby("category", as_index=False)["final_price"]
            .mean()
            .sort_values("final_price", ascending=False)
        )
        sns.barplot(
            data=category_price,
            x="category",
            y="final_price",
            hue="category",
            palette="coolwarm",
            legend=False,
            ax=ax,
        )
        ax.set_title("Average Final Price by Category", fontsize=14, weight="bold")
        ax.set_xlabel("Category")
        ax.set_ylabel("Average Final Price (INR)")
        plt.xticks(rotation=45, ha="right")
        charts["avg_price_by_category"] = fig_to_base64(fig)

        # 4. Price vs Rating scatter
        fig, ax = plt.subplots(figsize=(11, 7))
        scatter = ax.scatter(
            df["final_price"],
            df["rating"],
            s=df["reviews"] / 10,
            alpha=0.6,
            c=df["value_score"],
            cmap="viridis",
        )
        ax.set_title("Price vs Rating (Size = Review Count)", fontsize=14, weight="bold")
        ax.set_xlabel("Final Price (INR)")
        ax.set_ylabel("Rating")
        cbar = plt.colorbar(scatter, ax=ax)
        cbar.set_label("Value Score")
        charts["overall_price_vs_rating"] = fig_to_base64(fig)

        # 5. Top recommended offers
        fig, ax = plt.subplots(figsize=(11, 7))
        top_offers = df.sort_values("value_score", ascending=False).head(10)
        labels = top_offers["product"] + " - " + top_offers["platform"]
        sns.barplot(data=pd.DataFrame({
            "labels": labels,
            "value_score": top_offers["value_score"].values
        }), x="value_score", y="labels", color="#13795b", ax=ax)
        ax.set_title("Top 10 Recommended Offers (Best Value)", fontsize=14, weight="bold")
        ax.set_xlabel("Value Score")
        charts["top_10_offers"] = fig_to_base64(fig)
        
        # 6. Brand analysis
        fig, ax = plt.subplots(figsize=(10, 6))
        brand_price = (
            df.groupby("brand", as_index=False)["final_price"]
            .mean()
            .sort_values("final_price", ascending=False)
        )
        sns.barplot(
            data=brand_price,
            x="brand",
            y="final_price",
            hue="brand",
            palette="husl",
            legend=False,
            ax=ax,
        )
        ax.set_title("Average Price by Brand", fontsize=14, weight="bold")
        ax.set_xlabel("Brand")
        ax.set_ylabel("Average Final Price (INR)")
        plt.xticks(rotation=45, ha="right")
        charts["avg_price_by_brand"] = fig_to_base64(fig)

        # 7. Discount products pie chart
        fig, ax = plt.subplots(figsize=(8, 8))
        discounted_count = (df["discount_percent"] > 0).sum()
        no_discount_count = len(df) - discounted_count
        ax.pie([discounted_count, no_discount_count],
              labels=[f"Discounted\n({discounted_count})", f"No Discount\n({no_discount_count})"],
              autopct="%1.1f%%",
              colors=["#0f8b8d", "#dbe2ea"],
              startangle=90)
        ax.set_title("Products with Discounts", fontsize=14, weight="bold")
        charts["discount_pie"] = fig_to_base64(fig)
        
        return jsonify({
            "charts": charts,
            "summary": {
                "total_products": len(df),
                "total_platforms": df["platform"].nunique(),
                "avg_price": float(df["final_price"].mean()),
                "avg_rating": float(df["rating"].mean()),
                "avg_discount": float(df["discount_percent"].mean())
            }
        })

    except Exception as e:
        print(f"Error generating overall analysis: {str(e)}")
        return jsonify({"error": str(e)}), 500


@app.route("/api/health", methods=["GET"])
def health_check():
    """Health check endpoint"""
    return jsonify({"status": "Backend is running!"})


if __name__ == "__main__":
    print("Starting EDA visualization backend...")
    print(f"Data path: {DATA_PATH}")
    print("Dynamic charts are generated in memory and returned to the dashboard.")
    app.run(debug=True, port=5001, host="localhost", use_reloader=False)
