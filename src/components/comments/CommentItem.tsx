import React, { useState } from "react";
import type { Comment, UpdateCommentInput } from "../../types";
// import { formatRelativeTime } from "../../utils/dateHelpers";
import { currentUser } from "../../data/mockData";
import CommentForm from "./CommentForm";

interface CommentItemProps {
	comment: Comment;
	onUpdate: (input: UpdateCommentInput) => void;
	onDelete: (commentId: string) => void;
	onReply: (commentId: string) => void;
	onCancelReply: () => void;
	isReplying: boolean;
	onSubmitReply: (content: string) => void;
	depth?: number;
}

const CommentItem: React.FC<CommentItemProps> = ({
	comment,
	onUpdate,
	onDelete,
	onReply,
	onCancelReply,
	isReplying,
	onSubmitReply,
	depth = 0,
}) => {
	const [isEditing, setIsEditing] = useState(false);
	const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
	const isAuthor = comment.author.id === currentUser.id;
	const maxDepth = 3;

	const handleUpdate = (content: string) => {
		onUpdate({ id: comment.id, content });
		setIsEditing(false);
	};

	const handleDelete = () => {
		onDelete(comment.id);
		setShowDeleteConfirm(false);
	};

	return (
		<article
			className={`comment comment--depth-${Math.min(depth, maxDepth)}`}>
			<div className="comment__avatar" aria-hidden="true">
				{comment.author.avatar}
			</div>

			<div className="comment__content">
				<header className="comment__header">
					<h3 className="comment__author">{comment.author.name}</h3>
					<time
						className="comment__time"
						dateTime={comment.createdAt}
						title={new Date(comment.createdAt).toLocaleString()}>
						{/* {formatRelativeTime(comment.createdAt)} */}
					</time>
					{comment.updatedAt !== comment.createdAt && (
						<span
							className="comment__edited"
							aria-label="Comment was edited">
							(edited)
						</span>
					)}
				</header>

				{isEditing ? (
					<div className="comment__edit-form">
						<CommentForm
							onSubmit={handleUpdate}
							onCancel={() => setIsEditing(false)}
							initialValue={comment.content}
							placeholder="Edit your comment..."
							submitLabel="Save"
							autoFocus={true}
						/>
					</div>
				) : (
					<>
						<p className="comment__text">{comment.content}</p>

						<footer className="comment__actions">
							{depth < maxDepth && (
								<button
									type="button"
									className="comment__action-btn"
									onClick={() =>
										isReplying
											? onCancelReply()
											: onReply(comment.id)
									}
									aria-label={
										isReplying
											? "Cancel reply"
											: "Reply to comment"
									}>
									{isReplying ? "Cancel" : "Reply"}
								</button>
							)}

							{isAuthor && (
								<>
									<button
										type="button"
										className="comment__action-btn"
										onClick={() => setIsEditing(true)}
										aria-label="Edit comment">
										Edit
									</button>

									{showDeleteConfirm ? (
										<span className="comment__delete-confirm">
											<button
												type="button"
												className="comment__action-btn comment__action-btn--danger"
												onClick={handleDelete}
												aria-label="Confirm delete">
												Confirm Delete
											</button>
											<button
												type="button"
												className="comment__action-btn"
												onClick={() =>
													setShowDeleteConfirm(false)
												}
												aria-label="Cancel delete">
												Cancel
											</button>
										</span>
									) : (
										<button
											type="button"
											className="comment__action-btn comment__action-btn--danger"
											onClick={() =>
												setShowDeleteConfirm(true)
											}
											aria-label="Delete comment">
											Delete
										</button>
									)}
								</>
							)}
						</footer>
					</>
				)}

				{isReplying && (
					<div className="comment__reply-form">
						<CommentForm
							onSubmit={onSubmitReply}
							onCancel={onCancelReply}
							placeholder={`Reply to ${comment.author.name}...`}
							submitLabel="Reply"
							autoFocus={true}
						/>
					</div>
				)}

				{comment.replies && comment.replies.length > 0 && (
					<ul className="comment__replies">
						{comment.replies.map((reply) => (
							<li key={reply.id} className="comment__reply-item">
								<CommentItem
									comment={reply}
									onUpdate={onUpdate}
									onDelete={onDelete}
									onReply={onReply}
									onCancelReply={onCancelReply}
									isReplying={isReplying}
									onSubmitReply={onSubmitReply}
									depth={depth + 1}
								/>
							</li>
						))}
					</ul>
				)}
			</div>
		</article>
	);
};

export default CommentItem;
