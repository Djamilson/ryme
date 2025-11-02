import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Não autorizado" },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { action } = body

    const trade = await prisma.trade.findUnique({
      where: { id: params.id },
    })

    if (!trade) {
      return NextResponse.json(
        { error: "Troca não encontrada" },
        { status: 404 }
      )
    }

    const userId = session.user.id as string

    let updateData: any = {}

    if (action === "accept") {
      if (trade.receiverId !== userId) {
        return NextResponse.json(
          { error: "Não autorizado" },
          { status: 403 }
        )
      }
      updateData.status = "ACCEPTED"
    } else if (action === "reject") {
      if (trade.receiverId !== userId) {
        return NextResponse.json(
          { error: "Não autorizado" },
          { status: 403 }
        )
      }
      updateData.status = "REJECTED"
    } else if (action === "cancel") {
      if (trade.initiatorId !== userId) {
        return NextResponse.json(
          { error: "Não autorizado" },
          { status: 403 }
        )
      }
      updateData.status = "CANCELLED"
    } else if (action === "complete") {
      if (trade.initiatorId !== userId || trade.receiverId !== userId) {
        return NextResponse.json(
          { error: "Não autorizado" },
          { status: 403 }
        )
      }
      updateData.status = "COMPLETED"
      updateData.completedAt = new Date()
    }

    const updatedTrade = await prisma.trade.update({
      where: { id: params.id },
      data: updateData,
    })

    return NextResponse.json(updatedTrade)
  } catch (error) {
    console.error("Error updating trade:", error)
    return NextResponse.json(
      { error: "Erro ao atualizar troca" },
      { status: 500 }
    )
  }
}


