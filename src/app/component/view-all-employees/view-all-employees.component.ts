import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { findIndex, map, Observable, ObservedValuesFromArray, of } from 'rxjs';
import { Employee } from 'src/app/model/employee';
import { EmployeeServiceService } from 'src/app/services/employee-service.service';

@Component({
  selector: 'app-view-all-employees',
  templateUrl: './view-all-employees.component.html',
  styleUrls: ['./view-all-employees.component.css']
})
export class ViewAllEmployeesComponent implements OnInit {
  data$: Observable<Employee[]> = of([]);
  finalData$: Observable<Employee[]> = of([]);

  constructor(private es: EmployeeServiceService, private router: Router) {

  }

  ngOnInit(): void {
    this.getAllEmployees();
  }

  getAllEmployees() {
    this.data$ = this.es.viewAllEmployee();
    this.finalData$ = this.data$
    .pipe(map((d)=>d.sort((a:Employee, b:Employee)=> a.username.localeCompare(b.username))));
  }

  deleteRecord(id: any) {
    this.es.deleteEmployee(id).subscribe((d) => {
      alert('Deleted successfully!');
      this.getAllEmployees();
    })
  }

  searchValue(e: any) {
    const valueGiven = e.target.value;
    if(!valueGiven) {
      this.finalData$ = this.data$;
      return;
    }
    else {
      this.finalData$ = this.data$.pipe(map((employees)=> {
        return employees.filter((employee)=> 
          employee.id.toString().includes(valueGiven) || employee.username.toString().includes(valueGiven)
        );
        })
      );
    }
  }
}
