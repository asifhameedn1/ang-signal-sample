import { inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import {
  addEntity,
  removeEntity,
  setAllEntities,
  updateEntity,
  withEntities,
} from '@ngrx/signals/entities';
import { User } from '../models/user.model';
import { UserApiService } from '../services/user-api.service';
import { firstValueFrom } from 'rxjs';

export const UserStore = signalStore(
  { providedIn: 'root' },
  withState({ isLoading: false, error: null as string | null }),
  withEntities<User>(),
  withMethods((store, userService = inject(UserApiService)) => ({
    async loadUsers() {
      patchState(store, { isLoading: true, error: null });
      try {
        const users = await firstValueFrom(userService.getUsers());
        patchState(store, setAllEntities(users), { isLoading: false });
      } catch (err) {
        patchState(store, { isLoading: false, error: 'Failed to load users' });
      }
    },

    async addUser(user: Omit<User, 'id'>) {
      patchState(store, { isLoading: true, error: null });
      try {
        const newUser = await firstValueFrom(userService.addUser(user));
        patchState(store, addEntity(newUser), { isLoading: false });
      } catch (err) {
        patchState(store, { isLoading: false, error: 'Failed to add user' });
      }
    },

    async removeUser(id: string) {
      patchState(store, { isLoading: true, error: null });
      try {
        await firstValueFrom(userService.deleteUser(id));
        patchState(store, removeEntity(id), { isLoading: false });
      } catch (err) {
        patchState(store, { isLoading: false, error: 'Failed to remove user' });
      }
    },

    async updateUser(user: User) {
      patchState(store, { isLoading: true, error: null });
      try {
        const updatedUser = await firstValueFrom(userService.updateUser(user));
        patchState(store, updateEntity({ id: updatedUser.id, changes: updatedUser }), { isLoading: false });
      } catch (err) {
        patchState(store, { isLoading: false, error: 'Failed to update user' });
      }
    }
  }))
);
