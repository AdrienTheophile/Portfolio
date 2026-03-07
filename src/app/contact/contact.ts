import { Component, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  contactForm: FormGroup;
  isSubmitted = false;
  isSuccess = false;

  constructor(private fb: FormBuilder, private cdr: ChangeDetectorRef) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit() {
    this.isSubmitted = true;
    if (this.contactForm.valid) {
      // En l'absence de vrai backend, on simule l'envoi
      setTimeout(() => {
        this.isSuccess = true;
        this.contactForm.reset();
        this.isSubmitted = false;
        this.cdr.detectChanges();
        
        // Cache le message de succès après 5 secondes
        setTimeout(() => {
          this.isSuccess = false;
          this.cdr.detectChanges();
        }, 5000);
      }, 500);
    }
    this.cdr.detectChanges();
  }
}
