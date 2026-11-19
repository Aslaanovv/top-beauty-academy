# Graph Report - top-beauty-academy  (2026-11-20)

## Corpus Check
- 37 files · ~101,306 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .css 1)

## Summary
- 239 nodes · 405 edges · 17 communities (15 shown, 2 thin omitted)
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 64 edges (avg confidence: 0.82)
- Token cost: 14,600 input · 10,330 output

## Community Hubs (Navigation)
- UI Components & Motion
- Clinical Concept Data
- Package Manifest
- Academy Imagery
- TypeScript Config
- Runtime Dependencies
- Clinical & Noir Hero Visuals
- Company Profile & Partners
- Orchid Botanica Brand
- Brand Logo System
- App Shell & React Core
- Dev Tooling
- Clinical Staff Personas
- Entry Doc & RTL Localization
- Clinical Tech Imagery
- Favicon & Brand Marks

## God Nodes (most connected - your core abstractions)
1. `cn()` - 16 edges
2. `Locale` - 16 edges
3. `compilerOptions` - 16 edges
4. `Top Beauty Academy` - 13 edges
5. `react` - 10 edges
6. `BrandLogo()` - 10 edges
7. `BookingPrefill` - 10 edges
8. `framer-motion` - 8 edges
9. `lucide-react` - 8 edges
10. `formatSAR()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `Cellular IV Drip & NAD+ Longevity Lab` --references--> `Clinical Brand Science Image`  [EXTRACTED]
  src/data/conceptsData.ts → public/images/clinical-brand-science.jpg
- `PicoSure Pro Picosecond Laser Treatment` --references--> `Clinical Brand Science Image`  [EXTRACTED]
  src/data/conceptsData.ts → public/images/clinical-brand-science.jpg
- `Clinical Brand Science Image` --semantically_similar_to--> `Clinical Brand Hero Image`  [INFERRED] [semantically similar]
  public/images/clinical-brand-science.jpg → public/images/clinical-brand-hero.jpg
- `Clinical Brand Science Image` --semantically_similar_to--> `Clinical Brand Tech Image`  [INFERRED] [semantically similar]
  public/images/clinical-brand-science.jpg → public/images/clinical-brand-tech.jpg
- `Academy Hair Masterclass Photo` --semantically_similar_to--> `Academy Hero Stage Image`  [INFERRED] [semantically similar]
  public/images/academy-hair-masterclass.jpg → public/images/academy-hero-stage.jpg

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Top Beauty Academy Service Portfolio** — public_files_top_beauty_company_profile_top_beauty_academy, public_files_top_beauty_company_profile_makeup_artistry, public_files_top_beauty_company_profile_hair_styling, public_files_top_beauty_company_profile_skincare, public_files_top_beauty_company_profile_non_surgical_aesthetics, public_files_top_beauty_company_profile_global_beauty_experts [EXTRACTED 1.00]
- **Top Beauty Academy Partner Network** — public_files_top_beauty_company_profile_top_beauty_academy, public_files_top_beauty_company_profile_dar_alamirat, public_files_top_beauty_company_profile_wella_professionals, public_files_top_beauty_company_profile_keune_haircosmetics, public_files_top_beauty_company_profile_house_of_beauty [EXTRACTED 1.00]
- **Academy Education Marketing Imagery Set** — public_images_academy_hair_masterclass, public_images_academy_makeup, public_images_academy_skincare, public_images_academy_hero_stage [INFERRED 0.75]
- **Conference Credibility Hero Narrative** — public_images_academy_hero_stage, top_beauty_riyadh_2024_conference, premium_beauty_brand_aesthetic [INFERRED 0.75]
- **Complete Masterclass Learning Scene Depiction** — public_images_academy_makeup, public_images_academy_makeup_hands_on_makeup_training, public_images_academy_makeup_student_observation, public_images_academy_makeup_advanced_artistry_masterclass [INFERRED 0.85]
- **Skincare Academy Training Scene Depiction** — public_images_academy_skincare, public_images_academy_skincare_skincare_training, public_images_academy_skincare_facial_mask_treatment [INFERRED 0.75]
- **Clinical Brand Visual Identity** — public_images_clinical_brand_hero, public_images_clinical_brand_hero_clinic_interior_concept, public_images_clinical_brand_hero_clinical_luxury_aesthetic [INFERRED 0.75]
- **Clinical Concept Marketing Asset System** — public_images_clinical_brand_science, src_concepts_conceptclinical, src_data_conceptsdata, src_data_conceptsdata_picosure_pro_laser, src_data_conceptsdata_ivlab_nad_longevity_lab [INFERRED 0.85]
- **Clinical Brand Shared Visual Asset Series** — public_images_clinical_brand_science, public_images_clinical_brand_tech, public_images_clinical_brand_hero [INFERRED 0.75]
- **Clinical Tech Brand Narrative (Device + Consultation + Aesthetic)** — public_images_clinical_brand_tech, public_images_clinical_brand_tech_skin_analysis_device, public_images_clinical_brand_tech_skin_consultation_session, public_images_clinical_brand_tech_clinical_brand_aesthetic [INFERRED 0.75]
- **Clinical Concept Staff Roster Imagery** — src_data_conceptsdata_ts_clinical_doctors, src_concepts_conceptclinical_ts_trainers, public_images_clinical_doctor_image [INFERRED 0.75]
- **Noir Brand Visual Identity (Hero, Suite, Portrait)** — public_images_noir_brand_hero, public_images_noir_brand_suite, public_images_noir_brand_portrait, public_images_noir_brand_hero_velvet_noir_sanctuary [INFERRED 0.85]
- **Noir Brand Visual Identity** — public_images_noir_brand_portrait, public_images_noir_brand_portrait_noir_aesthetic, public_images_noir_brand_portrait_brand_identity [INFERRED 0.75]
- **Noir Brand Suite Visual Identity Group** — public_images_noir_brand_suite, public_images_noir_brand_suite_noir_treatment_suite_concept, public_images_noir_brand_suite_dark_noir_brand_aesthetic [INFERRED 0.85]
- **Botanica Hero Section Composition** — src_concepts_conceptbotanica, public_images_orchid_hero, concept_silk_orchid_sanctuary [INFERRED 0.75]
- **Orchid Brand Visual Identity Group** — public_images_orchid_products, public_images_orchid_products_orchid_product_line, public_images_orchid_products_premium_brand_aesthetic, public_images_orchid_products_serum_product_shot [INFERRED 0.75]
- **Orchid Botanica Visual Family** — public_images_orchid_spa, public_images_orchid_hero, public_images_orchid_products, src_concepts_conceptbotanica [INFERRED 0.85]
- **Top Beauty Dark Logo Visual Identity System** — public_images_top_beauty_logo_dark, public_images_top_beauty_logo_dark_brand_identity, public_images_top_beauty_logo_dark_letterform_mark, public_images_top_beauty_logo_dark_magenta_gradient_palette [INFERRED 0.85]
- **Logo Elements Form Brand Presentation** — public_images_top_beauty_logo, public_images_top_beauty_logo_abstract_geometric_mark, public_images_top_beauty_logo_pink_magenta_palette, public_images_top_beauty_logo_brand_identity [INFERRED 0.75]

## Communities (17 total, 2 thin omitted)

### Community 0 - "UI Components & Motion"
Cohesion: 0.11
Nodes (37): embla-carousel-react, framer-motion, lucide-react, @radix-ui/react-accordion, @radix-ui/react-dialog, BeforeAfterSlider(), BeforeAfterSliderProps, BrandLogo() (+29 more)

### Community 1 - "Clinical Concept Data"
Cohesion: 0.09
Nodes (23): Clinical Brand Science Image, Clinical Science Brand Aesthetic (iridescent lab-glass, hydration droplets, luxe skincare product), @radix-ui/react-tabs, ACCREDITATIONS, BLOG_POSTS, ConcernId, CONCERNS, COURSES (+15 more)

### Community 2 - "Package Manifest"
Cohesion: 0.09
Nodes (21): name, private, scripts, build, dev, preview, type, version (+13 more)

### Community 3 - "Academy Imagery"
Cohesion: 0.13
Nodes (21): Academy Website Hero Marketing, Beauty & Innovation Conference, Academy of Modern Hairstyling (Signage), Hair Styling Masterclass, Live Demonstration Teaching Method, Premium Beauty Brand Aesthetic, Academy Hair Masterclass Photo, Academy Hero Stage Image (+13 more)

### Community 4 - "TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleDetection, moduleResolution (+9 more)

### Community 5 - "Runtime Dependencies"
Cohesion: 0.12
Nodes (16): dependencies, class-variance-authority, clsx, embla-carousel-react, framer-motion, lucide-react, pdfkit, @radix-ui/react-accordion (+8 more)

### Community 6 - "Clinical & Noir Hero Visuals"
Cohesion: 0.17
Nodes (14): Clinical Brand Hero Image, Clinical Aesthetic Clinic Interior Concept, Clinical Luxury Brand Aesthetic, Noir Brand Hero Image (Velvet Noir Sanctuary Interior), Dark Luxury Interior: Obsidian Marble, Fluted Paneling, Plum Cove Lighting, Velvet Noir Sanctuary Brand Aesthetic, Noir Brand Portrait Image, Beauty Academy Noir Brand Identity (+6 more)

### Community 7 - "Company Profile & Partners"
Cohesion: 0.15
Nodes (13): Top Beauty Academy Company Profile (Document), Contact Information (Phone +966505438999, Email info@topevents-sa.com), DAR ALAMIRAT, Global Beauty Experts (Service), Hair Styling (Service), HOUSE OF BEAUTY, KEUNE HAIRCOSMETICS, Makeup Artistry (Service) (+5 more)

### Community 8 - "Orchid Botanica Brand"
Cohesion: 0.24
Nodes (11): Botanical Luxury Wellness Aesthetic, Top Beauty Silk Orchid Sanctuary Concept, Orchid Hero Image (Silk Orchid Sanctuary Spa Scene), Orchid Products Photography, Orchid Skincare Product Line, Premium Spa Brand Aesthetic, Serum and Cream Product Shot, Orchid Spa Ritual Room Photograph (+3 more)

### Community 9 - "Brand Logo System"
Cohesion: 0.33
Nodes (9): Top Beauty Logo (Light/Default Variant), Abstract Geometric Letterform Mark, Top Beauty Academy Brand Identity, Top Beauty Logo (Dark Variant), Top Beauty Brand Identity, Dark Background Logo Variant, Abstract Geometric Letterform Mark, Magenta-to-Purple Gradient Palette (+1 more)

### Community 10 - "App Shell & React Core"
Cohesion: 0.33
Nodes (6): react, react-dom, sonner, App(), LuxuryBookingModal(), ConceptClinical()

### Community 11 - "Dev Tooling"
Cohesion: 0.25
Nodes (8): devDependencies, tailwindcss, @tailwindcss/vite, @types/react, @types/react-dom, typescript, vite, @vitejs/plugin-react

### Community 12 - "Clinical Staff Personas"
Cohesion: 0.40
Nodes (6): Clinical Doctor Staff Portrait, Noir Brand Portrait (sibling staff portrait asset), ConceptClinical TRAINERS Array, CLINICAL_DOCTORS Data Array, Dr. Huda Al-Mansour Persona (Longevity Medicine & IV Wellness Consultant), Dr. Reem Al-Abdullah Persona (Consultant Dermatologist & Laser Director)

### Community 13 - "Entry Doc & RTL Localization"
Cohesion: 0.50
Nodes (5): Google Fonts Typography Stack (Alexandria, Amiri, Cormorant Garamond, IBM Plex Sans Arabic, JetBrains Mono, Playfair Display, Plus Jakarta Sans), index.html Entry Document, Root Mount Div (#root), RTL Arabic Localization (lang=ar, dir=rtl), Tailwind CSS Utility Styling (antialiased, selection:bg-[#E216CF]/20)

### Community 14 - "Clinical Tech Imagery"
Cohesion: 0.70
Nodes (4): Clinical Brand Tech Image, Clinical Brand Aesthetic (White Minimalist Medical-Grade Look), Professional Facial Skin Analysis Device (VISIA-style Scanner), Practitioner-Led Skin Consultation with Digital Facial Analysis

## Ambiguous Edges - Review These
- `Dr. Reem Al-Abdullah Persona (Consultant Dermatologist & Laser Director)` → `Dr. Huda Al-Mansour Persona (Longevity Medicine & IV Wellness Consultant)`  [AMBIGUOUS]
  public/images/clinical-doctor.jpg · relation: shares_data_with

## Knowledge Gaps
- **101 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+96 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 108 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Dr. Reem Al-Abdullah Persona (Consultant Dermatologist & Laser Director)` and `Dr. Huda Al-Mansour Persona (Longevity Medicine & IV Wellness Consultant)`?**
  _Edge tagged AMBIGUOUS (relation: shares_data_with) - confidence is low._
- **Why does `dependencies` connect `Runtime Dependencies` to `Package Manifest`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Why does `Noir Brand Hero Image (Velvet Noir Sanctuary Interior)` connect `Clinical & Noir Hero Visuals` to `UI Components & Motion`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Why does `Clinical Brand Science Image` connect `Clinical Concept Data` to `Clinical & Noir Hero Visuals`, `Clinical Tech Imagery`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _101 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `UI Components & Motion` be split into smaller, more focused modules?**
  _Cohesion score 0.1099290780141844 - nodes in this community are weakly interconnected._
- **Should `Clinical Concept Data` be split into smaller, more focused modules?**
  _Cohesion score 0.08923076923076922 - nodes in this community are weakly interconnected._