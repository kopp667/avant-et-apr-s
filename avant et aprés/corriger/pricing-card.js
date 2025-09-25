/**
 * Mises à jour appliquées (invites utilisées):
 * - Composant carte réutilisable via createPricingCard(options).
 * - Accessibilité: aria-label, tabIndex, gestion disabled.
 * - Variantes: featured (mise en avant) et disabled (indisponible).
 */
export function createPricingCard(options) {
    const {
        title = "",
        price = "",
        features = [],
        buttonLabel = "",
        onClick = null,
        ariaLabel = null,
        featured = false,
        disabled = false
    } = options || {};

    const container = document.createElement("article");
    container.className = "pricing" + (featured ? " featured" : "") + (disabled ? " disabled" : "");
    container.tabIndex = 0;

    if (title) {
        const h2 = document.createElement("h2");
        h2.className = "title";
        h2.textContent = title;
        container.appendChild(h2);
    }

    if (price) {
        const p = document.createElement("p");
        p.className = "price";
        p.textContent = price;
        container.appendChild(p);
    }

    if (Array.isArray(features) && features.length > 0) {
        const ul = document.createElement("ul");
        ul.className = "features";
        for (const feature of features) {
            const li = document.createElement("li");
            li.textContent = feature;
            ul.appendChild(li);
        }
        container.appendChild(ul);
    }

    if (buttonLabel) {
        const btn = document.createElement("button");
        btn.className = "btn";
        btn.textContent = buttonLabel;
        if (ariaLabel) btn.setAttribute("aria-label", ariaLabel);
        if (disabled) {
            btn.disabled = true;
            btn.setAttribute("aria-disabled", "true");
        }
        if (!disabled && typeof onClick === "function") {
            btn.addEventListener("click", onClick);
        }
        container.appendChild(btn);
    }

    return container;
}

