BEGIN;

INSERT INTO public.contact_submissions (id, nom, email, message)
VALUES ('11000000-0000-4000-8000-000000000101', 'Client test trigger', 'Client.Trigger@example.invalid', 'Test automatique');

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.clients_avis
    WHERE quote_id = '11000000-0000-4000-8000-000000000101'
      AND nom = 'Client test trigger'
      AND email = 'client.trigger@example.invalid'
  ) THEN
    RAISE EXCEPTION 'La demande avec e-mail n’a pas créé sa fiche Avis Google.';
  END IF;

  BEGIN
    INSERT INTO public.clients_avis (quote_id, nom, email)
    VALUES ('11000000-0000-4000-8000-000000000101', 'Doublon', 'doublon@example.invalid');
    RAISE EXCEPTION 'Un doublon lié au même devis a été accepté.';
  EXCEPTION WHEN unique_violation THEN
    NULL;
  END;
END;
$$;

INSERT INTO public.contact_submissions (id, nom, email, message)
VALUES
  ('11000000-0000-4000-8000-000000000102', 'Sans e-mail', '', 'Test sans e-mail'),
  ('11000000-0000-4000-8000-000000000103', 'E-mail absent', 'non-renseigne@client.fr', 'Test sans adresse');

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM public.clients_avis
    WHERE quote_id IN ('11000000-0000-4000-8000-000000000102', '11000000-0000-4000-8000-000000000103')
  ) THEN
    RAISE EXCEPTION 'Une demande sans adresse e-mail a créé une fiche Avis Google.';
  END IF;
END;
$$;

ROLLBACK;
