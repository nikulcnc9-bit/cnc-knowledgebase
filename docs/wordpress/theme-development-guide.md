---
title: WordPress Theme Development Guide
description: Reusable architecture and implementation guidance for building modular WordPress themes.
sidebar_position: 3
pagination_prev: wordpress/checklist
pagination_next: null
---

# WordPress Theme Development & Architecture Guide

This document is a reusable blueprint for developing a WordPress theme. It combines a highly modular, Underscores (`_s`) inspired architecture with a modern, component-based approach for ACF Flexible Content.

---

## PART 1: Core Theme Architecture

We adhere strictly to WordPress Coding Standards. The root `functions.php` is kept completely clean, acting only as a bootstrapper. All logic is separated into specific files inside the `/inc/` folder.

### 1. Master Folder Structure

```text
your-theme/
├── assets/
│   ├── css/                 (screen.css, responsive.css)
│   ├── js/                  (script.js, custom-script.js)
│   └── images/
│       └── layout-previews/ (for ACF flexible content backend previews)
├── acf-json/                (Auto-sync directory for ACF fields)
├── languages/               (Translation files: .pot, .mo, .po)
├── inc/                     (Core theme logic files)
│   ├── enqueue.php
│   ├── theme-setup.php
│   ├── custom-header.php
│   ├── customizer.php
│   ├── template-functions.php
│   ├── template-tags.php
│   ├── ajax-functions.php
│   └── helpers.php
├── template-parts/          
│   ├── sections/            (ACF Flexible Content Components)
│   ├── content.php
│   ├── content-none.php
│   ├── content-page.php
│   └── content-search.php
├── page-template/           (Static / special-purpose templates ONLY — see Part 1a)
│   └── thank-you.php
├── 404.php
├── archive.php
├── footer.php
├── functions.php            (Only requires files from /inc)
├── header.php
├── index.php
├── page.php
├── search.php
├── single.php
└── style.css                (Contains Theme Metadata only)
```

### 2. The `/inc/` Directory Breakdown

- **`theme-setup.php`**: Hooks into `after_setup_theme` (Thumbnails, Title Tags, Nav Menus, HTML5 support).
- **`enqueue.php`**: Registers and loads global CSS/JS. We use `time()` for cache busting during development.
- **`template-functions.php`**: Theme modifiers (e.g., Disabling Gutenberg, enabling SVG uploads, blocking search engines on staging).
- **`template-tags.php`**: Reusable custom tags for templates (e.g., `your_theme_posted_on()`).
- **`helpers.php`**: Generic utilities like array manipulators or complex data fetchers.
- **`ajax-functions.php`**: Holds all `wp_ajax_` callback logic.

### 3. Key Theme Configurations (Included)

- **Gutenberg Disabled**: The classic editor is forced via `add_filter('use_block_editor_for_post', '__return_false')`.
- **Classic Widgets**: Block widgets are disabled via `add_filter('use_widgets_block_editor', '__return_false')`.
- **SVG Support**: Enabled safely via `upload_mimes` filter, with a fix for media library preview display.
- **Comments Disabled**: Site-wide comments and trackbacks are entirely removed for a clean corporate/community site structure.

---

## PART 1a: Page Templates — Dynamic vs. Static

`page-template/` is not a dumping ground for one file per page. It exists for **static, special-purpose templates only** — pages whose markup is fixed and independent of the client-managed ACF Flexible Content system.

### 1. The Default: `page.php` + ACF Flexible Content

Every normal, content-driven page — Home, About, Contact, or any other page the client edits — uses the standard WordPress template hierarchy and renders through `page.php`, which runs the Dynamic Page Loop (Part 2, Section 4) over the `sections` ACF Flexible Content field. No `Template Name:` header, no file in `page-template/`, no per-page PHP.

