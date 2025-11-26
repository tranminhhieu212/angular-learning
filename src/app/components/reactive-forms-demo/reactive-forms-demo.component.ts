import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-forms-demo',
  templateUrl: './reactive-forms-demo.component.html',
  styleUrls: ['./reactive-forms-demo.component.scss']
})
export class ReactiveFormsDemoComponent implements OnInit {
  userForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      age: ['', [Validators.required, Validators.min(10), Validators.max(100)]],
      country: ['', Validators.required]
    });

    // Subscribe to value changes AFTER form is created
    this.userForm.get('name')?.valueChanges.subscribe(() => {
      console.log('the value is change');
    });
  }

  get form() {
    return this.userForm.controls;
  } 

  onSubmit() {
    this.submitted = true;
    
    if (this.userForm.invalid) {
      return;
    }

    console.log('Form Data:', this.userForm.value);
    alert('Form submitted successfully!');
  }

  resetForm() {
    this.submitted = false;
    this.userForm.reset();
  }
}