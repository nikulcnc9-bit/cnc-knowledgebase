---
sidebar_position: 4
pagination_prev: development/how-to-contribute
pagination_next: development/git-workflow
---

# Coding Guidelines

This guide explains the most common Markdown and MDX elements that users should know when creating documentation for **CNC Knowledgebase**.

Use this page as a quick reference while writing simple or technical articles.

---

## How to add Heading Elements?

### Tag - H1

```
# H1 tag content
```
# H1 tag content
---

### Tag - H2

```
## H2 tag content
```
## H2 tag content
---

### Tag - H3

```
### H3 tag content
```
### H3 tag content
---

### Tag - H4

```
#### H4 tag content
```
#### H4 tag content
---

### Tag - H5

```
##### H5 tag content
```
##### H5 tag content
---

### Tag - H6

```
###### H6 tag content
```
###### H6 tag content

---

## Font Style Tags

### Bold Text

```
**This is bold text** or __This is also bold__
```

**This is bold text** or __This is also bold__

---

### Italic Text

```
*This is italic text* or _This is also italic_
```

*This is italic text* or _This is also italic_

---

### Bold and Italic Text

```
***This is bold and italic*** or ___This is also bold and italic___
```

***This is bold and italic*** or ___This is also bold and italic___

---

### Strikethrough Text

```
~~This is strikethrough text~~
```

~~This is strikethrough text~~

---

## List Elements

### Unordered List

```
- Item 1
- Item 2
  - Nested Item 2.1
  - Nested Item 2.2
- Item 3
```

- Item 1
- Item 2
  - Nested Item 2.1
  - Nested Item 2.2
- Item 3

---

### Ordered List

```
1. First item
2. Second item
   1. Nested item 2.1
   2. Nested item 2.2
3. Third item
```

1. First item
2. Second item
   1. Nested item 2.1
   2. Nested item 2.2
3. Third item

---

## Links and Images

### Text Links

```
[Link Text](https://codeandcore.com/)
```

[Link Text](https://codeandcore.com/)

---

### Images

```
![Alt Text](image.png)
```

![Alt Text](/img/docusaurus.png)

---

### Links with Titles

```
[Link Text](https://codeandcore.com/ "Title")
```

[Link Text](https://codeandcore.com/ "Title")

---

## Code Elements

### Inline Code

```
Use `const variable = value;` for variable declaration.
```

Use `const variable = value;` for variable declaration.

---

### Code Block

````
```javascript
function helloWorld() {
  console.log("Hello, World!");
}
```
````

```javascript
function helloWorld() {
  console.log("Hello, World!");
}
```

---

### Code Block with Other Languages

````
```python
def hello_world():
    print("Hello, World!")
```
````

```python
def hello_world():
    print("Hello, World!")
```

---

## Quotes and Blockquotes

### Blockquote

```
> This is a blockquote
> It can span multiple lines
> > And can be nested
```

> This is a blockquote
> It can span multiple lines
> > And can be nested

---

## Tables

### Basic Table

```
| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |
```

| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |

---

### Table with Alignment

```
| Left Align | Center Align | Right Align |
|:-----------|:------------:|------------:|
| Left       | Center       | Right       |
| Left       | Center       | Right       |
```

| Left Align | Center Align | Right Align |
|:-----------|:------------:|------------:|
| Left       | Center       | Right       |
| Left       | Center       | Right       |

---

## Horizontal Rules

### Horizontal Divider

```
---
```

---

## Line Breaks

### Single Line Break

```
Line 1  
Line 2 (two spaces before line break)
```

Line 1  
Line 2 (created with two spaces before line break)

---

## Special Elements

### Info Box (Callout)

```
:::info
This is an info message
:::
```

:::info
This is an info message
:::

---

### Warning Box

```
:::warning
This is a warning message
:::
```

:::warning
This is a warning message
:::

---

### Danger Box

```
:::danger
This is a danger message
:::
```

:::danger
This is a danger message
:::

---

### Success Box

```
:::success
This is a success message
:::
```

:::success
This is a success message
:::

---

## Best Practices

1. **Use clear headings** - Structure your content with proper heading hierarchy (H1 for main title, H2 for sections, etc.)
2. **Keep code examples simple** - Use concise examples to demonstrate concepts
3. **Use lists for multiple items** - Make content scannable with bullet points or numbered lists
4. **Add links for external references** - Help readers access additional resources
5. **Use code blocks for technical content** - Make technical information stand out
6. **Use callout boxes** - Highlight important information, warnings, or tips
7. **Test your markdown** - Preview your documentation before publishing
