import { Entity } from '../../entity';

type StubProps = {
  prop1: string;
  prop2: number;
};

class StubEntity extends Entity<StubProps> {}

function uuidValidate(uuid: string): boolean {
  const regex =
    /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/i;
  return regex.test(uuid);
}

describe('Entity unit tests', () => {
  it('Should set props and id', () => {
    const props = { prop1: 'value1', prop2: 123 };
    const entity = new StubEntity(props);

    expect(entity.props).toEqual(props);
    expect(entity.id).not.toBeNull();
    expect(uuidValidate(entity.id)).toBeTruthy();
  });

  it('Should accept a valid UUID', () => {
    const props = { prop1: 'value1', prop2: 123 };
    const uuid = '07e7aae7-2880-4881-a0f8-8fee2af54227';
    const entity = new StubEntity(props, uuid);

    expect(entity.props).toEqual(props);
    expect(entity.id).toBe(uuid);
    expect(uuidValidate(entity.id)).toBeTruthy();
  });

  it('Should transform an entity into a JSON', () => {
    const props = { prop1: 'value1', prop2: 123 };
    const uuid = '07e7aae7-2880-4881-a0f8-8fee2af54227';
    const entity = new StubEntity(props, uuid);

    expect(entity.toJSON()).toStrictEqual({
      id: uuid,
      ...props,
    });
  });
});
