export const mapDBToModel = ({ created_at, updated_at, ...note }) => ({
  ...note,
  createdAt: created_at,
  updatedAt: updated_at,
});
