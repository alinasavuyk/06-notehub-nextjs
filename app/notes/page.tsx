

import NotesClient  from "@/app/notes/Notes.client";

const Notes = async () => {
  return (
    <section>
      <h1>Notes List</h1>
          <NotesClient  />
    </section>
  );
}

export default Notes;
