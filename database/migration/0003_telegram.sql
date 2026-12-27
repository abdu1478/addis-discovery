-- Lets the Telegram bot add and approve events. Run after 0002.
-- The bot uses the Supabase secret key, which acts as service_role. It cannot delete events.

grant select, insert, update on public.events to service_role;
