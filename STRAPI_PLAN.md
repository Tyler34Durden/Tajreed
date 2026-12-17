# Strapi CMS Integration Plan

Date: 2026-05-31

## Scope
Integrate the site with Strapi CMS so content for all major sections is managed in a CMS and delivered to the frontend via API. This plan outlines:
- Sections to connect
- Content models (single types and collection types)
- Relationships and media fields
- API usage and frontend data flow
- Migration and rollout steps

## Sections to Connect (by component)
- `src/app/components/tajreed/Hero.tsx`
- `src/app/components/tajreed/AboutSection.tsx`
- `src/app/components/tajreed/Manifesto.tsx`
- `src/app/components/tajreed/ValuesSection.tsx`
- `src/app/components/tajreed/Disciplines.tsx`
- `src/app/components/tajreed/Activities.tsx`
- `src/app/components/tajreed/Collaborations.tsx`
- `src/app/components/tajreed/Exhibitions.tsx`
- `src/app/components/tajreed/FoundingMembers.tsx`
- `src/app/components/tajreed/HorizontalScroll.tsx` (Built by the Community)
- `src/app/components/tajreed/Gallery.tsx`
- `src/app/components/tajreed/Shop.tsx`
- `src/app/components/tajreed/Join.tsx`
- `src/app/components/tajreed/Footer.tsx`
- `src/app/components/tajreed/Navbar.tsx`

## Strapi Content Models

### Single Types
1) Site Settings
- `site_name` (string)
- `tagline` (string)
- `logo` (media)
- `favicon` (media)
- `primary_nav` (component: nav_link, repeatable)
- `social_links` (component: social_link, repeatable)
- `footer_text` (rich text)
- `contact_email` (email)
- `contact_phone` (string)

2) Home Page
- `hero` (component: hero_block)
- `about` (component: about_block)
- `manifesto` (component: manifesto_block)
- `values` (component: values_block)
- `disciplines` (component: disciplines_block)
- `activities` (component: activities_block)
- `collaborations` (component: collaborations_block)
- `exhibitions` (component: exhibitions_block)
- `founding_members` (component: founding_members_block)
- `community` (component: community_block)
- `gallery` (component: gallery_block)
- `shop` (component: shop_block)
- `join` (component: join_block)

### Collection Types
1) Artist
- `name` (string)
- `bio` (rich text)
- `avatar` (media)
- `roles` (string or relation to Role)
- `social_links` (component: social_link, repeatable)
- `featured` (boolean)
- `order` (integer)

2) Artwork
- `title` (string)
- `description` (rich text)
- `artist` (relation: many-to-one Artist)
- `images` (media, multiple)
- `year` (integer)
- `medium` (string)
- `featured` (boolean)
- `order` (integer)

3) Exhibition
- `title` (string)
- `summary` (text)
- `description` (rich text)
- `start_date` (date)
- `end_date` (date)
- `location` (string)
- `cover_image` (media)
- `gallery` (media, multiple)
- `featured` (boolean)
- `order` (integer)

4) Collaboration
- `title` (string)
- `summary` (text)
- `partner_name` (string)
- `partner_logo` (media)
- `cover_image` (media)
- `link` (string)
- `featured` (boolean)
- `order` (integer)

5) Community Project (Built by the Community)
- `title` (string)
- `summary` (text)
- `description` (rich text)
- `creator_name` (string)
- `cover_image` (media)
- `gallery` (media, multiple)
- `tags` (string or relation to Tag)
- `featured` (boolean)
- `order` (integer)

6) Discipline
- `name` (string)
- `description` (text)
- `icon` (media or string)
- `order` (integer)

7) Activity
- `title` (string)
- `summary` (text)
- `cover_image` (media)
- `link` (string)
- `order` (integer)

8) Value
- `title` (string)
- `description` (text)
- `icon` (media)
- `order` (integer)

9) Product (for Shop)
- `title` (string)
- `summary` (text)
- `price` (decimal)
- `currency` (string)
- `images` (media, multiple)
- `sku` (string)
- `featured` (boolean)
- `order` (integer)
- `external_link` (string)

10) Press / News (optional)
- `title` (string)
- `summary` (text)
- `body` (rich text)
- `cover_image` (media)
- `published_at` (datetime)
- `featured` (boolean)
- `order` (integer)

### Reusable Components
- `nav_link`: label (string), href (string)
- `social_link`: label (string), url (string), icon (media)
- `cta_button`: label (string), url (string), variant (string)
- `hero_block`: title (string), subtitle (text), background_image (media), background_video (media), cta_primary (component: cta_button), cta_secondary (component: cta_button)
- `about_block`: title (string), body (rich text), image (media), video (media)
- `manifesto_block`: title (string), body (rich text)
- `values_block`: title (string), items (relation: Value)
- `disciplines_block`: title (string), items (relation: Discipline)
- `activities_block`: title (string), items (relation: Activity)
- `collaborations_block`: title (string), items (relation: Collaboration)
- `exhibitions_block`: title (string), items (relation: Exhibition)
- `founding_members_block`: title (string), members (relation: Artist)
- `community_block`: title (string), projects (relation: Community Project)
- `gallery_block`: title (string), artworks (relation: Artwork)
- `shop_block`: title (string), products (relation: Product)
- `join_block`: title (string), body (rich text), cta (component: cta_button)

## Relationships
- Artist -> Artwork (one-to-many)
- Artist -> Exhibition (many-to-many, optional)
- Community Project -> Artist (many-to-many, optional)
- Home Page blocks -> collection items (many-to-many) for section content lists

## API Strategy (Frontend)
- Use Strapi REST API with `populate` for media and relations.
- Fetch one `Home Page` single type that includes all section blocks and referenced relations.
- Example: `/api/home-page?populate=deep` (or explicit populate for each block).
- Cache and reuse the home page response at app start (single fetch).

## Migration Plan
1) Create Strapi project and enable media uploads.
2) Create single types and collection types listed above.
3) Seed with existing static content from the current components.
4) Add assets (images/videos) to Strapi Media Library.
5) Replace hardcoded arrays and text in each component with CMS data.
6) Validate all sections render correctly and match existing design.
7) Add error/loading states for network failures.

## Rollout Plan
- Phase 1: Read-only integration for Home Page.
- Phase 2: Replace all static content in sections.
- Phase 3: Optional content features (news, press, submissions).

## Open Decisions
- Localization: decide between i18n plugin or separate fields per language.
- Moderation: enable Draft/Publish workflow for community submissions.
- Shop: confirm whether to keep it CMS-only or integrate a commerce platform later.

## Required Environment Variables (Frontend)
- `VITE_STRAPI_URL` (base API URL)
- `VITE_STRAPI_TOKEN` (if using API token for public read)

## Minimal Frontend Tasks
- Add a `cms.ts` helper for fetching `Home Page` and collections.
- Add data mapping in each section component.
- Add loading and error UI states.

## Deliverables
- Strapi models and seeded content
- Updated components consuming CMS data
- Documented environment variables
- CMS export/backup and seed scripts

