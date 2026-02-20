import { UserDataBuilder } from '../../../../../users/domain/testing/helpers/user-data-builder';
import { UserEntity, UserProps } from '../../user.entity';

describe('UserEntity unit tests', () => {
  let props: UserProps;
  let sut: UserEntity;

  beforeEach(() => {
    props = UserDataBuilder();
    sut = new UserEntity(props);
  });

  it('Should create a user entity with correct props', () => {
    expect(sut).toBeDefined();
    expect(sut.props.name).toBe(props.name);
    expect(sut.props.email).toBe(props.email);
    expect(sut.props.password).toBe(props.password);
    expect(sut.props.createdAt).toBeInstanceOf(Date);
  });

  it('Should get user name using getter', () => {
    expect(sut.name).toBeDefined();
    expect(sut.name).toBe(props.name);
    expect(typeof sut.name).toBe('string');
  });

  it('Should get user email using getter', () => {
    expect(sut.email).toBeDefined();
    expect(sut.email).toBe(props.email);
    expect(typeof sut.email).toBe('string');
  });

  it('Should get user password using getter', () => {
    expect(sut.password).toBeDefined();
    expect(sut.password).toBe(props.password);
    expect(typeof sut.password).toBe('string');
  });

  it('Should get user createdAt using getter', () => {
    expect(sut.createdAt).toBeDefined();
    expect(sut.createdAt).toBeInstanceOf(Date);
  });

  it('Should update user name', () => {
    const newName = 'Updated Name';
    sut.updateName(newName);
    expect(sut.name).toBe(newName);
  });

  it('Should update user password', () => {
    const newPassword = 'Updated Password';
    sut.updatePassword(newPassword);
    expect(sut.password).toBe(newPassword);
  });
});
