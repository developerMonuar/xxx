# Contributing to browse.pro.bd

First off, thank you for considering contributing to browse.pro.bd! It's people like you that make browse.pro.bd a great resource for the Bangladeshi developer community.

## Adding a Project / Portfolio / Tool / Library

browse.pro.bd is completely driven by Markdown (MDX) files. You don't need any special backend access to add your work to the directory.

### 1. Fork the Repository
Fork this repository to your own GitHub account and clone it to your local machine.

### 2. Create your content
Depending on what you want to submit, navigate to one of the content directories:
- `content/projects/`
- `content/portfolios/`
- `content/tools/`
- `content/libraries/`

Create a new file with the extension `.mdx`, for example: `my-awesome-tool.mdx`.

### 3. Add Frontmatter
At the top of your file, include the required YAML frontmatter. Here is an example:

```yaml
---
title: "My Awesome Tool"
description: "A short, punchy description of what it does."
github: "https://github.com/username/my-awesome-tool"
website: "https://myawesometool.com"
author: "Your Name"
tags:
  - react
  - tool
  - open-source
featured: false
status: active
year: 2026
---
```

### 4. Add Description
Below the frontmatter (the second `---`), add a detailed description of your project using Markdown format.

### 5. Submit a Pull Request
Commit your changes to a new branch, push to your fork, and submit a Pull Request to our main repository. We will review your PR as quickly as possible.

## Content Guidelines
- The creator/author **must be** a Bangladeshi developer or team.
- Ensure all links (github, website) are valid.
- Write a clear and professional description.
- Use relevant tags.

Thank you for contributing!
