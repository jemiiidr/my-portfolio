import { NextResponse } from "next/server";
import type { ProjectComment } from "@/types/comment";

const globalForComments = globalThis as unknown as {
	projectComments?: ProjectComment[];
};

globalForComments.projectComments ??= [];

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url);
	const projectSlug = searchParams.get("projectSlug");

	const comments = globalForComments.projectComments ?? [];

	return NextResponse.json(
		projectSlug
			? comments.filter((comment) => comment.projectSlug === projectSlug)
			: comments,
	);
}

export async function POST(request: Request) {
	const body = await request.json();

	const newComment: ProjectComment = {
		id: crypto.randomUUID(),
		projectSlug: body.projectSlug,
		name: body.name?.trim() || "Anonymous User",
		message: body.message?.trim(),
		createdAt: new Date().toISOString(),
	};

	if (!newComment.projectSlug || !newComment.message) {
		return NextResponse.json(
			{ error: "Project slug and message are required." },
			{ status: 400 },
		);
	}

	globalForComments.projectComments = [
		newComment,
		...(globalForComments.projectComments ?? []),
	];

	return NextResponse.json(newComment);
}
