import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Employee } from '../model/employee';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeServiceService {
  apiUrl = "https://ec2-13-203-232-115.projects.wecreateproblems.com/proxy/3000/students"
  constructor(private httpCall: HttpClient) { }

  addEmployee(emp: Employee): Observable<any> {
    return this.httpCall.post(this.apiUrl, emp);
  }

  viewAllEmployee(): Observable<any> {
    return this.httpCall.get(this.apiUrl);
  }

  viewEmployeeById(id: any): Observable<any> {
    return this.httpCall.get(this.apiUrl+"/"+id);
  }

  updateEmployee(id: any, emp: Employee): Observable<any> {
    return this.httpCall.put(this.apiUrl+"/"+id, emp);
  }

  deleteEmployee(id: any): Observable<any> {
    return this.httpCall.delete(this.apiUrl+"/"+id);
  }
}
