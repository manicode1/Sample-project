import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Auth } from '../../shared/services/auth';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { FirstkeyPipe } from '../../shared/pipes/firstkey-pipe';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,RouterLink,FirstkeyPipe],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  form!: FormGroup;
  isSubmitted: boolean = false;
  showPassword = false;
  showConfirmPassword = false;


  constructor(private formBuilder: FormBuilder,
    private Service:Auth,
    private router:Router,
    private toastr:ToastrService
  ) {
    this.form = this.formBuilder.group({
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
    });
  }

  hasDisplayError(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control?.invalid && (control?.touched || this.isSubmitted));
  }
  onSubmit() {
    this.isSubmitted = true;
   if (this.form.valid) {
     this.Service.signin(this.form.value).subscribe({
        
          next: (res: any) => {
           localStorage.setItem('token', res.token);
           localStorage.setItem('loggedInEmail', this.form.value.email);

           this.router.navigateByUrl('/dashboard');
          },
         error: (err) => {
  if (err.status == 400) {
    this.toastr.error('Invalid email or password', 'Login Failed');
  } else {
    console.log('error during login:\n', err);
  }
}
     });
        }
      }
    }
   
   







