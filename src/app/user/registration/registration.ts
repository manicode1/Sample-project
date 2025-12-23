import { Component } from '@angular/core';
import { Auth } from '../../shared/services/auth';
import {
  AbstractControl,
  ReactiveFormsModule,
  Validators,
  FormBuilder,
  FormGroup,
  ValidatorFn,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

import { FirstkeyPipe } from '../../shared/pipes/firstkey-pipe';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';




@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FirstkeyPipe,RouterLink],
  templateUrl: './registration.html',
 styleUrls: ['./registration.css'],

})
export class Registration {

  form!: FormGroup;
  isSubmitted: boolean = false;
  showPassword = false;
showConfirmPassword = false;


  constructor(
    public formBuilder: FormBuilder,
    private service: Auth,
    private toastr: ToastrService
  ) {
    
    this.form = this.formBuilder.group(
      {
        fullName: ['', Validators.required],

        email: [
          '',
          [
            Validators.required,
            Validators.pattern(
              '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'
            ),
          ],
        ],

        password: [
          '',
          [
            Validators.required,
            Validators.minLength(6),
            Validators.maxLength(20),
            Validators.pattern(
              '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{6,20}$'
            ),
          ],
        ],

        confirmPassword: ['', Validators.required],
      },
      {
        validators: this.passwordMatchValidator,
      }
    );
  }

  
  passwordMatchValidator: ValidatorFn = (control: AbstractControl) => {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');

    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
    } else {
      confirmPassword?.setErrors(null);
    }

    return null;
  };

  onSubmit() {
    this.isSubmitted = true;

    if (this.form.valid) {
      this.service.createUser(this.form.value).subscribe({
  next: (res:any) => {
    if(res.succeeded){
      this.form.reset();
      this.isSubmitted = false;
      this.toastr.success('User Created successfully!', 'Registration Successful');
    }
    else
    console.log('response:', res);
  
  },  
 error: (err) => {
  if (err.error && err.error.errors) {

    let emailErrorShown = false; 

    err.error.errors.forEach((x: any) => {
      switch (x.code) {
        case 'DuplicateUserName':
        case 'DuplicateEmail':
          if (!emailErrorShown) {   
            this.toastr.error(
              'User with this email already exists',
              'Registration Failed'
            );
            emailErrorShown = true; 
          }
          break;

        default:
          this.toastr.error(x.description, 'Registration Failed');
          console.log(x);
          break;
      }
    });
  } else {
    console.log('error:', err);
  }
}

});

  }
}

  hasDisplayError(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control?.invalid && (control?.touched || this.isSubmitted));
  }
}
