import { userProfileReducer } from 'src/redux/userProfile/userProfileReducer';
import { SET_USER_PROFILE } from 'src/redux/userProfile/userProfileType';
import { UserProfile } from 'src/types/user';

const mockProfile: UserProfile = {
  profile: {
    id: 1,
    fullname: 'Test User',
    email: 'test@example.com',
    phone: null,
    username: 'testuser',
    state: 1,
    uid: 1,
    note: '',
    role: 'admin',
  },
  permission: {
    role: 'admin',
    permissions: [],
  },
};

describe('userProfileReducer', () => {
  it('returns null as initial state', () => {
    const result = userProfileReducer(undefined, { type: 'UNKNOWN' } as any);
    expect(result).toBeNull();
  });

  it('sets user profile on SET_USER_PROFILE', () => {
    const action = { type: SET_USER_PROFILE as typeof SET_USER_PROFILE, payload: mockProfile };
    const result = userProfileReducer(null, action);
    expect(result).toEqual(mockProfile);
  });

  it('replaces existing profile on SET_USER_PROFILE', () => {
    const newProfile: UserProfile = {
      ...mockProfile,
      profile: { ...mockProfile.profile, fullname: 'New Name' },
    };
    const action = { type: SET_USER_PROFILE as typeof SET_USER_PROFILE, payload: newProfile };
    const result = userProfileReducer(mockProfile, action);
    expect(result?.profile.fullname).toBe('New Name');
  });

  it('returns current state for unknown action', () => {
    const result = userProfileReducer(mockProfile, { type: 'UNKNOWN' } as any);
    expect(result).toEqual(mockProfile);
  });
});
