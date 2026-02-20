export abstract class Entity<T> {
  public readonly _id: string;
  public readonly props: T;

  constructor(props: T, id?: string) {
    this._id = id ?? crypto.randomUUID();
    this.props = props;
  }

  get id() {
    return this._id;
  }

  toJSON(): Required<T & { id: string }> {
    return {
      id: this._id,
      ...this.props,
    } as Required<T & { id: string }>;
  }
}
