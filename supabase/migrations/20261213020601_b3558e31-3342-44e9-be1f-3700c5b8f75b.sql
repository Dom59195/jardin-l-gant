CREATE TABLE public.estimation_settings (
 id boolean PRIMARY KEY DEFAULT true CHECK (id = true),
 config jsonb NOT NULL CHECK (jsonb_typeof(config) = 'object'),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.estimation_settings TO authenticated;
GRANT ALL ON public.estimation_settings TO service_role;
ALTER TABLE public.estimation_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY estimation_settings_admin_read ON public.estimation_settings FOR SELECT TO authenticated USING ((SELECT public.has_role(auth.uid(), 'admin'::public.app_role)));
CREATE POLICY estimation_settings_admin_update ON public.estimation_settings FOR UPDATE TO authenticated USING ((SELECT public.has_role(auth.uid(), 'admin'::public.app_role))) WITH CHECK ((SELECT public.has_role(auth.uid(), 'admin'::public.app_role)));
CREATE FUNCTION public.touch_estimation_settings() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END $$;
CREATE TRIGGER estimation_settings_updated_at BEFORE UPDATE ON public.estimation_settings FOR EACH ROW EXECUTE FUNCTION public.touch_estimation_settings();
INSERT INTO public.estimation_settings(id, config) VALUES (true, '{"enabled":true,"basis":"reperes-france","travelMin":0,"travelMax":0,"travelIncluded":false,"rules":[{"service":"Tonte","unit":"m2","min":0.25,"max":0.5,"minimumMin":0,"minimumMax":0,"maxQuantity":2000,"maxHeight":0,"wasteIncluded":true,"wasteMin":0,"wasteMax":0,"manual":false,"scope":"Tonte courante, par passage, terrain accessible.","source":"https://www.lentreprisepaysagiste.fr/articles/cout-entretien-jardin-aides-2026.html"},{"service":"Taille de haies","unit":"ml","min":4,"max":9,"minimumMin":0,"minimumMax":0,"maxQuantity":100,"maxHeight":2,"wasteIncluded":true,"wasteMin":0,"wasteMax":0,"manual":false,"scope":"Taille d’entretien d’une haie de moins de 2 m, par passage.","source":"https://www.lentreprisepaysagiste.fr/articles/cout-entretien-jardin-aides-2026.html"},{"service":"Débroussaillage","unit":"m2","min":0.35,"max":0.8,"minimumMin":0,"minimumMax":0,"maxQuantity":2000,"maxHeight":0,"wasteIncluded":true,"wasteMin":0,"wasteMax":0,"manual":false,"scope":"Débroussaillage courant en jardin accessible, sans végétation ligneuse dense.","source":"https://www.lentreprisepaysagiste.fr/articles/cout-entretien-jardin-aides-2026.html"},{"service":"Entretien annuel","unit":"heure","min":35,"max":55,"minimumMin":0,"minimumMax":0,"maxQuantity":0,"maxHeight":0,"wasteIncluded":false,"wasteMin":0,"wasteMax":0,"manual":true,"scope":"Repère horaire uniquement : un programme annuel nécessite une étude du jardin et de la fréquence.","source":"https://www.lentreprisepaysagiste.fr/articles/cout-entretien-jardin-aides-2026.html"},{"service":"Plantation","unit":"unite","min":15,"max":60,"minimumMin":0,"minimumMax":0,"maxQuantity":0,"maxHeight":0,"wasteIncluded":false,"wasteMin":0,"wasteMax":0,"manual":true,"scope":"Repère pour les arbustes seulement ; végétaux, format, sol et fournitures à vérifier avant chiffrage.","source":"https://annuaire-jardinier.fr/guide/prix-plantation-arbustes"},{"service":"Aménagement","unit":"forfait","min":0,"max":0,"minimumMin":0,"minimumMax":0,"maxQuantity":0,"maxHeight":0,"wasteIncluded":false,"wasteMin":0,"wasteMax":0,"manual":true,"scope":"Aucun forfait national universel : conception, matériaux et travaux à étudier.","source":""}]}'::jsonb);
ALTER TABLE public.contact_submissions ADD COLUMN caracteristiques jsonb, ADD COLUMN estimation jsonb;
ALTER TABLE public.contact_submissions ADD CONSTRAINT contact_caracteristiques_object CHECK (caracteristiques IS NULL OR jsonb_typeof(caracteristiques) = 'object'), ADD CONSTRAINT contact_estimation_object CHECK (estimation IS NULL OR jsonb_typeof(estimation) = 'object');
CREATE FUNCTION public.submit_quote_estimated(_id uuid, _nom text, _email text, _telephone text, _message text, _prestations text[], _prestation_confirmee text, _caracteristiques jsonb, _estimation jsonb)
RETURNS jsonb LANGUAGE plpgsql SET search_path = public AS $$
DECLARE existing_estimation jsonb;
BEGIN
 PERFORM pg_advisory_xact_lock(hashtextextended(lower(_email),0));
 SELECT estimation INTO existing_estimation FROM public.contact_submissions WHERE id = _id;
 IF FOUND THEN RETURN existing_estimation; END IF;
 PERFORM public.submit_quote(_id, _nom, _email, _telephone, _message, _prestations, _prestation_confirmee);
 UPDATE public.contact_submissions SET caracteristiques = _caracteristiques, estimation = _estimation WHERE id = _id;
 RETURN _estimation;
END $$;
REVOKE ALL ON FUNCTION public.submit_quote_estimated(uuid,text,text,text,text,text[],text,jsonb,jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_quote_estimated(uuid,text,text,text,text,text[],text,jsonb,jsonb) TO service_role;