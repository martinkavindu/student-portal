import { Component,inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {MatCardModule} from '@angular/material/card';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,CommonModule,MatCardModule,MatInputModule,MatButtonModule,MatIconModule,MatFormFieldModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
user={
  email:'',
  password:''
}
testuser={
email:'mutuku@gmail.com',
password:'mutuku'
}
validateLogin(email:string,password:string){
  return email==this.testuser.email && password==this.testuser.password
}
router= inject(Router);
loginValid:boolean =true;

  login(){
    if(this.validateLogin(this.user.email,this.user.password)){
     localStorage.setItem('loggineduser',JSON.stringify(this.user.email));
     this.loginValid=true;
     this.router.navigate(['/dashboard'])
    }
    else{
       this.loginValid=false;
    }
  }

}
