import { Component,inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {MatCardModule} from '@angular/material/card';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,CommonModule,MatCardModule,MatInputModule,MatButtonModule,MatIconModule,MatFormFieldModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
user={
  username:'',
  password:''
}

// validateLogin(email:string,password:string){
//   return email==this.testuser.email && password==this.testuser.password
// }
router= inject(Router);
private auth = inject(AuthService);
loginValid:boolean =true;
loading = false;
hidePassword = true;

  login(){
  this.loading = true;
 this.auth.login(this.user.username,this.user.password).subscribe({
  next:(res)=>{
localStorage.setItem('token',res.token);
this.loginValid =true;
this.router.navigate(['/dashboard']);
  },
  error:()=>{
     this.loginValid = false;
     this.loading = false;
  }
 })
  }

}
