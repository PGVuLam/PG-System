-- PG System — Development Seed Data
-- Run after 0001_initial_schema.sql. Replace placeholders with your actual content.

INSERT INTO public.site_settings (
  id, owner_name, owner_title, location, bio, education, contact_email, hero_heading, hero_subheading
) VALUES (
  'default-settings',
  '[Owner Name Placeholder]',
  '[Role / Discipline Placeholder]',
  '[Location Placeholder]',
  'Editable profile introduction for PG System. Replace via Admin → Site Settings.',
  '[Education Placeholder]',
  '[contact@example-placeholder.invalid]',
  'One Ecosystem. Multiple Capabilities.',
  'PG System is the foundation interface for a long-term personal technology ecosystem.'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.categories (name, slug, scope, description) VALUES
  ('Robotics', 'robotics', 'project', 'Autonomous mobile platforms and actuation systems'),
  ('Electronics', 'electronics', 'project', 'Bench instrumentation, power rails, and analog/digital design'),
  ('Embedded Systems', 'embedded-systems', 'project', 'Microcontrollers, firmware, and carrier PCBs'),
  ('Software Engineering', 'software-engineering', 'project', 'Modular web architecture and services'),
  ('Artificial Intelligence', 'artificial-intelligence', 'project', 'Private inference infrastructure and workflows'),
  ('Research', 'research', 'project', 'Exploratory engineering specifications and benchmarks')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.tags (name, slug) VALUES
  ('architecture', 'architecture'),
  ('systems', 'systems'),
  ('security', 'security'),
  ('hardware', 'hardware'),
  ('documentation', 'documentation'),
  ('knowledge-base', 'knowledge-base')
ON CONFLICT (slug) DO NOTHING;
