ALTER TABLE public.clients_avis
  ADD COLUMN quote_id uuid REFERENCES public.contact_submissions(id) ON DELETE CASCADE,
  ADD CONSTRAINT clients_avis_quote_id_unique UNIQUE (quote_id);

CREATE OR REPLACE FUNCTION public.ajouter_client_avis_depuis_devis()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NULLIF(btrim(NEW.nom), '') IS NOT NULL
    AND NULLIF(btrim(NEW.email), '') IS NOT NULL
    AND lower(btrim(NEW.email)) <> 'non-renseigne@client.fr' THEN
    INSERT INTO public.clients_avis (quote_id, nom, email, created_at)
    VALUES (NEW.id, btrim(NEW.nom), lower(btrim(NEW.email)), NEW.created_at)
    ON CONFLICT (quote_id) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.ajouter_client_avis_depuis_devis() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER contact_submissions_ajouter_client_avis
AFTER INSERT ON public.contact_submissions
FOR EACH ROW
EXECUTE FUNCTION public.ajouter_client_avis_depuis_devis();

INSERT INTO public.clients_avis (quote_id, nom, email, created_at)
SELECT id, btrim(nom), lower(btrim(email)), created_at
FROM public.contact_submissions
WHERE NULLIF(btrim(nom), '') IS NOT NULL
  AND NULLIF(btrim(email), '') IS NOT NULL
  AND lower(btrim(email)) <> 'non-renseigne@client.fr'
ON CONFLICT (quote_id) DO NOTHING;