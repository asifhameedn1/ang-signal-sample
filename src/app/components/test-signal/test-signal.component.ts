import { Component, OnInit, inject } from '@angular/core';
import { UserStore } from '../../core/store/user.store';

@Component({
  selector: 'app-test-signal',
  templateUrl: './test-signal.component.html',
  styleUrls: ['./test-signal.component.scss'],
})
export class TestSignalComponent implements OnInit {
  // Inject the newly created UserStore
  readonly store = inject(UserStore);

  // Expose signals to template to avoid TS4111 index signature errors in Angular 16
  readonly entities = this.store['entities'];
  readonly isLoading = this.store.isLoading;
  readonly error = this.store.error;

  ngOnInit() {
    // Load users on component initialization
    this.store.loadUsers();
  }

  onAddUser() {
    this.store.addUser({
      name: 'New User ' + Math.floor(Math.random() * 100),
      email: 'newuser@example.com',
      isActive: true
    });
  }

  onToggleActive(user: any) {
    this.store.updateUser({
      ...user,
      isActive: !user.isActive
    });
  }

  onRemoveUser(id: string) {
    this.store.removeUser(id);
  }

  trackById(index: number, user: any): string {
    return user.id;
  }
}
