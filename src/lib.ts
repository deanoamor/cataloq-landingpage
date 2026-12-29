/* File di public/ tidak otomatis mendapat basePath, jadi ditambahkan di sini. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const bgImage = (path: string) => ({ backgroundImage: `url(${asset(path)})` });
