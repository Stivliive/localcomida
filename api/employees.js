import { createClient } from '@supabase/supabase-js'

const publicClient = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: false } })
const adminClient = () => createClient(process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false, autoRefreshToken: false } })

export default async function handler(req, res) {
  if (!['POST', 'DELETE'].includes(req.method)) return res.status(405).json({ error: 'Método no permitido' })
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '')
  if (!token) return res.status(401).json({ error: 'Inicia sesión' })
  const supabase = publicClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser(token)
  if (authError || !user) return res.status(401).json({ error: 'Sesión no válida' })
  const admin = adminClient()
  const { data: owner } = await admin.from('profiles').select('restaurant_id, role').eq('user_id', user.id).maybeSingle()
  if (!owner || owner.role !== 'owner') return res.status(403).json({ error: 'Solo el dueño puede administrar cuentas' })

  if (req.method === 'POST') {
    const { name, email, password, restaurantId } = req.body || {}
    if (!name?.trim() || !email?.trim() || !password || password.length < 8 || restaurantId !== owner.restaurant_id) return res.status(400).json({ error: 'Revisa nombre, correo y contraseña (mínimo 8 caracteres).' })
    const { data, error } = await admin.auth.admin.createUser({ email: email.trim(), password, email_confirm: true, user_metadata: { display_name: name.trim() } })
    if (error) return res.status(400).json({ error: error.message })
    const { error: profileError } = await admin.from('profiles').insert({ user_id: data.user.id, restaurant_id: owner.restaurant_id, display_name: name.trim(), role: 'employee' })
    if (profileError) { await admin.auth.admin.deleteUser(data.user.id); return res.status(500).json({ error: 'No se pudo asignar el acceso al local.' }) }
    return res.status(201).json({ account: { id: data.user.id, username: data.user.email, name: name.trim(), role: 'employee' } })
  }

  const userId = req.query?.id
  if (!userId || userId === user.id) return res.status(400).json({ error: 'Cuenta no válida' })
  const { data: target } = await admin.from('profiles').select('role, restaurant_id').eq('user_id', userId).maybeSingle()
  if (!target || target.role !== 'employee' || target.restaurant_id !== owner.restaurant_id) return res.status(404).json({ error: 'No se encontró esa cuenta de empleado' })
  const { error } = await admin.auth.admin.deleteUser(userId)
  if (error) return res.status(500).json({ error: 'No se pudo eliminar la cuenta' })
  return res.status(200).json({ ok: true })
}