A page like "About Us" is not special because it has its own URL or design — it is special only if it needs logic or markup that cannot be expressed as flexible-content layouts. In practice, almost none do: a page's unique look comes from the layouts and fields the client selects (e.g. a `page_hero` layout for the top banner), not from a dedicated template file.

### 2. When to Create a Custom Page Template

Create a file in `page-template/` **only** when a page's markup is genuinely static and structurally independent of the flexible `sections` loop — for example:

- **Thank You / confirmation pages** — fixed copy, no client-editable layout, often reached only via redirect after a form submission.
- A page that must render completely outside the normal `<main>`/section flow (a printable page, a bare landing page for an ad campaign, etc.).

These templates still call `get_header()` / `get_footer()` like any other template, but do not loop over `sections` — their markup is hardcoded because there is nothing for a client to manage.

### 3. When NOT to Create a Custom Page Template

Do **not** create a page template just because:

- A page has its own slug or menu item (Home, About, Contact are not exceptions).
- A page has a distinct visual design — that's what ACF Flexible Content layouts are for.
- It feels like each page "should" have its own file for organization. One generic `page.php` serving many pages, each with different `sections` data, is the correct architecture, not a workaround.

**Incorrect:**
```text
page-template/
├── about-us.php      ✗ duplicates page.php's loop, no unique logic
├── contact-us.php    ✗ same
└── home.php          ✗ same — Template Name: Home Page, identical body to page.php
```

**Correct:**
```text
page-template/
└── thank-you.php     ✓ static confirmation page, not driven by ACF sections
```

Home, About, and Contact are all built from `page.php` + `sections`, using layouts such as `page_hero`, `pillars`, `cta`, etc. The Home page is additionally marked as the site's static front page via **Settings → Reading**, which requires no template assignment at all.

### 4. Recommended Template Hierarchy

| Page type | Template used | How it's chosen |
| --- | --- | --- |
| Home (static front page) | `page.php` | `page_on_front` option in Settings → Reading — no custom template needed |
| About, Contact, and any other content page | `page.php` | WordPress default page template — no `Template Name` assigned |
| Thank You (or other static/special-purpose page) | `page-template/thank-you.php` | Assigned explicitly via the "Template" dropdown in the page editor |
| Single post | `single.php` | Post type default |
| Archive | `archive.php` | Post type default |
| Search results | `search.php` | Default |
| 404 | `404.php` | Default |

### 5. Migrating an Existing "One Template Per Page" Page

If a page currently has a dedicated `page-template/{slug}.php` file that only duplicates the `sections` loop from `page.php`:

1. Confirm the file has no unique logic beyond the Dynamic Page Loop (Part 2, Section 4).
2. Remove the `_wp_page_template` post meta (or set it back to the default) so the page falls through to `page.php`.
3. Delete the now-unused file from `page-template/`.
4. Re-check the page in the browser — since both templates ran the identical loop over the same `sections` field, the rendered output is unchanged.

Never leave page-specific `if ( is_page( 'about' ) ) { ... } elseif ( is_page( 'contact' ) ) { ... }` branching inside `page.php` to compensate for removed templates — the whole point of Flexible Content is that `page.php` stays generic and content differences live in the database (`sections`), not in PHP conditionals.

---

## PART 2: ACF Flexible Components System

Instead of writing massive page templates, every distinct UI section is built as an isolated component using ACF Flexible Content.

### 1. Component Folder Structure

Each section groups its own PHP, CSS, and JS together:

```text
your-theme/
├── template-parts/
│   ├── sections/
│   │   ├── hero/
│   │   │   ├── hero.php (PHP markup & ACF logic)
│   │   │   ├── hero.css (Section styles)
│   │   │   └── hero.js  (Section scripts)
```

### 2. ACF JSON Sync Workflow

Never rely on hardcoded PHP arrays in `functions.php` for ACF fields.
1. Build your field groups in the WordPress backend (`ACF > Field Groups`).
2. Set the **Location Rules** (e.g., `Post Type == Page`).
3. In the right sidebar under **Advanced Settings > Auto Sync**, check **JSON**.
4. The field group will automatically save as a `.json` file inside the `acf-json/` folder. This ensures seamless Git version control across teams.

