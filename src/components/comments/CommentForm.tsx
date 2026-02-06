import React, { useState, useRef, useEffect } from "react";

interface CommentFormProps {
	onSubmit: (content: string) => void;
	onCancel?: () => void;
	initialValue?: string;
	placeholder?: string;
	submitLabel?: string;
	autoFocus?: boolean;
}

const CommentForm: React.FC<CommentFormProps> = ({
	onSubmit,
	onCancel,
	initialValue = "",
	placeholder = "Write a comment...",
	submitLabel = "Comment",
	autoFocus = false,
}) => {
	const [content, setContent] = useState(initialValue);
	const textareaRef = useRef<HTMLTextAreaElement>(null);

	useEffect(() => {
		if (autoFocus && textareaRef.current) {
			textareaRef.current.focus();
		}
	}, [autoFocus]);

	// Auto-resize textarea
	useEffect(() => {
		if (textareaRef.current) {
			textareaRef.current.style.height = "auto";
			textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
		}
	}, [content]);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();

		if (content.trim()) {
			onSubmit(content.trim());
			setContent("");
		}
	};

	const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
		// Submit on Ctrl+Enter or Cmd+Enter
		if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
			e.preventDefault();
			if (content.trim()) {
				onSubmit(content.trim());
				setContent("");
			}
		}
	};

	return (
		<form className="comment-form" onSubmit={handleSubmit}>
			<div className="comment-form__field">
				<label
					htmlFor="comment-textarea"
					className="comment-form__label visually-hidden">
					{placeholder}
				</label>
				<textarea
					ref={textareaRef}
					id="comment-textarea"
					className="comment-form__textarea"
					value={content}
					onChange={(e) => setContent(e.target.value)}
					onKeyDown={handleKeyDown}
					placeholder={placeholder}
					rows={1}
					aria-label={placeholder}
					required
				/>
			</div>

			<div className="comment-form__actions">
				<button
					type="submit"
					className="comment-form__submit"
					disabled={!content.trim()}
					aria-label={submitLabel}>
					{submitLabel}
				</button>

				{onCancel && (
					<button
						type="button"
						className="comment-form__cancel"
						onClick={() => {
							setContent("");
							onCancel();
						}}
						aria-label="Cancel">
						Cancel
					</button>
				)}

				<span
					className="comment-form__hint"
					aria-label="Keyboard shortcut">
					Ctrl+Enter to submit
				</span>
			</div>
		</form>
	);
};

export default CommentForm;
