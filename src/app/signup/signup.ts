import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../auth';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule, FormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {
  signupForm: FormGroup;
  errorMessage = '';
  successMessage = '';
  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';
  mockUsers: User[];

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.mockUsers = this.auth.getMockUsers();
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ mismatch: true });
      return { mismatch: true };
    }
    return null;
  }

  onSubmit() {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.signupForm.valid) {
      const user: User = {
        name: this.signupForm.value.name,
        email: this.signupForm.value.email,
        password: this.signupForm.value.password
      };

      const success = this.auth.signup(user);

      if (success) {
        this.showToastNotification(`✅ Account created successfully! Welcome ${user.name}!`, 'success');
        this.successMessage = `Account created for ${user.name}. Redirecting to login...`;

        this.signupForm.reset();
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      } else {
        this.showToastNotification('❌ This email is already registered. Please use a different email.', 'error');
        this.errorMessage = 'Email already exists. Please use a different email.';
        this.signupForm.get('email')?.reset();
      }
    } else {
      this.showToastNotification('⚠️ Please fill in all fields correctly.', 'error');
      this.errorMessage = 'Please fill in all fields correctly.';
    }
  }

  private showToastNotification(message: string, type: 'success' | 'error') {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;

    // Auto hide after 5 seconds
    setTimeout(() => {
      this.showToast = false;
    }, 5000);
  }

  closeToast() {
    this.showToast = false;
  }
}
