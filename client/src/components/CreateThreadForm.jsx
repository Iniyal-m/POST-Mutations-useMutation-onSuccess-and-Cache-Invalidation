import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createThread } from "../services/threads.service";

export default function CreateThreadForm() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // Query cache-ஐ access பண்ணுவதற்காக
  const queryClient = useQueryClient();

  // POST mutation
  const mutation = useMutation({
    // IMPORTANT: createThread() இல்லை
    // function reference மட்டும் pass பண்ணணும்
    mutationFn: createThread,

    // POST successful ஆன பிறகு
    onSuccess: () => {
      // ["threads"] query-ஐ stale ஆக்கி refetch பண்ணும்
      queryClient.invalidateQueries({
        queryKey: ["threads"],
      });

      // Form reset
      setTitle("");
      setBody("");
    },
  });

  function handleSubmit(e) {
    e.preventDefault();

    // Form data-வை POST mutation-க்கு அனுப்பும்
    mutation.mutate({ title, body });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      />

      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="What's on your mind?"
      />

      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Posting…" : "Post thread"}
      </button>

      {mutation.isError && (
        <p className="err">{mutation.error.message}</p>
      )}
    </form>
  );
}