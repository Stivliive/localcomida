-- 1. Crea primero el usuario en Supabase > Authentication > Users.
-- 2. Reemplaza el correo de abajo por el mismo correo y ejecuta una sola vez.
insert into public.profiles (user_id, restaurant_id, display_name, role)
select u.id, r.id, coalesce(nullif(u.raw_user_meta_data->>'display_name', ''), split_part(u.email, '@', 1)), 'owner'
from auth.users u
cross join public.restaurants r
where u.email = 'REEMPLAZA-POR-TU-CORREO'
  and r.slug = 'chizpas-y-sazon-criollo'
on conflict (user_id) do update
set restaurant_id = excluded.restaurant_id,
    display_name = excluded.display_name,
    role = 'owner';
