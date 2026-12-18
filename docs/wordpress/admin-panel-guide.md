---
sidebar_position: 1
title: WordPress Admin Panel Guide
description: Navigate the WordPress admin area to manage pages, posts, media, and site content.
pagination_prev: html/blog-heading-tag-guidelines
pagination_next: wordpress/checklist
---

# WordPress Admin Panel Guide

## Introduction

This guide will help you navigate and use the WordPress Admin Panel to manage your website content effectively. Whether you're adding new pages, editing existing content, or managing media files, this comprehensive guide covers all the essential functions you'll need.

### What You'll Learn:

- How to access and navigate the WordPress Admin Panel
- Managing pages and posts
- Editing content using the WordPress Editor
- Working with media files (images, videos, documents)
- Best practices for content management

---

## 1. Accessing the WordPress Admin Panel

### 1.1 Login Process

To access your WordPress Admin Panel:

1. Open your web browser and navigate to: `yourwebsite.com/wp-admin`
2. Enter your username and password
3. Click the Log In button

:::info
**Note:** If you've forgotten your password, click the "Lost your password?" link below the login form to reset it.
:::

### 1.2 Understanding the Dashboard

Once logged in, you'll see the WordPress Dashboard. This is your central hub for managing your website. The Dashboard includes:

- **Left Sidebar Menu:** Navigation for all major sections (Posts, Pages, Media, etc.)
- **Top Toolbar:** Quick access to your site, profile, and notifications
- **Main Content Area:** Displays widgets showing site activity, quick drafts, and recent posts

---

## 2. Managing Pages

### 2.1 Viewing All Pages

To view all existing pages on your website:

1. Click **Pages** in the left sidebar
2. Click **All Pages**

You'll see a list of all pages with columns showing:

- Page title
- Author
- Status (Published, Draft, Scheduled)
- Last modified date

### 2.2 Creating a New Page

1. Click **Pages > Add New** in the sidebar
2. Enter your page title in the field at the top
3. Add your content using the Block Editor (see Section 3)
4. Click **Publish** when ready, or **Save Draft** to continue later

### 2.3 Editing an Existing Page

1. Go to **Pages > All Pages**
2. Hover over the page you want to edit
3. Click **Edit** that appears below the title
4. Make your changes
5. Click **Update** to save your changes

### 2.4 Page Settings

In the right sidebar while editing a page, you'll find important settings:

| Setting | Description |
|---------|-------------|
| Status | Draft, Pending Review, or Published |
| Visibility | Public, Private, or Password Protected |
| Publish Date | Schedule publication for a future date/time |
| Page Attributes | Set parent page, template, and display order |
| Featured Image | Set a main image for the page |

---

## 3. Using the WordPress Block Editor

The WordPress Block Editor (also called Gutenberg) is a modern, intuitive way to create content. Everything you add to a page or post is a "block" – whether it's text, an image, a video, or any other content type.

### 3.1 Adding Blocks

There are several ways to add blocks:

- Click the **+** (Plus) button in the top left corner or between existing blocks
- Type `/` in a new paragraph and start typing the block name
- Press **Enter** on your keyboard to create a new paragraph block

### 3.2 Common Block Types

| Block Type | Purpose |
|-----------|---------|
| Paragraph | Standard text content - the most commonly used block |
| Heading | Section titles (H1, H2, H3, etc.) for organizing content |
| Image | Insert and display images with alignment and caption options |
| List | Create bulleted or numbered lists |
| Gallery | Display multiple images in a grid layout |
| Video | Embed videos from YouTube, Vimeo, or upload directly |
| Button | Add clickable buttons with customizable text and links |
| Columns | Create multi-column layouts for organizing content side by side |
| Spacer | Add vertical spacing between blocks |

### 3.3 Editing Block Content

To edit any block:

1. Click directly on the block you want to edit
2. Use the toolbar that appears above the block for formatting options
3. Access additional settings in the right sidebar (click the gear icon if not visible)

**Text Formatting Options:**

- **Bold** - Ctrl+B (Windows) or Cmd+B (Mac)
- **Italic** - Ctrl+I (Windows) or Cmd+I (Mac)
- **Link** - Ctrl+K (Windows) or Cmd+K (Mac)
- **Alignment** - left, center, right, justify
- **Text color** and background color

### 3.4 Moving and Deleting Blocks

**Moving Blocks:**

- Click on a block to select it
- Use the up/down arrows in the toolbar to move the block
- Or drag and drop using the six-dot handle on the left side

**Deleting Blocks:**

- Click on the block to select it
- Click the three dots (**•••**) in the toolbar
- Select **Remove Block**
- Or simply press **Delete/Backspace** on your keyboard

---

## 4. Managing Media Files

The Media Library is where all your uploaded files (images, videos, PDFs, etc.) are stored. Proper media management keeps your website organized and running efficiently.

### 4.1 Accessing the Media Library

1. Click **Media** in the left sidebar
2. Click **Library**

You can view your media in either Grid or List view using the icons in the upper right.

### 4.2 Uploading Media Files

**Method 1: From Media Library**

1. Go to **Media > Add New**
2. Click **Select Files** or drag and drop files onto the page
3. Wait for the upload to complete

**Method 2: While Editing a Page/Post**

1. Add an **Image** or **Media** block
2. Click **Upload**
3. Select your file(s)

### 4.3 Editing Media Details

After uploading or when clicking on any media file, you can edit:

- **Title:** The name of the file
- **Alternative Text (Alt Text):** Important for accessibility and SEO - describe the image
- **Caption:** Optional text that appears below the image
- **Description:** Additional information about the file

### 4.4 Image Editing Tools

WordPress includes basic image editing capabilities:

1. Click on an image in the Media Library
2. Click **Edit Image** below the preview
3. Use the available tools:
   - **Crop** - Select and remove unwanted areas
   - **Rotate** - Turn image left or right
   - **Flip** - Mirror horizontally or vertically
   - **Scale** - Resize the image

### 4.5 Best Practices for Media

- **Optimize images before uploading** - Use compressed, web-optimized files for faster loading
- **Use descriptive file names** - Instead of `IMG_1234.jpg` use `beach-sunset-vacation.jpg`
- **Always add Alt Text** - Helps with accessibility and SEO
- **Delete unused files** - Regularly clean up media you're no longer using
- **Recommended image sizes:**
  - Large images: 1920px wide max
  - Small images: 800px wide

---

## 5. Managing Posts

Posts are different from Pages - they're typically used for blog entries, news articles, or time-sensitive content. Posts are displayed in reverse chronological order and can be organized with categories and tags.

### 5.1 Creating a New Post

1. Click **Posts > Add New**
2. Enter your post title
3. Add content using blocks (same as pages)
4. Assign categories and tags (see below)
5. Set a featured image
6. Click **Publish**

### 5.2 Categories and Tags

**Categories**

Categories are broad groupings for your posts (e.g., News, Tutorials, Company Updates).

- Find the **Categories** panel in the right sidebar while editing a post
- Check existing categories or create new ones
- Each post should have at least one category

**Tags**

Tags are more specific keywords that describe the post content (e.g., wordpress, web design, tips).

- Find the **Tags** panel in the right sidebar
- Type tag names separated by commas
- Press **Enter** to add each tag

---

## Congratulations!

You now have the knowledge to confidently manage your WordPress website content. Remember, practice makes perfect – the more you use these tools, the more comfortable you'll become.
