CREATE TABLE public.assistant_usage (
 bucket text PRIMARY KEY,
 questions integer NOT NULL DEFAULT 0 CHECK (questions >= 0),
 expires_at timestamptz NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.assistant_usage TO service_role;
ALTER TABLE public.assistant_usage ENABLE ROW LEVEL SECURITY;
CREATE INDEX assistant_usage_expiry_idx ON public.assistant_usage(expires_at);
CREATE FUNCTION public.claim_assistant_question(_fingerprint text) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE minute_key text; day_key text; site_key text; cutoff timestamptz; minute_count integer; day_count integer; site_count integer;
BEGIN
 IF _fingerprint !~ '^[a-f0-9]{64}$' THEN RETURN false; END IF;
 PERFORM pg_advisory_xact_lock(9183462);
 DELETE FROM public.assistant_usage WHERE expires_at < now();
 minute_key := 'minute:' || to_char(now() AT TIME ZONE 'UTC','YYYYMMDDHH24MI') || ':' || _fingerprint;
 day_key := 'day:' || to_char(now() AT TIME ZONE 'UTC','YYYYMMDD') || ':' || _fingerprint;
 site_key := 'site:' || to_char(now() AT TIME ZONE 'UTC','YYYYMMDD');
 cutoff := date_trunc('day', now() AT TIME ZONE 'UTC') AT TIME ZONE 'UTC' + interval '1 day';
 SELECT coalesce((SELECT questions FROM public.assistant_usage WHERE bucket = minute_key),0), coalesce((SELECT questions FROM public.assistant_usage WHERE bucket = day_key),0), coalesce((SELECT questions FROM public.assistant_usage WHERE bucket = site_key),0) INTO minute_count, day_count, site_count;
 IF minute_count >= 5 OR day_count >= 30 OR site_count >= 100 THEN RETURN false; END IF;
 INSERT INTO public.assistant_usage(bucket, questions, expires_at) VALUES (minute_key,1,now()+interval '2 minutes'),(day_key,1,cutoff),(site_key,1,cutoff)
 ON CONFLICT(bucket) DO UPDATE SET questions = assistant_usage.questions + 1, updated_at = now();
 RETURN true;
END $$;
REVOKE ALL ON FUNCTION public.claim_assistant_question(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_assistant_question(text) TO service_role;