> **CRITICAL RULE FOR MANUAL JSON EDITS:** If you ever manually edit the `.json` file in the code editor (instead of the WordPress backend), you **MUST** update the `modified` timestamp property (e.g., `"modified": 1790329619`) at the very bottom of the JSON file to a newer Unix timestamp. If you don't update this timestamp, WordPress will not realize the file has changed and the "Sync Available" prompt will not appear in the ACF backend.

### 3. Best Practices for ACF Fields (UX & Data Integrity)

To ensure the backend is intuitive and the frontend doesn't break, always enforce these rules when creating ACF fields:
- **Field Instructions:** Every field MUST have a clear `instructions` property. The user should never have to guess what a field does (e.g. "Main heading for this section").
- **Image Sizes:** For any Image field, explicitly state the required/recommended dimensions in the instructions (e.g. "Recommended size: 600x600 pixels (1:1 ratio)").
- **Repeater & Gallery Limits:** If a design layout is strictly built for 2 cards (or 3 columns, etc.), enforce a `min` and `max` limit on the Repeater or Gallery field. Do not let the user add 5 cards if the CSS is only built to handle 2.
- **Heading Tag Selectors (SEO):** Whenever you create a field for a Heading or Title, you MUST also create an accompanying Select field (e.g., `heading_tag`) that allows the client to choose the HTML semantic tag (`h1`, `h2`, `h3`, `h4`, `h5`, `h6`, or `p`). This ensures total flexibility for SEO and accessibility document outlines. 
  - *UI Formatting:* To keep the backend clean, set the Heading field's Wrapper Width to `75%` and the Tag Selector's Wrapper Width to `25%` so they sit side-by-side.
