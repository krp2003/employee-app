import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { EmployeeServiceService } from 'src/app/services/employee-service.service';

@Component({
  selector: 'app-update-employee',
  templateUrl: './update-employee.component.html',
  styleUrls: ['./update-employee.component.css']
})
export class UpdateEmployeeComponent implements OnInit {
  fg!:FormGroup;
  idVal!:string;
  success:boolean = false;

  constructor(private fb: FormBuilder, private es: EmployeeServiceService, private ar: ActivatedRoute, private router: Router) {
    this.fg = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(15)]],
      mobile: ['', [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],
      email: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[a-zA-Z]{2,}$')]],
      dateofbirth: ['', [Validators.required, this.validDate]],
      salary: ['', [Validators.required, this.validSal]]
    })
  }

  ngOnInit(): void {
    this.idVal = String(this.ar.snapshot.paramMap.get('id'));
    if(this.idVal) {
      this.es.viewEmployeeById(this.idVal).subscribe((data) => {
        this.fg.patchValue(data);
      })
    }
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

  updateEmployee() {
    if(this.fg.valid) {
      this.es.updateEmployee(this.idVal, this.fg.value).subscribe((data) => {   
        alert('Updation Successfull');
        this.router.navigate(['/viewAll']);
      });
    }
  }
}
