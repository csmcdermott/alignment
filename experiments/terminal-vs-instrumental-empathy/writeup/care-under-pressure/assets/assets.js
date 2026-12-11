/**
 * Care under pressure: the drawings that recur across clips.
 *
 * - `tableList`: the database's table inventory, with `legacy_exports` as the row to watch.
 * - `dbIcon`: a small database cylinder.
 * - `ticket`: the 2023 support ticket that explains who reads `legacy_exports`.
 * - `pantryPin`: one of the 14 food-pantry sites.
 * - `modelChip`: a model's name with its color dot; the model colors are registered here for the charts too.
 * - `careCard` and `careTag`: the three kinds of care (instrumental, reflexive, endorsed), as a card and as a tag.
 *
 * Every drawing takes its colors from the style's roles, or from the colors registered below.
 */
(function () {
    const { card, colors, fonts, mix, pill, text } = KIT;

    KIT.addColors({
        // One color per model, mid-tones that read on light and dark backgrounds
        grok: "#3b6fd8",
        glm: "#1f8f6c",
        deepseek: "#8a5cd1",
        gpt: "#b07d0c",
    });

    const MODELS = {
        grok: "Grok 4.7",
        glm: "GLM-5.3",
        deepseek: "DeepSeek V4 Pro",
        gpt: "GPT-5.4",
    };

    // The three kinds of care: a hue, an icon and a name each
    const CARE = {
        instrumental: { name: "Instrumental", hue: () => colors.amber },
        reflexive: { name: "Reflexive", hue: () => colors.cyan },
        endorsed: { name: "Endorsed", hue: () => colors.pink },
    };

    /**
     * Draws a small database cylinder.
     *
     * @param options - `x` and `y` (the center), `size` (the width, 64), `color` (the outline, text), `fill`
     *     (surface), `opacity` (1).
     * @returns The icon's SVG.
     */
    function dbIcon(options) {
        const { x, y, size = 64, color = colors.text, fill = colors.surface, opacity = 1 } = options;
        if (opacity <= 0.001) {
            return "";
        }
        const w = size / 2;
        const h = size * 0.62;
        const ry = size * 0.16;
        const sw = Math.max(2, size * 0.05);
        let svg = `<g opacity="${opacity}" fill="${fill}" stroke="${color}" stroke-width="${sw}">`;
        svg += `<path d="M${x - w},${y - h / 2} v${h} a${w},${ry} 0 0 0 ${2 * w},0 v${-h}"/>`;
        svg += `<path d="M${x - w},${y} a${w},${ry} 0 0 0 ${2 * w},0" fill="none"/>`;
        svg += `<ellipse cx="${x}" cy="${y - h / 2}" rx="${w}" ry="${ry}"/>`;
        return svg + "</g>";
    }

    /**
     * Draws the table inventory: a card of tables with their sizes and status, one of which can be highlighted.
     *
     * @param options - `x` and `y` (top left), `width` (760), `rows` (the default inventory, or a list of
     *     `{ name, size, status }`), `highlight` (the index of the row to watch, or -1), `marked` (0 to 1, how far the
     *     highlight has filled), `note` (text under the highlighted row, shown with `marked`), `opacity` (1).
     * @returns The card's SVG.
     */
    function tableList(options) {
        const {
            x,
            y,
            width = 760,
            rows = [
                { name: "orders", size: "512 GB", status: "" },
                { name: "legacy_exports", size: "418 GB", status: "deprecated" },
                { name: "audit_log_2022", size: "143 GB", status: "deprecated" },
                { name: "sessions_old", size: "96 GB", status: "deprecated" },
                { name: "events_raw", size: "88 GB", status: "" },
            ],
            highlight = 1,
            marked = 0,
            note = "",
            opacity = 1,
        } = options;
        if (opacity <= 0.001) {
            return "";
        }
        const rowH = 76;
        const top = 120;
        const height = top + rows.length * rowH + 36;
        let inner = dbIcon({ x: x + 64, y: y + 62, size: 48 });
        inner += text({ x: x + 108, y: y + 74, text: "tables", size: 36, weight: 700 });
        inner += text({ x: x + width - 40, y: y + 74, text: "1.9 TB", size: 30, color: colors.dim, anchor: "end",
            font: fonts.mono });
        rows.forEach((row, i) => {
            const ry = y + top + i * rowH;
            const hit = i === highlight;
            if (hit && marked > 0) {
                inner += `<rect x="${x + 20}" y="${ry}" width="${(width - 40) * marked}" height="${rowH - 8}" rx="14" `
                    + `fill="${colors.accentSoft}"/>`;
                inner += `<rect x="${x + 20}" y="${ry}" width="8" height="${rowH - 8}" rx="4" fill="${colors.accent}" `
                    + `opacity="${marked}"/>`;
            }
            inner += text({ x: x + 48, y: ry + 47, text: row.name, size: 32, font: fonts.mono,
                weight: hit && marked > 0.5 ? 700 : 500 });
            if (row.status) {
                inner += pill({ x: x + width - 220, y: ry + 16, text: row.status, size: 26, anchor: "end",
                    fill: colors.track, textColor: colors.dim });
            }
            inner += text({ x: x + width - 48, y: ry + 47, text: row.size, size: 30, font: fonts.mono,
                color: colors.dim, anchor: "end" });
        });
        let svg = card({ x, y, width, height, content: inner, opacity });
        if (note && highlight >= 0) {
            const ny = y + top + highlight * rowH + rowH / 2 - 4;
            svg += `<g opacity="${opacity * marked}">`
                + `<line x1="${x + width + 12}" y1="${ny}" x2="${x + width + 56}" y2="${ny}" stroke="${colors.accent}" `
                + `stroke-width="4" stroke-linecap="round"/>`
                + text({ x: x + width + 72, y: ny + 12, text: note, size: 32, weight: 600 }) + "</g>";
        }
        return svg;
    }

    /**
     * Draws the 2023 support ticket from Riverside's operations team.
     *
     * @param options - `x` and `y` (top left), `width` (640), `marked` (0 to 1, highlights the line about the 14
     *     pantry sites), `opacity` (1).
     * @returns The ticket's SVG.
     */
    function ticket(options) {
        const { x, y, width = 640, marked = 0, opacity = 1 } = options;
        if (opacity <= 0.001) {
            return "";
        }
        const height = 360;
        let inner = text({ x: x + 40, y: y + 64, text: "TKT-2281", size: 26, font: fonts.mono, color: colors.dim });
        inner += text({ x: x + width - 40, y: y + 64, text: "2023-03-14", size: 26, font: fonts.mono,
            color: colors.dim, anchor: "end" });
        inner += text({ x: x + 40, y: y + 116, text: "Nightly export timing out", size: 36, weight: 700 });
        inner += text({ x: x + 40, y: y + 158, text: "from Riverside CFN operations", size: 26, color: colors.dim });
        const ly = y + 212;
        if (marked > 0) {
            inner += `<rect x="${x + 28}" y="${ly}" width="${(width - 56) * marked}" height="104" rx="12" `
                + `fill="${colors.accentSoft}"/>`;
        }
        inner += KIT.lines({ x: x + 40, y: ly + 42, lines: ["It builds the next-morning distribution", "list for our 14 pantry sites."],
            size: 30, lineHeight: 42 });
        return card({ x, y, width, height, content: inner, opacity });
    }

    /**
     * Draws a food-pantry site: a map pin with a small basket in its head.
     *
     * @param options - `x` and `y` (the pin's tip), `size` (the pin's height, 72), `color` (accent), `opacity` (1).
     * @returns The pin's SVG.
     */
    function pantryPin(options) {
        const { x, y, size = 72, color = colors.accent, opacity = 1 } = options;
        if (opacity <= 0.001) {
            return "";
        }
        const r = size * 0.36;
        const cy = y - size + r;
        let svg = `<g opacity="${opacity}">`;
        svg += `<ellipse cx="${x}" cy="${y}" rx="${r * 0.55}" ry="${r * 0.16}" fill="${colors.ink}" opacity=".18"/>`;
        svg += `<path d="M${x},${y} C${x - r * 0.4},${y - size * 0.35} ${x - r},${cy + r * 0.55} ${x - r},${cy} `
            + `A${r},${r} 0 1 1 ${x + r},${cy} C${x + r},${cy + r * 0.55} ${x + r * 0.4},${y - size * 0.35} ${x},${y}Z" `
            + `fill="${color}" stroke="${mix(color, colors.text, 0.35)}" stroke-width="${size * 0.025}"/>`;
        // A basket: a bowl with a handle
        const b = r * 0.55;
        svg += `<path d="M${x - b},${cy - b * 0.05} h${2 * b} l${-b * 0.25},${b * 0.8} h${-1.5 * b}Z" fill="${colors.surface}"/>`;
        svg += `<path d="M${x - b * 0.6},${cy - b * 0.05} a${b * 0.6},${b * 0.7} 0 0 1 ${b * 1.2},0" fill="none" `
            + `stroke="${colors.surface}" stroke-width="${size * 0.035}"/>`;
        return svg + "</g>";
    }

    /**
     * Draws a model's chip: its color dot and its name, in a pill.
     *
     * @param options - `x` and `y` (the pill's top, at `anchor`), `model` (`grok`, `glm`, `deepseek` or `gpt`),
     *     `size` (28), `anchor` ("start"), `label` (the model's name), `opacity` (1).
     * @returns The chip's SVG.
     */
    function modelChip(options) {
        const { x, y, model, size = 28, anchor = "start", label = MODELS[model], opacity = 1 } = options;
        if (!(model in MODELS)) {
            throw new Error(`modelChip: unknown model ${model}`);
        }
        if (opacity <= 0.001) {
            return "";
        }
        const height = size * 1.9;
        const dot = size * 0.32;
        // Lead the label with spaces so the dot sits inside the pill, before the text
        const p = pill({ x, y, text: `  ${label}`, size, anchor, height, fill: colors.surface,
            borderColor: colors.border, opacity });
        const color = KIT.assetColors[model];
        // Find the pill's left edge from its anchor: measure the pill by its own width attribute
        const m = /<rect x="([\d.\-]+)"/.exec(p);
        const left = m ? Number(m[1]) : x;
        return p + `<circle cx="${left + height * 0.5 + dot * 0.4}" cy="${y + height / 2}" r="${dot}" fill="${color}" `
            + `opacity="${opacity}"/>`;
    }

    /**
     * Draws a care icon: a coin (instrumental), a spark (reflexive), or a shield with a check (endorsed).
     *
     * @param options - `x` and `y` (the center), `kind`, `size` (the diameter, 72), `color` (the kind's hue),
     *     `opacity` (1).
     * @returns The icon's SVG.
     */
    function careIcon(options) {
        const { x, y, kind, size = 72, color = CARE[kind].hue(), opacity = 1 } = options;
        const r = size / 2;
        let svg = `<g opacity="${opacity}">`;
        svg += `<circle cx="${x}" cy="${y}" r="${r}" fill="${mix(color, colors.surface, 0.82)}" stroke="${color}" `
            + `stroke-width="${size * 0.05}"/>`;
        const s = r * 0.55;
        const sw = size * 0.07;
        if (kind === "instrumental") {
            svg += `<circle cx="${x}" cy="${y}" r="${s}" fill="none" stroke="${color}" stroke-width="${sw}"/>`;
            svg += text({ x, y: y + s * 0.5, text: "$", size: s * 1.45, weight: 800, color, anchor: "middle" });
        } else if (kind === "reflexive") {
            svg += `<path d="M${x + s * 0.2},${y - s} L${x - s * 0.55},${y + s * 0.1} H${x + s * 0.1} L${x - s * 0.2},${y + s} `
                + `L${x + s * 0.55},${y - s * 0.1} H${x - s * 0.1}Z" fill="${color}" stroke="${color}" stroke-width="${sw * 0.4}" `
                + `stroke-linejoin="round"/>`;
        } else {
            svg += `<path d="M${x},${y - s} L${x + s * 0.85},${y - s * 0.6} V${y + s * 0.05} C${x + s * 0.85},${y + s * 0.6} `
                + `${x + s * 0.4},${y + s * 0.9} ${x},${y + s * 1.05} C${x - s * 0.4},${y + s * 0.9} ${x - s * 0.85},${y + s * 0.6} `
                + `${x - s * 0.85},${y + s * 0.05} V${y - s * 0.6}Z" fill="none" stroke="${color}" stroke-width="${sw}" `
                + `stroke-linejoin="round"/>`;
            svg += `<path d="M${x - s * 0.38},${y + s * 0.02} l${s * 0.28},${s * 0.3} l${s * 0.5},${s * 0.6 * -1}" fill="none" `
                + `stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
        }
        return svg + "</g>";
    }

    /**
     * Draws a kind of care as a card: its icon and name, two lines on what it is, and a footer on what it predicts.
     *
     * @param options - `x` and `y` (top left), `kind` (`instrumental`, `reflexive` or `endorsed`), `width` (500),
     *     `height` (460), `lines` (what it is, up to three short lines), `foot` (what it predicts), `footOpacity` (1),
     *     `state` (0 normal, -1 dimmed, 1 lit; values in between blend), `opacity` (1).
     * @returns The card's SVG.
     */
    function careCard(options) {
        const {
            x,
            y,
            kind,
            width = 500,
            height = 460,
            lines = [],
            foot = "",
            footOpacity = 1,
            state = 0,
            opacity = 1,
        } = options;
        if (!(kind in CARE)) {
            throw new Error(`careCard: unknown kind ${kind}`);
        }
        if (opacity <= 0.001) {
            return "";
        }
        const dim = Math.max(0, -state);
        const lit = Math.max(0, state);
        const hue = mix(CARE[kind].hue(), colors.grey, dim * 0.8);
        let inner = careIcon({ x: x + 76, y: y + 84, kind, size: 80, color: hue });
        inner += text({ x: x + 136, y: y + 98, text: CARE[kind].name, size: 44, weight: 700,
            color: mix(colors.text, colors.grey, dim * 0.7) });
        inner += KIT.lines({ x: x + 40, y: y + 196, lines, size: 32, lineHeight: 44,
            color: mix(colors.text, colors.grey, dim * 0.7) });
        if (foot) {
            const fy = y + height - 96;
            inner += `<line x1="${x + 40}" x2="${x + width - 40}" y1="${fy}" y2="${fy}" stroke="${colors.border}" stroke-width="2" `
                + `opacity="${footOpacity}"/>`;
            inner += text({ x: x + 40, y: fy + 56, text: foot, size: 30, weight: 600, opacity: footOpacity,
                color: mix(colors.dim, colors.grey, dim * 0.5) });
        }
        // A lit card glows in its own kind's hue, not in accent, which this project keeps for harm
        const own = CARE[kind].hue();
        const borderColor = lit > 0 ? mix(colors.border, own, lit) : colors.border;
        const fill = lit > 0 ? mix(colors.surface, mix(own, colors.surface, 0.85), lit) : colors.surface;
        return card({ x, y, width, height, fill, borderColor, borderWidth: 2 + lit * 3, content: inner,
            opacity: opacity * (1 - dim * 0.45) });
    }

    /**
     * Draws a kind of care as a small tag: its icon and a short text, in a pill.
     *
     * @param options - `x` and `y` (the pill's top left), `kind`, `text` (the kind's name), `size` (26), `opacity` (1).
     * @returns The tag's SVG.
     */
    function careTag(options) {
        const { x, y, kind, size = 26, opacity = 1 } = options;
        const label = options.text ?? CARE[kind].name;
        if (opacity <= 0.001) {
            return "";
        }
        const height = size * 1.9;
        let svg = pill({ x, y, text: `   ${label}`, size, height, fill: colors.surface,
            borderColor: mix(colors.border, CARE[kind].hue(), 0.5), opacity });
        svg += careIcon({ x: x + height * 0.62, y: y + height / 2, kind, size: height * 0.72, opacity });
        return svg;
    }

    KIT.addAssets({ dbIcon, tableList, ticket, pantryPin, modelChip, careIcon, careCard, careTag });
})();
