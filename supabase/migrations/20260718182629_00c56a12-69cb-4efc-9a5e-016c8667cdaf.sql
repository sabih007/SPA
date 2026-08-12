REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;

DROP POLICY IF EXISTS "Anyone submits leads" ON public.leads;

CREATE POLICY "Anon submits leads"
  ON public.leads
  FOR INSERT
  TO anon
  WITH CHECK (
    name IS NOT NULL AND length(btrim(name)) BETWEEN 1 AND 120
    AND email IS NOT NULL AND length(email) BETWEEN 3 AND 254 AND position('@' in email) > 1
  );

CREATE POLICY "Authenticated submits leads"
  ON public.leads
  FOR INSERT
  TO authenticated
  WITH CHECK (
    name IS NOT NULL AND length(btrim(name)) BETWEEN 1 AND 120
    AND email IS NOT NULL AND length(email) BETWEEN 3 AND 254 AND position('@' in email) > 1
  );