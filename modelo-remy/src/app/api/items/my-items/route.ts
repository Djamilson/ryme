import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Não autorizado" },
        { status: 401 }
      )
    }

    const items = await prisma.item.findMany({
      where: {
        userId: session.user.id as string,
      },
      include: {
        _count: {
          select: {
            favorites: true,
          },
        },
        category: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return NextResponse.json(items)
  } catch (error) {
    console.error("Error fetching user items:", error)
    return NextResponse.json(
      { error: "Erro ao buscar itens" },
      { status: 500 }
    )
  }
}


