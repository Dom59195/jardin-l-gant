-- Photos jointes aux demandes de devis : stockage privé, écriture publique limitée.
ALTER TABLE public.contact_submissions
  ADD COLUMN IF NOT EXISTS photo_paths text[] NOT NULL DEFAULT '{}';

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('devis-photos', 'devis-photos', false, 5242880, ARRAY['image/jpeg','image/png','image/webp'])
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/jpeg','image/png','image/webp'];

DROP POLICY IF EXISTS "Devis photos upload anon" ON storage.objects;
CREATE POLICY "Devis photos upload anon"
ON storage.objects FOR INSERT TO anon
WITH CHECK (
  bucket_id = 'devis-photos'
  AND name ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|jpeg|png|webp)$'
  AND COALESCE((metadata->>'size')::bigint, 0) BETWEEN 1 AND 5242880
  AND lower(COALESCE(metadata->>'mimetype','')) IN ('image/jpeg','image/png','image/webp')
);

DROP POLICY IF EXISTS "Devis photos admin read" ON storage.objects;
CREATE POLICY "Devis photos admin read"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'devis-photos'
  AND public.has_role((SELECT auth.uid()), 'admin'::public.app_role)
);

CREATE OR REPLACE FUNCTION public.submit_quote_estimated(
  _id uuid, _nom text, _email text, _telephone text, _message text,
  _prestations text[], _prestation_confirmee text, _caracteristiques jsonb,
  _estimation jsonb, _photo_paths text[]
) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, storage AS $$
DECLARE
  existing_estimation jsonb;
  found_count integer;
  path text;
BEGIN
  IF cardinality(COALESCE(_photo_paths, ARRAY[]::text[])) > 3 THEN
    RAISE EXCEPTION 'Maximum de trois photos autorisées.';
  END IF;
  FOREACH path IN ARRAY COALESCE(_photo_paths, ARRAY[]::text[]) LOOP
    IF path !~ ('^' || _id::text || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|jpeg|png|webp)$') THEN
      RAISE EXCEPTION 'Chemin de photo invalide.';
    END IF;
  END LOOP;
  SELECT count(*) INTO found_count
  FROM storage.objects
  WHERE bucket_id = 'devis-photos'
    AND name = ANY(COALESCE(_photo_paths, ARRAY[]::text[]));
  IF found_count <> cardinality(COALESCE(_photo_paths, ARRAY[]::text[])) THEN
    RAISE EXCEPTION 'Une ou plusieurs photos sont introuvables.';
  END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended(lower(_email),0));
  SELECT estimation INTO existing_estimation
  FROM public.contact_submissions WHERE id = _id;
  IF FOUND THEN RETURN existing_estimation; END IF;

  PERFORM public.submit_quote(_id, _nom, _email, _telephone, _message, _prestations, _prestation_confirmee);
  UPDATE public.contact_submissions
  SET caracteristiques = _caracteristiques,
      estimation = _estimation,
      photo_paths = COALESCE(_photo_paths, ARRAY[]::text[])
  WHERE id = _id;
  RETURN _estimation;
END $$;
REVOKE ALL ON FUNCTION public.submit_quote_estimated(uuid,text,text,text,text,text[],text,jsonb,jsonb,text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_quote_estimated(uuid,text,text,text,text,text[],text,jsonb,jsonb,text[]) TO service_role;
