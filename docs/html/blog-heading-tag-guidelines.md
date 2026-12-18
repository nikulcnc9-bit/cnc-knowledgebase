---
title: Blog Heading Tag Guidelines
description: Where to use H1–H4 on blog posts, what to use instead for navigation, promotion and sidebar elements, and a pre-publish checklist.
sidebar_position: 2
pagination_prev: html/design-system-template
pagination_next: wordpress/admin-panel-guide
---

# Blog heading tag guidelines

Use heading tags only for the post title and the sections of the article. Everything else, including related posts or articles anywhere on the page, is navigation, promotion or information, and uses `p`, `ul`, `nav`, `aside` or `button`.

## The rule in short

Ask one question before adding a heading: **does this text name a section of this article?**

- **Yes:** use `H2`, or `H3` if it sits inside an `H2` section.
- **No:** use `p` with a CSS class, even if the design shows it large and bold.

The outline of every blog post should look like this:

```text
H1  Post title (once per page)
    H2  Main section
        H3  Point inside that section
        H3  Point inside that section
    H2  Main section
    H2  FAQs (if the post has them)
        H3  Question
```

Related posts or articles are not part of this outline, even at the end of the page.

## Where to use a heading

| Page element | Tag | Reason |
| --- | --- | --- |
| Post title in the hero | `H1`, once | Names the topic of the whole page |
| Main sections of the article | `H2` | Each one covers a main subtopic |
| Points inside a section | `H3` | Belongs to the `H2` above it |
| Detail inside an `H3` | `H4`, rarely | Only for long, technical posts |
| FAQ section title | `H2` | A real section of the article |
| Each FAQ question | `H3` | Belongs to the FAQ section |

## Where not to use a heading

| Page element | Use instead | Reason |
| --- | --- | --- |
| Logo and main menu | `a`, `nav`, `ul` | Same on every page; the `H1` belongs to the post title |
| Category, date, author, read time | `p`, `span`, `time` | Information about the post, not a section |
| Subtitle or intro line in the hero | `p` | Supports the title and starts no section |
| “Table of contents” label | `p` inside `nav` | Labels a navigation list |
| Table of contents items | `ul` with links | Headings here would duplicate every `H2` |
| AI summary or quick read label | `p` | A short extra, not part of the article’s argument |
| Related posts or articles, in the middle or at the end of the page | `aside`, with `p` for the title and `ul` with links, or `p` for each card title | Not part of this article; in the middle, a heading also makes the next paragraphs look like part of the box |
| CTA banner or demo form title | `p` for text, `a` or `button` for the action | Promotion, not article content |
| Newsletter sign-up | `p` and `form` | Promotion, repeated across the site |
| Share buttons | `p` and `button` | A page tool |
| Author box | `p` | Information about the writer |
| Pull quote | `blockquote` | A quotation, not a section title |
| Image caption | `figcaption` | Describes the image |
| Sidebar widgets such as recent posts, polls or prices | `aside`, with `p` for the title | Not about this article |
| Tag lists and trending topics | `nav`, with `p` for the title and `ul` for links | A list of links |
| Previous and next article links | `nav`, `p` and links | Navigation |
| Footer column titles | `p` inside `nav` | Same on every page |

