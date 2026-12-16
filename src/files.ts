// SPDX-License-Identifier: AGPL-3.0-only
// File transfer is a separate connection to the screen (the host admits it as its own session kind) and its wire
// format is still to be written down for this host. The session only gates it (capabilities.file) and hands the
// page a transport when the page supplies one, so the format can land without touching the session.

export interface RemoteFileEntry { name: string; directory: boolean; size: number; modified: number }
export interface TransferProgress { name: string; done: number; total: number }

export interface FileTransport {
  list(path: string): Promise<RemoteFileEntry[]>;
  download(path: string, onProgress?: (p: TransferProgress) => void): Promise<Blob>;
  upload(path: string, file: Blob, name: string, onProgress?: (p: TransferProgress) => void): Promise<void>;
  close(): void;
}

/** What a page gets when it asks for files and the session does not allow them. */
export class FilesNotAllowed extends Error { constructor() { super('file transfer is not allowed in this session'); this.name = 'FilesNotAllowed'; } }
