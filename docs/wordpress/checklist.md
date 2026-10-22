---
sidebar_position: 2
title: WordPress Checklist
description: Comprehensive pre-delivery, post-deployment, and WooCommerce checklists for WordPress sites.
pagination_prev: wordpress/admin-panel-guide
pagination_next: wordpress/theme-development-guide
---

# WordPress Site Checklist

A comprehensive checklist for quality assurance, development verification, and deployment confirmation for all WordPress projects.

:::info
**How to Use This Checklist:**
Ensure every item is verified before delivery. Use this document as the single source of truth for launch readiness.
:::

## 🔍 Phase 1: General & Development Checklist (Pre-Delivery)

Ensure these tasks are fully completed and verified in the staging environment before proposing deployment to the production server.

| Sr. No. | Checklist Item |
| :---: | :--- |
| **1** | Check front-end pages in all windows & mac browser simulator. |
| **2** | Check if grammar or spelling mistakes in backend as well as front end. |
| **3** | Adding Branding of client to Login page. |
| **4** | Favicon must belong to the site. |
| **5** | All links should work properly and all third party links should open in a new tab. |
| **6** | All forms email should be working. |
| **7** | **Never** test form with any client Email ID. Be sure before testing any form. |
| **8** | Please make sure WordPress core and Plugins are up to date. |
| **9** | 404 page and Thank You page must be designed & developed. |
| **10** | Validation messages must have proper design & development. |
| **11** | Remove *"Just another WordPress website"* from title. |
| **12** | Check no index no follow meta tag. |
| **13** | Test the site using `WP_DEBUG` set to `true` and resolve all Errors and Warnings. |
| **14** | Functions should have proper comments. |
| **15** | Email templates must be in a well-formatted layout. |
| **16** | Use Image `srcset` method to render images. |
| **17** | Theme screenshot must be updated in the backend theme section. |
| **18** | No static paths (e.g., hardcoded local URLs) should be present in the database or files. |
| **19** | Must create Sitemap page with the [Sitemap Plugin](https://wordpress.org/plugins/sitemap/). |
| **20** | CSS must be properly commented. |
| **21** | Speed optimized using Airlift caching plugin. Site must be semi-optimized before delivery (images, CSS, JS & code). |
| **22** | Google Page Speed: Core Web Vitals must be okay. |
| **23** | Ensure images are in modern **WEBP** format. |
| **24** | **YOAST SEO** plugin is installed. |
| **25** | **YOAST SEO ACF** integration is installed (if using ACF). |
| **26** | Mobile navigation is working properly when many menu items are added. |
| **27** | Privacy Policy + General Terms & Conditions pages are created and configured. |
| **28** | **Wordfence** security plugin is installed and configured. |
| **29** | Google Fonts are integrated locally (for GDPR compliance & performance). |
| **30** | Allow SVG file uploads securely. |
| **31** | Change backend login address from `wp-admin` to a custom path like `site-admin`. |
| **32** | Remove all unused themes except the latest default WordPress theme and the active theme. |
| **33** | Ensure secure passwords for all admin and editor user accounts. |
| **34** | Disable comments site-wide if they are not in active use. |

---

## 🚀 Phase 2: After Deployment Checklist

Complete these verification checks immediately after migrating the site to the live production server.

| Sr. No. | Checklist Item |
| :---: | :--- |
| **1** | Follow the previous checklists to make sure all setup, development, backup, security, SEO, and general tasks are completed. |
| **2** | Check for broken links on all pages and verify redirections. |
| **3** | Confirm admin email address is correct (from the database). |
| **4** | Confirm the website time zone is set correctly. |
| **5** | Set `WP_DEBUG` to `false` in `wp-config.php`. |
| **6** | Uncheck the "Discourage search engines from indexing this site" option in Settings > Reading. |
| **7** | Verify Permalinks are set and working. |
| **8** | Remove development or staging URLs from all files and database. |
| **9** | Perform form testing (do **NOT** use your personal email ID; use a designated testing email) and functionality testing. |
| **10** | **Remove `adminer.php`** once work is complete (many hosting provider firewalls block port 80/443 if they detect it). |
| **11** | Remove any temporary `phpinfo.php` files created during setup. |
| **12** | Remove all dummy/placeholder data and developer email addresses from all locations (including 'trace' configurations). |
| **13** | Remove any unused themes and plugins from the live server. |
| **14** | Ensure page redirection is configured to forward to `www` (or non-www depending on preference). |
| **15** | Check if buttons/links have been deleted during transfer, and restore them if necessary. |

---

## 🛒 Phase 3: WooCommerce Checklist

If the website is an e-commerce store running WooCommerce, verify these items.

| Sr. No. | Checklist Item |
| :---: | :--- |
| **1** | Check design and typography of WooCommerce notices (e.g., "discount code applied", "product removed", "product added"). |
| **2** | Place a test order to verify checkout works end-to-end. |
| **3** | Remove all dummy products and test orders from the live server. |
| **4** | Check theme template status (WooCommerce status report) to verify compatibility. |
| **5** | Verify that **only** modified WooCommerce templates are migrated into the theme (do not override all WooCommerce templates). |
| **6** | Must check that order emails are successfully sent out after order placement. |
| **7** | Ensure order emails go to the client's actual email, not test/developer emails. |
| **8** | Check that email templates are well-formatted and match the site branding. |
| **9** | Check visual styling of the sale price badge and crossed-out regular price. |
| **10** | Default sorting of product categories must be working correctly. |
| **11** | Verify that the website owner or administrator receives email notifications after each transaction. |
| **12** | Test payment gateways in sandbox/live mode to confirm transaction processing works correctly. |
| **13** | Confirm SSL is active for the checkout page with the client. |
| **14** | Design and check both **Simple** and **Variable** product layouts. |
