import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../shared/services/user.service';

@Component({
  selector: 'app-user-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-report.html',
  styleUrls: ['./user-report.css']
})
export class UserReport implements OnInit {

  users: any[] = [];
  allUsers: any[] = [];

  searchText: string = '';
  showActiveOnly: boolean = false;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  
  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (res) => {
        this.allUsers = (res || []).map((u: any) => ({
          ...u,
          isEditing: false,
          tempEmail: u.email
        }));
        this.applyFilters();
      },
      error: (err) => {
        console.error('API ERROR:', err);
        this.users = [];
      }
    });
  }

  
  applyFilters() {
    const text = this.searchText.toLowerCase().trim();

    this.users = this.allUsers.filter(user => {

      const statusMatch = this.showActiveOnly
        ? user.status === 'Active'
        : user.status === 'Inactive';

      const searchMatch =
        !text ||
        user.fullName?.toLowerCase().includes(text) ||
        user.email?.toLowerCase().includes(text) ||
        user.role?.toLowerCase().includes(text);

      return statusMatch && searchMatch;
    });
  }

  onSearch() {
    this.applyFilters();
  }

  filterByStatus() {
    this.applyFilters();
  }

  
  editUser(user: any) {
    user.isEditing = true;
    user.tempEmail = user.email;
  }

  
  saveUser(user: any) {
    this.userService.updateEmail(user.id, user.tempEmail).subscribe({
      next: () => {
        user.email = user.tempEmail;
        user.isEditing = false;
        alert('Email updated successfully');
      },
      error: (err) => {
        console.error(err);
        alert('Failed to update email');
      }
    });
  }

  cancelEdit(user: any) {
    user.tempEmail = user.email;
    user.isEditing = false;
  }

  
  deleteUser(user: any) {
    if (!confirm(`Are you sure you want to delete ${user.fullName}?`)) return;

    this.userService.deleteUser(user.id).subscribe({
      next: () => {
        this.allUsers = this.allUsers.filter(u => u.id !== user.id);
        this.applyFilters();
        alert('User deleted successfully');
      },
      error: (err) => {
        console.error(err);
        alert('Failed to delete user');
      }
    });
  }

  
  viewUser(user: any) {
    alert(
      `User Details\n\n` +
      `Name: ${user.fullName}\n` +
      `Email: ${user.email}\n` +
      `Role: ${user.role}\n` +
      `Status: ${user.status}\n` +
      `Created: ${user.createdAt}`
    );
  }
}
