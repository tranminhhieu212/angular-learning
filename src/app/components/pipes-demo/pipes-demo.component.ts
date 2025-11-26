import { Component, OnInit } from '@angular/core';

interface User {
  name: string;
  email: string;
  salary: number;
  joinDate: Date;
}

@Component({
  selector: 'app-pipes-demo',
  templateUrl: './pipes-demo.component.html',
  styleUrls: ['./pipes-demo.component.scss']
})
export class PipesDemoComponent implements OnInit {
  // For built-in pipes demo
  sampleText = 'hello world from angular';
  today = new Date();
  price = 1234.567;
  percentage = 0.259;
  jsonObject = { name: 'John', age: 30, city: 'New York' };

  // For custom pipes demo
  customText = 'custom pipe example';
  searchTerm = '';

  users: User[] = [
    { name: 'John Doe', email: 'john@example.com', salary: 50000, joinDate: new Date('2022-01-15') },
    { name: 'Jane Smith', email: 'jane@example.com', salary: 65000, joinDate: new Date('2021-06-20') },
    { name: 'Bob Johnson', email: 'bob@example.com', salary: 55000, joinDate: new Date('2023-03-10') },
    { name: 'Alice Brown', email: 'alice@example.com', salary: 70000, joinDate: new Date('2020-11-05') },
    { name: 'Charlie Wilson', email: 'charlie@example.com', salary: 48000, joinDate: new Date('2022-08-25') }
  ];

  fruits = ['Apple', 'Banana', 'Orange', 'Mango', 'Pineapple', 'Grape'];

  constructor() { }

  ngOnInit(): void {
  }
}
