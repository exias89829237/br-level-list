import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth/next'
import { authOptions } from './auth/[...nextauth]'
import { prisma } from '../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const session = await getServerSession(req, res, authOptions)

  if (req.method === 'GET') {
    const levels = await prisma.level.findMany({ orderBy: { createdAt: 'desc' } })
    return res.status(200).json(levels)
  }

  if (req.method === 'POST') {
    if (!session || !(session as any).user || !(session as any).user.login) {
      return res.status(401).json({ error: 'Not authenticated' })
    }

    const admin = process.env.NEXT_PUBLIC_ADMIN_GITHUB_USERNAME || ''
    const login = (session as any).user.login
    if (login !== admin) {
      return res.status(403).json({ error: 'Forbidden: not admin' })
    }

    const { name, difficulty, description } = req.body
    if (!name || !difficulty) return res.status(400).json({ error: 'Missing fields' })

    const level = await prisma.level.create({
      data: {
        name,
        difficulty,
        description,
        createdBy: login,
      },
    })

    return res.status(201).json(level)
  }

  res.setHeader('Allow', 'GET,POST')
  res.status(405).end('Method Not Allowed')
}
