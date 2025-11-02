import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const itemSchema = z.object({
  title: z.string().min(3, "Título deve ter pelo menos 3 caracteres"),
  description: z.string().min(10, "Descrição deve ter pelo menos 10 caracteres"),
  price: z.number().nullable(),
  categoryId: z.string(),
  condition: z.enum(["NOVO", "SEMI_NOVO", "USADO", "USADO_COM_DEFEITO"]),
  location: z.string().min(3, "Localização é obrigatória"),
  images: z.array(z.string()).min(1, "Pelo menos uma imagem é obrigatória"),
})

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const categoryId = searchParams.get("categoryId")
    const status = searchParams.get("status") || "ACTIVE"

    const items = await prisma.item.findMany({
      where: {
        ...(categoryId && { categoryId }),
        status: status as any,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
            rating: true,
            reviewCount: true,
          },
        },
        category: true,
        _count: {
          select: {
            favorites: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 50,
    })

    return NextResponse.json(items)
  } catch (error) {
    console.error("Error fetching items:", error)
    return NextResponse.json(
      { error: "Erro ao buscar itens" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Não autorizado" },
        { status: 401 }
      )
    }

    const body = await request.json()
    const validatedData = itemSchema.parse({
      ...body,
      price: body.price ? parseFloat(body.price) : null,
    })

    const item = await prisma.item.create({
      data: {
        ...validatedData,
        userId: session.user.id as string,
        status: "ACTIVE",
        availableForTrade: true,
      },
      include: {
        user: true,
        category: true,
      },
    })

    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Dados inválidos", details: error.errors },
        { status: 400 }
      )
    }

    console.error("Error creating item:", error)
    return NextResponse.json(
      { error: "Erro ao criar item" },
      { status: 500 }
    )
  }
}


