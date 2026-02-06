import React, { useState } from "react";
import type {
	Comment,
	CreateCommentInput,
	UpdateCommentInput,
} from "../../types";
import CommentItem from "./CommentItem";
import CommentForm from "./CommentForm";

interface CommentsListProps {
	comments: Comment[];
	onCreateComment: (input: CreateCommentInput) => void;
	onUpdateComment: (input: UpdateCommentInput) => void;
	onDeleteComment: (commentId: string) => void;
	context?: {
		touchpointName: string;
		placeName?: string;
	};
}

const CommentsList: React.FC<CommentsListProps> = ({
	comments,
	onCreateComment,
	onUpdateComment,
	onDeleteComment,
	context,
}) => {
	const [replyTo, setReplyTo] = useState<string | null>(null);

	const handleSubmit = (content: string, parentId?: string) => {
		onCreateComment({
			schematicId: 11,
			touchpointId: context ? 421 : undefined,
			placeId: context ? 2101 : undefined,
			content,
			parentId,
		});
		setReplyTo(null);
	};

	return (
		<section className="comments-list" aria-label="Comments section">
			<header className="comments-list__header">
				<h2 className="comments-list__title">Comments</h2>
				{context && (
					<p
						className="comments-list__context"
						aria-label="Comment context">
						{context.touchpointName}
						{context.placeName && ` › ${context.placeName}`}
					</p>
				)}
			</header>

			{comments.length === 0 && !context && (
				<div className="comments-list__empty">
					<p className="comments-list__empty-message">
						Select a campaign placement to view and add comments
					</p>
				</div>
			)}

			{comments.length === 0 && context && (
				<div className="comments-list__empty">
					<p className="comments-list__empty-message">
						No comments yet. Be the first to comment!
					</p>
				</div>
			)}

			{comments.length > 0 && (
				<ul className="comments-list__items">
					{comments.map((comment) => (
						<li key={comment.id} className="comments-list__item">
							<CommentItem
								comment={comment}
								onUpdate={onUpdateComment}
								onDelete={onDeleteComment}
								onReply={(commentId) => setReplyTo(commentId)}
								onCancelReply={() => setReplyTo(null)}
								isReplying={replyTo === comment.id}
								onSubmitReply={(content) =>
									handleSubmit(content, comment.id)
								}
							/>
						</li>
					))}
				</ul>
			)}

			{context && (
				<div className="comments-list__form-wrapper">
					<CommentForm
						onSubmit={(content) => handleSubmit(content)}
						placeholder="Add a comment..."
						autoFocus={false}
					/>
				</div>
			)}
		</section>
	);
};

export default CommentsList;
