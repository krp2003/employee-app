import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { EmployeeServiceService } from 'src/app/services/employee-service.service';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.css']
})
export class AddEmployeeComponent implements OnInit {
  fg!:FormGroup;
  success:boolean = false;

  constructor(private fb: FormBuilder, private es: EmployeeServiceService) {

  }

  ngOnInit(): void {
    this.fg = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(15)]],
      mobile: ['', [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],
      email: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[a-zA-Z]{2,}$')]],
      dateofbirth: ['', [Validators.required, this.validDate]],
      salary: ['', [Validators.required, this.validSal]]
    })
  }

  validDate(cont: AbstractControl): ValidationErrors | null {
    const datePa = /^\d{4}-\d{2}-\d{2}$/;
    if(!datePa.test(cont.value)) {
      return {invalidDate: true};
    }
    return null;
  } 

  validSal(cont: AbstractControl): ValidationErrors | null {
    if(cont.value < 0) {
      return {invalidSal: true};
    }
    return null;
  }

  addEmployee() {
    if(this.fg.valid) {
      this.es.addEmployee(this.fg.value).subscribe((data) => {   
        console.log('Success');
        this.success=true;
        this.fg.reset();
      });
    }
  }
}
