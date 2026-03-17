import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage = '';
  successMessage = '';

  constructor(private fb: FormBuilder, private router: Router, private auth: AuthService) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  login() {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      const success = this.auth.login(email, password);

      if (success) {
        this.successMessage = 'Login Successful ✅';
        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 1000);
      } else {
        this.errorMessage = 'Invalid Email or Password ❌. Please check your credentials.';
        this.loginForm.reset();
      }
    } else {
      this.errorMessage = 'Please fill in all required fields correctly.';
    }
  }

  // Test credentials hint
  getTestCredentials() {
    return [
      { email: 'john@example.com', password: 'password1' },
      { email: 'jane@example.com', password: 'password2' }
    ];
  }
}