- **Admin Layout Previews:** The backend admin MUST visually represent the layouts to the client so they can easily identify sections.
  - *Large Layout Thumbnails:* Configure ACF Extended to display large preview thumbnails for each layout block when collapsed in the editor (the thumbnail acts as the layout container with a central edit pencil icon).
  - *Popup (Modal) Add Section:* The "Add Section" button MUST open in a Popup (Modal) showing layout thumbnails so the client can visually select the design they want to add.
  - *Dynamic Render Paths:* Every layout MUST have its Template, Style, and Script paths defined in the Dynamic Render settings so they load natively in the backend preview (e.g., `template-parts/sections/hero/hero.css`).
  - *Live section previews are ON (ACF Extended Dynamic Render), but they NEVER use the front-end CSS.* Each layout renders its real template in the editor (`$is_preview` is true and the section gets `.admin-preview`), wrapped by `inc/preview.php` in `<div class="theme-preview">`. The styling comes from **generated, namespaced copies** of the front-end CSS in `assets/css/preview/` (`_base.css` + one file per layout), built by `python3 bin/build-preview-css.py`. **Re-run that script whenever any front-end CSS changes** (the files are committed). Why: generic class names (`.values`, `.wrap`, `.small`, `.link`, `.card`, `.num`, `.head`...) collide with WordPress/ACF's own admin markup (ACF's flexible-content wrapper is literally `<div class="values">`), and WordPress's `#poststuff h2` / `.inside p` rules would restyle the preview. The build scopes every selector under `#wpwrap .theme-preview.theme-preview.theme-preview` (specificity beats WP's ID selectors), adds an `all: revert` baseline, converts `vw` to `cqw` and width media queries to container queries (so a preview lays out for the editor column's width, not the browser window's), and prefixes keyframes. Previews are static (no animation, not clickable). The `contact` layout shows a placeholder instead of the live Contact Form 7 form (a `<form>` inside the editor's own `<form>` would be submitted with the page). `assets/css/admin.css` no longer exists; do not load front-end CSS in wp-admin.
  - *Admin Font Loading:* If the font looks broken or invisible in the Flexible Content editor, remember that the WordPress admin does not automatically inherit the front-end theme font CSS. You must also enqueue the same font family in `admin_enqueue_scripts` (or via a dedicated admin stylesheet) and add a CSS override like `body.wp-admin .acf-field, body.wp-admin .acf-flexible-content, body.wp-admin .acf-fc-layout { font-family: "Your Font", sans-serif; }` so the backend preview matches the live design.
  - *Admin Preview Rule:* When a font is only loaded on the public site and not on `wp-admin`, the Flexible Content editor may render in the browser default font, which makes the layouts appear unstyled or inconsistent. This is not a field issue — it is a stylesheet loading issue. Treat missing admin fonts as a frontend/admin asset problem, not a backend content bug.
- **Background Control: REMOVED (project decision).** Layouts no longer have Background fields. A section's look comes from its own CSS; the few variations the design needs (e.g. Media + Text on sand / deep / forest) are applied with the design's own classes through the **Extra Class** field. Do not re-add `background_*` fields without updating `inc/template-tags.php` and every template.
- **Section ID & Extra Classes:** Every flexible layout MUST include two standard Text fields at the **very top** of the layout: `section_id` (for anchor links) and `extra_class` (for custom CSS / per-section look). 
  - *UI Formatting:* Set both of these fields' Wrapper Widths to `50%` so they sit side-by-side.
- **Strictly No Fallback/Default Images from Theme Assets:** All images across all sections must come directly and exclusively from ACF fields (via `wp_get_attachment_image( $field['ID'], ... )` or ACF image sub-fields). Under **NO circumstances** should static fallback/default images be hardcoded from theme asset directories (e.g. `assets/images/...`). If an ACF image is empty, wrap it with an `if ( ! empty( $image['ID'] ) )` condition and output nothing on the frontend.

### 4. The Dynamic Page Loop

`page.php` (the generic template used for Home, About, Contact, and every other normal page — see Part 1a) only needs a simple loop to dynamically render whatever sections the client adds in the backend.

```php
<?php
get_header();

if ( have_rows( 'sections' ) ) :
    while ( have_rows( 'sections' ) ) : the_row();
        $layout = get_row_layout();
        // Dynamically include the component folder/file based on layout name
        get_template_part( 'template-parts/sections/' . $layout . '/' . $layout );
    endwhile;
endif;

get_footer();
?>
```

### 5. Writing a Proper Component (Rules to follow)

Inside your component file (e.g., `hero.php`), adhere to these rules:

- **Variables First**: Fetch all sub-fields (`get_sub_field()`) at the very top.
- **Admin Previews Handling**: Check for `$is_preview` (passed by ACF Extended) and apply an `.admin-preview` CSS class to the section wrapper. This allows you to safely disable pointer events or apply admin-specific CSS without affecting the frontend.
- **Enqueue Assets Efficiently**: Call `wp_enqueue_style()` and `wp_enqueue_script()` directly in the file. **WordPress automatically prevents duplicate loading**, even if the client adds the exact same component 5 times on one page.
- **Condition Checks**: Always wrap your HTML inside `if ( $variable )` checks so empty tags don't render on the frontend if a backend field is left blank.

**Component Example (`hero.php`):**
```php
<?php
// 1. Fetch Data
$headline = get_sub_field('headline');
$avatars  = get_sub_field('avatars');

$is_preview  = isset($is_preview) ? $is_preview : false;
$admin_class = $is_preview ? ' admin-preview' : '';

// 2. Enqueue Assets (Loads exactly 1 time per page load)
wp_enqueue_style( 'your-theme-hero', get_template_directory_uri() . '/template-parts/sections/hero/hero.css', array(), time() );
wp_enqueue_script( 'your-theme-hero', get_template_directory_uri() . '/template-parts/sections/hero/hero.js', array('jquery'), time(), true );
?>

<!-- 3. Protected HTML Markup -->
<section class="hero__section<?php echo esc_attr($admin_class); ?>">
    <?php if ( $headline ) : ?>
        <h1><?php echo esc_html( $headline ); ?></h1>
    <?php endif; ?>
</section>
```

### 6. Safely Seeding Dummy Data

When moving static HTML to the dynamic theme, use an external script to auto-fill the backend rather than manually typing it out.
- **Data Seeding Requirement**: Whenever a new flexible layout component is created, you MUST add its dummy data array to the active data seed file (e.g., `seed-data.php`) so it can be seeded automatically.

1. Create/update a seeder file (like `seed-data.php`) in your theme root.
2. Boot WordPress by requiring `wp-load.php`.
3. Use ACF's `update_field()` to push layout arrays into the database.
4. Run the file once via your browser.
5. Delete the file after running it for security.

---

## PART 3: Global Templates (Header & Footer)

The Header and Footer are **not** part of the flexible `sections` loop — they appear on every page, so they must never be a layout the client can accidentally delete or reorder. They follow their own pattern.

### 1. Where Global Content Lives

| Content type | Managed in | Why |
| --- | --- | --- |
| Logo, CTA button, behaviour toggles | **ACF Options Page** (`Theme Settings > Header`) | Single source of truth, same ACF workflow as components. |
| Navigation & dropdowns | **Appearance > Menus** (`Primary` location) | Native WordPress. Unlimited items, drag-and-drop nesting, automatic `current-menu-item` states — none of which a Repeater gives you. |

> **RULE:** Never rebuild a navigation menu as an ACF Repeater. Use `wp_nav_menu()` with a custom Walker so the client gets the standard WordPress menu UI while the HTML stays byte-identical to the approved static design.

### 2. Global Component Folder Structure

Global areas group their PHP/CSS/JS exactly like sections do, but live in their own folder (not under `sections/`, so they never get picked up by the flexible loop):

```text
your-theme/
├── header.php               (Document <head>, <body> open, then includes the component)
├── footer.php               (Closes markup, prints wp_footer())
├── inc/
│   ├── acf-options.php      (Registers Theme Settings + Header/Footer sub-pages)
│   ├── ajax-functions.php   (Form handlers, e.g. the newsletter signup)
│   └── nav-walker.php       (Header + Footer nav walkers — BEM menu markup)
└── template-parts/
    ├── header/
    │   ├── header.php       (Markup & ACF logic)
    │   ├── header.css       (Header styles)
    │   └── header.js        (Dropdowns, mobile nav, scroll state)
    └── footer/
        ├── footer.php       (Markup & ACF logic)
        ├── footer.css       (Footer styles)
        └── footer.js        (Newsletter AJAX submit)
```

Root `header.php` stays thin — it only opens the document and calls the component:

```php
<?php get_template_part( 'template-parts/header/header' ); ?>
```

### 3. ACF Options Pages

Register options pages on the `acf/init` hook inside `inc/acf-options.php`, guarded by `function_exists( 'acf_add_options_page' )` so the theme never fatals if ACF Pro is deactivated.

- Read the values with the `'option'` post ID: `get_field( 'header_logo', 'option' )`.
- Prefix every global field name with its area (`header_logo`, `header_cta_link`, `footer_copyright`) so Header and Footer fields can never collide in the options table.
- The field group JSON uses an `options_page` location rule with the configured menu slug.

### 4. Navigation Walker Rules

`Your_Theme_Nav_Walker` exists to produce the design's markup, not WordPress's default markup. When extending it:

- **Parents are buttons.** A top level item with children renders as `<button>` with `aria-expanded="false"` and `aria-haspopup="true"`. It opens a dropdown; it never navigates, so it must not be an `<a>`.
- **Trigger IDs are derived, not hardcoded.** The ID comes from `sanitize_title( $title )` prefixed with `menu-`, and the dropdown `<ul>` points back at it with `aria-labelledby`. Duplicate labels get the item ID appended automatically.
- **Depth is capped at 2** in `wp_nav_menu()` — the design only supports one level of dropdown.
- **Client CSS classes pass through.** Anything typed into the menu item's "CSS Classes" field is kept; WordPress's internal `menu-item-*` / `current-*` / `page-item-*` classes are stripped.
- **`fallback_cb`** points at `your_theme_nav_fallback()`, which shows a "assign a menu" prompt to logged-in editors only — never to visitors.

### 5. Shared Inline SVGs

Icons that appear in global markup (chevron, CTA arrow, hamburger) live as functions in `inc/template-tags.php`, not pasted inline in templates. This keeps one copy per icon and lets the Walker reuse the same chevron the header uses.

### 6. Graceful Degradation

Every global field must be optional and every output guarded:
- No logo set → the site name prints as text.
- No CTA URL → the whole `.header__section__actions` block is skipped.
- No menu assigned → the editor-only fallback shows; visitors see nothing broken.

### 7. The Footer (applied example of the rules above)

The footer follows the exact same pattern as the header, and shows how the rules scale:

- **Two menu locations**, `footer-1` and `footer-2`, because the design has two independent link columns. One menu per column is far clearer for the client than one menu that the theme silently splits in half.
- **`Your_Theme_Footer_Nav_Walker`** renders a flat list (`depth => 1`). A link gets the chevron when it has child items in the menu, or when the client adds the CSS class `has-arrow` — so the same menu can be reused in both header and footer.
- **SEO tag selector** on the newsletter heading (`footer_newsletter_heading_tag`), per the Part 2 rule. The tag list starts at `h2` because `h1` belongs to the page content, never the footer.
- **Repeater limits** are enforced: social links `max: 6`, legal links `max: 3`, matching what the layout can hold.
- **Escape hatch for forms:** `footer_newsletter_shortcode` lets the client paste a Mailchimp/CF7 shortcode, which replaces the built-in form entirely. The two built-in form fields are hidden by conditional logic when a shortcode is present, so the backend never shows settings that do nothing.
- **Dynamic year:** the copyright field accepts a `%year%` token, swapped at render time by `your_theme_get_copyright()`. Never hardcode a year into content the client owns.

### 8. AJAX Conventions

Form handlers live in `inc/ajax-functions.php` and follow this order, no exceptions:

1. **Verify the nonce** (printed in the form with `wp_nonce_field()`), and bail with a 403.
2. **Sanitize and validate** every field (`sanitize_email()`, then `is_email()`), and bail with a 400.
3. **Do the work**, then `do_action()` so integrations can hook in later without editing the handler.
4. **Respond with `wp_send_json_success()` / `wp_send_json_error()`**, always passing a human `message` the frontend can print directly.

Register both `wp_ajax_{action}` and `wp_ajax_nopriv_{action}` — a logged-out visitor is the normal case for a public form, and forgetting `nopriv` is the single most common cause of a form that "works for me" in admin and silently fails for everyone else.

---

## PART 4: Section Backgrounds — REMOVED FROM THIS PROJECT

> **Status: not implemented.** The Background control (`background_type` / `background_color` / `background_gradient`, `inc/backgrounds.php`, the gradient preview script) was removed from every layout at the client's request. The text below is kept only as reference for projects that want it. In this theme, use **Extra Class** for the rare section that needs a different ground (see `media-text.css`).

Every flexible layout carries the same Background control. The client picks a mode, and then picks from what the design provides. They never build anything.

### 1. The Three Modes (and only three)

| Mode | What the client sees | What renders |
| --- | --- | --- |
| **Default** *(selected by default)* | Nothing else. | No inline style at all — the section keeps the background built into its own CSS. |
| **Single Color** | One dropdown of brand colors. | `style="background-color: …"` plus `.has-background--single`. |
| **Gradient** | One dropdown of predesigned gradients, plus a live preview. | `style="background-image: linear-gradient(…)"` plus `.has-background--gradient` and a per-gradient modifier class. |

> **RULE: the client picks, never builds.** No color pickers, and no build-your-own gradients. Colors come from a dropdown fed by the brand palette; gradients come from a dropdown of complete, predesigned gradients. There are no stop positions, no "add color", no angle and no linear/radial choice anywhere in the backend. If a new gradient is needed, a developer adds it to the list — that is a design decision, not a content decision.

### 2. Both Lists Live in PHP, and Only in PHP

`inc/backgrounds.php` holds the two sources of truth:

```php
// Colors
'green' => array( 'name' => 'Primary Green', 'hex' => '#0B3D2E' ),

// Gradients — stops reference palette keys, so a palette change updates every
// gradient that uses that color.
'green_tan' => array(
    'name'  => 'Green to Tan',
    'stops' => array(
        array( 'color' => 'green', 'stop' => 0 ),
        array( 'color' => 'tan',   'stop' => 100 ),
    ),
),
```

- The **array key** (`green`, `green_tan`) is what gets stored in the database. Keys must stay stable — renaming one orphans every section already using it. Names, hex values and stops can change freely.
- Choices are injected at runtime through `acf/load_field/name=background_color` and `acf/load_field/name=background_gradient`. The field group stores `"choices": {}`.

**This is why adding a color or a gradient needs no ACF work at all.** Add it to the array and it appears in every dropdown in every layout immediately — no JSON edit, no field group change, no sync.

A gradient may set its own `'angle'`; otherwise it inherits `your_theme_get_gradient_angle()`, which is the one place the direction is defined for the whole theme.

### 3. Rendering in a Component

Two lines, added right after `$id_attr`:

```php
$background  = your_theme_get_section_background();
$css_class  .= $background['class'];
```

and the style attribute on the wrapper:

```php
<section<?php echo $id_attr; ?> class="<?php echo esc_attr($css_class); ?>"<?php echo $background['style']; ?>>
```

Gradient sections also get a modifier class derived from the key — `has-background--gradient-green-tan` — so CSS can target one specific gradient if it ever needs to (adjusting text color for a dark gradient, for example).

`your_theme_get_section_background()` returns `['type', 'class', 'style']` and is **fail-safe by design** — it returns the empty "default" result whenever the background cannot be rendered honestly:

- the field is missing entirely (rows saved before this control existed),
- the mode is Default,
- the stored key is no longer in the palette or the gradient list,
- nothing has been chosen yet.

In every one of those cases the section falls back to its own CSS rather than rendering a broken or half-applied background. Deleting a gradient from the list is therefore safe: sections using it quietly revert to their default rather than breaking.

### 4. Backwards Compatibility

The control has been through two earlier shapes (a color picker, then a build-your-own gradient repeater). Both still render:

- `your_theme_get_color_hex()` accepts a palette key **or** a raw hex string.
- When no preset key is stored, the gradient renderer falls back to the old `background_gradient_stops` repeater data, reading both the `background_gradient_color` and the older `color` sub-field names.

Nothing needs re-saving.

### 5. Security

Colors from the palette are trusted; anything else is not. `your_theme_sanitize_color()` accepts only `#rgb` / `#rrggbb` / `#rrggbbaa` and `rgb()` / `rgba()`, and returns an empty string for anything else, so a legacy value like `red; } body { display: none` cannot escape the style attribute. Stop positions are cast to float and clamped to 0–100.

### 6. Backend Layout

The Background control occupies a single row: `background_type` at 50% width, with `background_color` or `background_gradient` (whichever the mode reveals) taking the other 50%. Because the two are mutually exclusive through conditional logic, only one is ever visible, so the row reads as **Background + its one setting**:

```text
[ Section ID          50% ] [ Extra Class        50% ]
[ Background          50% ] [ Gradient           50% ]
[ Preview                                       100% ]
```

Keep these widths when adding the fields to a new layout — a background control that stacks vertically in one section and sits inline in another is exactly the kind of drift these rules exist to prevent.

### 7. Writing New Layouts

Add the four background fields with the same names (`background_type`, `background_color`, `background_gradient`, `background_gradient_preview`) and keys prefixed `field_{layout}_background_*`. Leave both dropdowns' `choices` as `{}` — PHP fills them. The names matter: the runtime injection matches on field name, so it covers every layout at once.

---

## PART 5: Never Sync ACF By Hand

Editing a file in `/acf-json` normally only makes ACF show a "Sync available" notice that somebody has to go and click. During development that means every field change costs a trip to **ACF > Field Groups > Sync**.

`inc/acf-autosync.php` removes that step. On `admin_init` it walks every field group file in `/acf-json` and imports it in place when:

- it exists **only as JSON** (no database copy): it is created, so the group is immediately editable in **ACF > Field Groups**, or
- its `modified` timestamp is **newer** than the database copy.

It then shows an admin notice saying what it imported, so it never happens invisibly. It only runs for users who can `manage_options`, and never during AJAX or REST requests.

What this means in practice:

- **Edit a `.json` file, bump its `modified`, reload any admin page. Done.** The `modified` rule from Part 2 still applies — it is what the comparison reads.
- **Editing a field group in the WordPress admin** rewrites its JSON file with a fresh timestamp (ACF's own behaviour), so neither side loses work.
- **A brand-new group file** dropped into `/acf-json` appears in the admin on the next page load; there is no "Sync available" step.

> **CRITICAL: every field group file must contain the ACF Extended auto-sync flag.**
>
> ```json
> "acfe": { "autosync": [ "json" ] }
> ```
>
> This is the per-group setting at **Advanced Settings > Auto Sync > JSON**. If it is missing, **ACF Extended deletes the group's JSON file** every time the group is saved or synced (it treats "no JSON auto-sync" as "remove the file"). The importer adds the flag to anything it imports, and `modified` / `acfe.autosync` must be kept when hand-writing a new file.

Never delete a field group in the admin to "clean up a duplicate" unless you are sure no other group shares its key: ACF deletes the JSON file **by key**, taking the surviving group's file with it.

To hand control back to the database, turn it off:

```php
add_filter( 'your_theme_acf_auto_import', '__return_false' );
```


### 9. Typography and Local Fonts

To comply with GDPR and optimize performance, all fonts must be hosted locally. We do not use Google Fonts CDN links in `<head>`.
- Fonts are stored in assets/fonts/.
- @font-face rules are defined in assets/css/fonts.css.
- fonts.css is imported at the top of assets/css/screen.css.
If new fonts are needed, download the .woff2 files into assets/fonts/ and update fonts.css manually.

### 10. Images are WebP

Every raster image on the site is WebP (`inc/media.php`):

- **New uploads** (Media Library, ACF image fields, the seed) are converted from JPEG / PNG to WebP the moment they are uploaded, at quality 82 (filter `your_theme_webp_quality`). Every generated size is WebP too. The conversion keeps the smallest result and converts even when WebP is not smaller (very grainy photos), because the format is the requirement.
- **Left alone on purpose:** SVG (vector), animated GIF (converting would drop the animation), and files that are already WebP / AVIF.
- **Existing library images:** `wp eval 'print_r( your_theme_convert_all_media_to_webp() );'` converts them in place. Attachment IDs are kept, so ACF image fields and pages keep working. Safe to run repeatedly.
- **Source images:** `HTML/img/*.jpg` are the untouched design references (the seed converts them as it imports). Do not ship that folder.
- Requires a server image library with WebP support (GD or Imagick); `your_theme_can_write_webp()` checks this, and uploads fall back to their original format if it is missing.
