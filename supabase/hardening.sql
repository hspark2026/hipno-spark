-- Production hardening applied after the initial order table migration.
-- Keep direct client access denied; the server-only role bypasses RLS.
do $$
begin
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='hipno_orders' and policyname='No direct client access') then
    create policy "No direct client access" on public.hipno_orders as restrictive for all to anon, authenticated using (false) with check (false);
  end if;
  if to_regprocedure('public.rls_auto_enable()') is not null then
    revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
  end if;
end $$;
