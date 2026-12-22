create table public.language_studio_daily120_state (
 user_id uuid not null references auth.users(id) on delete cascade,
 field text not null,
 value jsonb not null,
 changed_at bigint not null check (changed_at >= 0),
 event_id uuid not null,
 primary key (user_id,field),
 constraint daily120_valid_field check (
   (field = 'day' and jsonb_typeof(value)='number' and value::text ~ '^([1-9]|[1-9][0-9]|1[01][0-9]|120)$') or
   (field = 'mode' and value in ('"both"'::jsonb,'"en"'::jsonb,'"vi"'::jsonb)) or
   (field = 'speed' and value in ('0.6'::jsonb,'0.7'::jsonb,'0.8'::jsonb,'0.9'::jsonb,'1'::jsonb)) or
   (field = 'loop' and jsonb_typeof(value)='boolean') or
   (field ~ '^check:([1-9]|[1-9][0-9]|1[01][0-9]|120):[0-2]$' and jsonb_typeof(value)='boolean')
 )
);
alter table public.language_studio_daily120_state enable row level security;
revoke all on public.language_studio_daily120_state from public, anon, authenticated;
grant select, insert, update on public.language_studio_daily120_state to authenticated;
create policy daily120_read on public.language_studio_daily120_state for select to authenticated using ((select auth.uid())=user_id);
create policy daily120_insert on public.language_studio_daily120_state for insert to authenticated with check ((select auth.uid())=user_id);
create policy daily120_update on public.language_studio_daily120_state for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create function public.language_studio_daily120_keep_latest() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if new.user_id <> old.user_id or new.field <> old.field then raise exception 'Cannot change ownership or field'; end if;
 if (new.changed_at,new.event_id) <= (old.changed_at,old.event_id) then return old; end if;
 return new;
end;
$$;
revoke all on function public.language_studio_daily120_keep_latest() from public, anon, authenticated;
create trigger daily120_keep_latest before update on public.language_studio_daily120_state for each row execute function public.language_studio_daily120_keep_latest();