The accessibility guidance from W3C does allow headings in sidebars and footers, as long as their level stays the same on every page ([W3C headings tutorial](https://www.w3.org/WAI/tutorials/page-structure/headings/)). We use `p` with a labelled `nav` or `aside` so the outline contains only the article.

## What Google says about headings

Google does not penalise a page for having headings in the wrong place. The cost of misuse is an unclear page, for Google and for readers.

- **Order:** heading order does not matter to Google Search, but it helps people using screen readers ([SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)).
- **Number:** there is no ideal count. If a page seems to have too many headings, it probably does (same guide).
- **Search result title:** Google can build it from the `title` tag, the main visible title and other headings. If no heading is clearly the main one, it may use the first ([title link guide](https://developers.google.com/search/docs/appearance/title-link)).
- **Keywords:** repeating the same words excessively breaks Google’s spam policies, and that includes headings.

## What happens when headings are used everywhere

| Mistake | Effect on Google Search | Effect on readers |
| --- | --- | --- |
| Several `H1`s or competing large titles | Google may show the wrong title in results | The main topic is unclear |
| No `H2`s in a long article | Fewer clear signals about what each part covers | The post is hard to scan |
| Headings on sidebar, CTA and footer text | No penalty, but headings unrelated to the topic surround the article | Screen reader users must pass them to find the article’s sections |
| Headings on related posts or articles, in the middle or at the end | No penalty, but titles of other posts enter this article’s outline | In the middle, text after the box appears to belong to it; screen reader users meet other posts’ titles among the article’s sections |
| Skipped levels, such as `H2` to `H6` | No ranking effect | Screen reader users may think a section is missing |
| Heading chosen for its font size | No direct effect, but the outline stops matching the content | Navigation by heading becomes unreliable |
| Bold text used as a fake heading | The text is not marked as a section title | Missing from heading navigation |
| Keywords stuffed into headings | Can break the spam policies | Reads badly |

Correcting headings makes a page clearer, but does not guarantee better rankings. Helpful, original content matters more.

## Adjustments by blog type

The rules above apply to every template. Only the article body changes.

| Blog type | Body headings |
| --- | --- |
| Short news (about 2 minutes) | `H2`s are optional; add 2–3 if the story has distinct parts |
| Long article or guide | `H2` per main topic, `H3` for points inside it, plus a table of contents |
| List post (“10 ways to…”) | `H2` per list item |
| How-to | `H2` for each stage; `H3` for each step inside a stage |
| Interview or Q&A | `H2` per theme; `H3` per question |
| Case study | `H2` for challenge, solution and results, worded specifically |
| Page that loads more stories on scroll | Each extra story title is an `H2`, its sections `H3`, and each story has its own URL |
| Blog listing page | `H1` for the page name, such as “Blog”; `H2` per post card |

## Reference HTML for developers

Keep the visual design unchanged by moving heading styles onto classes such as `.box-title`.

```html
<main>
  <article>
    <header>
      <p class="category">Category</p>
      <h1>Post title</h1>
      <p>By Author · <time datetime="2026-12-18">18 Dec 2026</time></p>
    </header>

    <nav aria-labelledby="toc-title">
      <p id="toc-title" class="box-title">Table of contents</p>
      <ul>
        <li><a href="#section-one">Section one</a></li>
      </ul>
    </nav>

    <h2 id="section-one">Section one</h2>
    <p>Text</p>
    <h3>Point inside section one</h3>
    <p>Text</p>

    <!-- Box in the middle of the article: no headings -->
    <aside aria-labelledby="mid-title">
      <p id="mid-title" class="box-title">You may also be interested in</p>
      <ul>
        <li><a href="/post-url">Post title</a></li>
      </ul>
    </aside>

    <h2 id="section-two">Section two</h2>
    <p>Text</p>
  </article>

  <!-- CTA: no heading -->
  <div class="cta">
    <p class="cta-title">Ready to get started?</p>
    <a href="/contact">Talk to us</a>
  </div>

  <!-- Related posts, end of page: no headings -->
  <aside aria-labelledby="related-title">
    <p id="related-title" class="box-title">Related posts</p>
    <ul>
      <li><a href="/post-url" class="card-title">Post title</a></li>
    </ul>
  </aside>
</main>

<footer>
  <nav aria-labelledby="footer-company">
    <p id="footer-company" class="footer-title">Company</p>
    <ul>
      <li><a href="/about">About</a></li>
    </ul>
  </nav>
</footer>
```

## Checklist before publishing

**Developers, once per template**

- [ ] The page has one `H1`, and it is the post title
- [ ] The logo, menu, table of contents, sidebar, CTAs, tag lists and footer have no heading tags
- [ ] Related posts or articles, in the middle or at the end of the page, use `p` and links, with no heading tags
- [ ] Hidden mobile copies and popups follow the same rules; a popup dialog may keep its own title as a heading
- [ ] Headings appear in the rendered HTML in Search Console’s URL Inspection tool

**Writers, for every post**

- [ ] Each `H2` names a specific topic, not a vague label such as “The statistics”
- [ ] No level is skipped going down, such as `H2` to `H4`
- [ ] No bold line is used in place of a heading
- [ ] Keywords appear only where they read naturally
- [ ] Read on their own, the headings summarise the article
