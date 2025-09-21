import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Employee } from 'src/app/model/employee';
import { EmployeeServiceService } from 'src/app/services/employee-service.service';

@Component({
  selector: 'app-view-employee-by-id',
  templateUrl: './view-employee-by-id.component.html',
  styleUrls: ['./view-employee-by-id.component.css']
})
export class ViewEmployeeByIdComponent implements OnInit {
  emp$!:Employee;
  constructor(private es: EmployeeServiceService, private ar: ActivatedRoute) {

  }

  ngOnInit(): void {
    this.ar.params.subscribe(para => {
      const d = para['id'];
      this.getEmployeeById(d);
    })
  }

  getEmployeeById(id: any) {
    this.es.viewEmployeeById(id).subscribe((data)=> {
      this.emp$ = data;
    })
  }
}
