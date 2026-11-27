# DomoweJedzenie overview

DomoweJedzenie is a small restaurant serving Polish and Ukrainian food. Its core offering is dumplings: pierogi, pielmieni, and naleśniki with various fillings. Dumplings are available frozen or freshly prepared; pielmieni may also be fried. The restaurant also offers daily lunches, soups, and main courses, which change each day.

# Initial website

The initial website is a simple static Astro website hosted on a small DigitalOcean VPS. Astro builds the site into static files, which Nginx serves directly.

It must include:

- a short description of the restaurant;
- a menu with prices;
- the dumpling options and their available preparation methods;
- a daily-menu section for lunches, soups, and main courses;
- contact information.

The initial site does not need user accounts, online ordering, payments, a content-management system, or a backend.

# Future backend

A backend may be added later for functionality such as managing the daily menu. It should be a separate service, implemented in Go or Python with FastAPI, and provide an API for the website. Adding it must not require replacing the Astro frontend.

# Style

The visual style is simple, mostly black and white, and focused on clear, easy-to-read menu information.

# Initial infrastructure

The server runs Ubuntu 24.04 with Nginx. Docker is not required for the initial static site.

Deployment is performed by GitHub Actions:

1. Build the Astro static site.
2. Run Terraform, which deploys the generated files to the VPS over SSH using a `null_resource`.
3. Nginx serves the deployed files.

# Security

The server must be network-hardened. Only the ports required for public web traffic and SSH administration should be exposed. If a backend is added later, it must not be publicly accessible directly unless required.
