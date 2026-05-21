"use client";

import css from './App.module.css'
import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination'
import NoteList from '@/components/NoteList/NoteList';
import Loading from '@/components/Loading/Loading';
import {Error, SearchError} from '@/components/Error/Error';
import Modal from '@/components/Modal/Modal'
import {fetchNotes} from '@/lib/api'
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { useState } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import { ToastContainer} from 'react-toastify';
import NoteForm from '@/components/NoteForm/NoteForm';

function NotesClient() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [page, setPage]=useState(1)
  const [search, setSearch] = useState('');

  const { data, isLoading, isError }=useQuery({
  queryKey:[`notes`, page, search],
  queryFn:() =>fetchNotes(page, search),
  placeholderData: keepPreviousData,
  })
 
  const notes=data?.notes ?? []
  const totalPages = data?.totalPages ?? 0;

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handlePageClick = (selectedItem: { selected: number }) => {
  setPage(selectedItem.selected + 1);
  };

  const updateSearch = useDebouncedCallback(
  (value:string) => { 
  setSearch(value)
  setPage(1)},
  300);

  const noResults = !isLoading && !isError && search && notes.length === 0;
  
  return (
    <div className={css.app}>
    <header className={css.toolbar}>
    <SearchBox onSearch={updateSearch} />
    {totalPages > 1 && (
    <Pagination page={page} onPageChange={handlePageClick}  totalPages={totalPages}/>
    )}
    <button className={css.button} onClick={openModal}>Create note +</button>
    </header>
    <main>
    {isLoading && <Loading/>}
    {isError && <Error/>}
    {noResults && <SearchError search={search}/>}
    {notes.length > 0 && <NoteList notes={notes} />}
    {isModalOpen && (
          <Modal onClose={closeModal}>
            <NoteForm onClose={closeModal} />
          </Modal>
        )}
    </main>
    <ToastContainer autoClose={2000}/>
    </div>
    )}

export default NotesClient
