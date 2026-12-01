-- Optional activity poster support for NRTech Activity Calendar
-- Run in Supabase SQL Editor before using the poster URL field.
ALTER TABLE public.activities
ADD COLUMN IF NOT EXISTS poster_url text;

COMMENT ON COLUMN public.activities.poster_url IS 'Public HTTPS image URL for the activity poster';
