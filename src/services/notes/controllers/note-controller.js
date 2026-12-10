// import { nanoid } from 'nanoid';
// import notes from '../notes.js';

// export const createNote = (req, res, next) => {
//   const { title = 'untitled', tags, body } = req.body;
//   const id = nanoid(16);
//   const createdAt = new Date().toISOString();
//   const updatedAt = createdAt;

//   const newNote = { title, tags, body, id, createdAt, updatedAt };
//   notes.push(newNote);

//   const isSuccess = notes.filter((note) => note.id === id).length > 0;

//   if (isSuccess) {
//     return res.status(201).json({
//       status: 'success',
//       message: 'Catatan berhasil ditambahkan',
//       data: { noteId: id },
//     });
//   }

//   return res.status(500).json({
//     status: 'fail',
//     message: 'Catatan gagal ditambahkan',
//   });
// };

// export const getNotes = (req, res) => {
//   return res.json({
//     status: 'success',
//     data: { notes },
//   });
// };

// export const getNoteById = (req, res) => {
//   const { id } = req.params;
//   const note = notes.find((n) => n.id === id);

//   if (note) {
//     return res.json({
//       status: 'success',
//       data: { note },
//     });
//   }

//   return res.status(404).json({
//     status: 'fail',
//     message: 'data tidak ditemukan',
//   });
// };

// export const editNoteById = (req, res) => {
//   const { id } = req.params;
//   const { title, tags, body } = req.body;

//   const updatedAt = new Date().toISOString();
//   const index = notes.findIndex((n) => n.id === id);

//   if (index !== -1) {
//     notes[index] = { ...notes[index], title, tags, body, updatedAt };
//     return res.json({
//       status: 'success',
//       message: 'Catatan berhasil diperbarui',
//       data: { notes: notes[index] },
//     });
//   }

//   return res.status(404).json({
//     status: 'fail',
//     message: 'Gagal memperbarui catatan, id catatan tidak ditemukan',
//   });
// };

// export const deleteNoteById = (req, res) => {
//   const { id } = req.params;
//   const index = notes.findIndex((n) => n.id === id);

//   if (index !== -1) {
//     notes.splice(index, 1);
//     return res.json({
//       status: 'success',
//       message: 'Catatan berhasil dihapus',
//     });
//   }

//   return res.status(404).json({
//     status: 'fail',
//     message: 'Catatan gagal dihapus, Id catatan tidak ditemukan',
//   });
// };

import { InvariantError, NotFoundError } from '../../../exceptions/index.js';
import AuthorizationError from '../../../exceptions/authorization-error.js';
import response from '../../../utils/response.js';
import noteRepositories from '../repositories/note-repositories.js';

export const createNote = async (req, res, next) => {
  const { title, body, tags } = req.validated;
  const { id: owner } = req.user;

  const note = await noteRepositories.createNote({
    title,
    body,
    tags,
    owner,
  });

  if (!note) {
    return next(new InvariantError('Catatan gagal ditambahkan'));
  }

  return response(res, 201, 'Catatan berhasil ditambahkan', {
    noteId: note.id,
  });
};

export const getNotes = async (req, res) => {
  const { id: owner } = req.user;
  const notes = await noteRepositories.getNotes(owner);
  return response(res, 200, 'Catatan sukses ditampilkan', {
    notes,
  });
};

export const getNoteById = async (req, res, next) => {
  const { id } = req.params;
  const { id: owner } = req.user;

  const isOwner = await noteRepositories.verifyNoteAccess(id, owner);

  if (!isOwner) {
    return next(
      new AuthorizationError('Anda tidak berhak mengakses resource ini'),
    );
  }

  const note = await noteRepositories.getNoteById(id);

  if (!note) {
    return next(new NotFoundError('Catatan tidak ditemukan'));
  }

  return response(res, 200, 'Catatan sukses ditampilkan', {
    note,
  });
};

export const editNote = async (req, res, next) => {
  const { id } = req.params;
  const { title, body, tags } = req.validated;

  const { id: owner } = req.user;

  const isOwner = await noteRepositories.verifyNoteAccess(id, owner);

  if (!isOwner) {
    return next(
      new AuthorizationError('Anda tidak berhak mengakses resource ini'),
    );
  }

  const note = await noteRepositories.editNote({
    id,
    title,
    body,
    tags,
  });

  if (!note) {
    return next(new NotFoundError('Catatan tidak ditemukan'));
  }

  return response(res, 200, 'Catatan berhasil diperbarui', note);
};

export const deleteNote = async (req, res, next) => {
  const { id } = req.params;

  const { id: owner } = req.user;

  const isOwner = await noteRepositories.verifyNoteOwner(id, owner);

  if (!isOwner) {
    return next(
      new AuthorizationError('Anda tidak berhak mengakses resource ini'),
    );
  }

  const deletedNote = await noteRepositories.deleteNoteById(id);

  if (!deletedNote) {
    return next(new NotFoundError('Catatan tidak ditemukan'));
  }

  return response(res, 200, 'Catatan berhasil dihapus', deletedNote);
};
