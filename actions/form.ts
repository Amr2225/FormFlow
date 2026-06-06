'use server'

import prisma from "@/lib/prisma"
import { formSchema, FormSchemaType } from "@/schemas/form"
import { currentUser } from "@clerk/nextjs/server"
import { prettifyError } from "zod"

class UserNotFoundErorr extends Error { }

export async function getFormStats() {
    const user = await currentUser()

    if (!user) throw new UserNotFoundErorr()
    const stats = await prisma.form.aggregate({
        where: {
            userId: user.id
        },
        _sum: {
            visits: true,
            submissions: true
        }
    })

    const visits = stats._sum?.visits ?? 0
    const submissions = stats._sum?.submissions ?? 0

    let submissionRate = 0
    if (visits > 0) submissionRate = (submissions / visits) * 100

    const bounceRate = 100 - submissionRate

    return {
        visits,
        submissions,
        submissionRate,
        bounceRate
    }
}

export async function createForm(data: FormSchemaType) {
    const user = await currentUser()
    if (!user) throw new UserNotFoundErorr()

    const validData = formSchema.safeParse(data)
    if (!validData.success) throw new Error(prettifyError(validData.error) ?? "Invalid form data")


    const form = await prisma.form.create({
        data: {
            userId: user.id,
            name: validData.data.name,
            description: validData.data.description,
            content: [],
        }
    })

    if (!form) throw new Error("Something went wrong while creating the form")

    return form.id
}

export async function getForms() {
    const user = await currentUser()
    if (!user) throw new UserNotFoundErorr()

    return await prisma.form.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'desc' } })
}