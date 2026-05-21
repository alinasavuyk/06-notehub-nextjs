import axios from "axios";
import type  { Note, NoteTag }  from "@/.next/types/note";

export interface NotesHttpResponseProps {
  notes: Note[];
  totalPages:number,
}
export interface CreateNotePayload {
  title: string;
  content: string;
  tag: NoteTag;
}
const API_URL = `https://notehub-public.goit.study/api/notes`;
const headers = {
  Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`
};

export const fetchNotes = async (page:number, search:string):Promise<NotesHttpResponseProps> => {
  const response = await axios.get<NotesHttpResponseProps>(API_URL, {
    params: {
            page,
            perPage:12,
            search
        }, 
         headers 
  });
  return response.data; 
};

export const createNote = async (newNote: CreateNotePayload): Promise<Note> => {
  const response = await axios.post<Note>(API_URL, newNote, { headers });
  return response.data;
};

export const deleteNote = async (id: string): Promise<Note> => {
  const response = await axios.delete<Note>(`${API_URL}/${id}`, { headers });
  return response.data;
};
export const fetchNotesById = async (id: string): Promise<Note> => {
  const response = await axios.get<Note>(`${API_URL}/${id}`, { headers });
  return response.data;
};
