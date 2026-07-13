import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import { createClient } from '@/lib/supabase/server'

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const division = searchParams.get('division')
  const doc_type = searchParams.get('doc_type')
  const status = searchParams.get('status') ?? 'active'

  const supabase = createClient()
  let query = supabase.from('documents').select('*').eq('status', status)
  if (division) query = query.eq('division', division)
  if (doc_type) query = query.eq('doc_type', doc_type)

  const { data, error } = await query.order('updated_at', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data })
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const supabase = createClient()
  const { data, error } = await supabase
    .from('documents')
    .insert({ ...body, owner_id: (session.user as { id: string }).id })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data }, { status: 201 })
}
