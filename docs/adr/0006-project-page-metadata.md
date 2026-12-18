# Describe each project separately from its page

Status: accepted

Date: 2026-12-17

## Context

Project cards linked straight to products. The detail pages were hard to find,
shared the blog's article metadata, and had no publication dates. A product
name alone can match several unrelated projects in search.

## Decision

Keep project details at their existing Hugo URLs. Use `title` in search and
`linkTitle` on cards. Link each card heading to the detail page and keep
direct product, source and store links on both pages.

Use `date` for the first publication of a project page and `lastmod` for
subsequent edits. Publish those dates on a Schema.org `WebPage`. Its
`mainEntity` describes the project using the front matter's `projectType`,
product or repository URL, and optional platform and store details.

## Consequences

Search engines can distinguish a page update from an app release. New
project entries need a date and a type. Authors can update the full title
without changing the card label or the URL. Blog metadata stays independent.
