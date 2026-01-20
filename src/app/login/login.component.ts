import { Component, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  error?: string;
  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

 

  onSubmit(): void {
    console.log('Login attempt');
    this.submitted = true;
    if (this.form.invalid) return;
    const { username, password } = this.form.value;
    this.auth.login(username, password).subscribe(success => {
      if (success) this.router.navigate(['dashboard']);
      else this.error = 'Invalid credentials';
    }, () => this.error = 'Login failed');

  }

  sinUp(): void {     
    console.log('Sign Up clicked');
    alert('Sign Up functionality is not implemented yet.');
  }
  
}
