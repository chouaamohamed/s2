'use server'

import { db } from '@/db'
import { tasksTable } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

export async function getPosts() {
    return await db.select().from(tasksTable)
}

export async function getPost(id: number) { }

export async function createPost(form: FormData) { }

export async function editPost(form: FormData) { }

export async function deletePost(id: number) { }