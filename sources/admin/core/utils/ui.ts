export const readOnlyFieldUI = {
  itemView: {
    fieldMode: 'read',
  },
  createView: {
    fieldMode: 'hidden',
  },
} as const;

export const hiddenFieldUI = {
  itemView: {
    fieldMode: 'hidden',
  },
  createView: {
    fieldMode: 'hidden',
  },
} as const;
