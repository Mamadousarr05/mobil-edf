export class File {
  constructor(
    public id?: string,
    public filename?: string,
    public fileOriginalname?: string,
    public path?: string,
    public linkedEntityType?: string,
    public linkedEntityId?: string,
    public uploadDate?: Date
  ) {}
}
