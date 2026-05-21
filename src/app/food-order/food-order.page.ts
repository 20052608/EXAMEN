import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  FormBuilder, 
  FormGroup, 
  Validators, 
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors 
} from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonIcon,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonText
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  personOutline, 
  locationOutline, 
  cartOutline, 
  cardOutline, 
  restaurantOutline, 
  checkmarkCircleOutline, 
  alertCircleOutline 
} from 'ionicons/icons';

interface FoodOrder {
  customerName: string;
  address: string;
  quantity: number;
  paymentMethod: 'cash' | 'credit_card' | 'debit_card' | 'digital_wallet';
}

@Component({
  selector: 'app-food-order',
  templateUrl: './food-order.page.html',
  styleUrls: ['./food-order.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonLabel,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonIcon,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonText
  ]
})
export class FoodOrderPage implements OnInit {
  orderForm!: FormGroup;
  isSubmitted = false;
  orderConfirmed = false;
  confirmedOrder: FoodOrder | null = null;

  paymentMethods = [
    { value: 'cash', label: 'Efectivo' },
    { value: 'credit_card', label: 'Tarjeta de Crédito' },
    { value: 'debit_card', label: 'Tarjeta de Débito' },
    { value: 'digital_wallet', label: 'Billetera Digital' }
  ] as const;

  constructor(private fb: FormBuilder) {
    addIcons({
      personOutline,
      locationOutline,
      cartOutline,
      cardOutline,
      restaurantOutline,
      checkmarkCircleOutline,
      alertCircleOutline
    });
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.orderForm = this.fb.group({
      customerName: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
        Validators.pattern(/^[a-zA-Z\s]+$/)
      ]],
      address: ['', [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(200)
      ]],
      quantity: [null, [
        Validators.required,
        Validators.min(1),
        Validators.max(10),
        this.integerValidator
      ]],
      paymentMethod: ['', [Validators.required]]
    });
  }

  private integerValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value === null || value === undefined || value === '') return null;
    const numValue = Number(value);
    if (!Number.isInteger(numValue) || numValue < 1) {
      return { notInteger: true };
    }
    return null;
  }

  get customerName() { return this.orderForm.get('customerName'); }
  get address() { return this.orderForm.get('address'); }
  get quantity() { return this.orderForm.get('quantity'); }
  get paymentMethod() { return this.orderForm.get('paymentMethod'); }

  hasError(controlName: string): boolean {
    const control = this.orderForm.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched || this.isSubmitted));
  }

  getErrorMessage(controlName: string): string {
    const control = this.orderForm.get(controlName);
    if (!control || !control.errors) return '';

    if (control.errors['required']) return 'Este campo es obligatorio';
    if (control.errors['minlength']) {
      return `Mínimo ${control.errors['minlength'].requiredLength} caracteres requeridos`;
    }
    if (control.errors['maxlength']) {
      return `Máximo ${control.errors['maxlength'].requiredLength} caracteres permitidos`;
    }
    if (control.errors['min']) return 'La cantidad debe ser mayor a 0';
    if (control.errors['max']) return 'La cantidad máxima es 99';
    if (control.errors['pattern']) return 'Solo se permiten letras y espacios';
    if (control.errors['notInteger']) return 'Ingrese un número entero válido';

    return 'Campo inválido';
  }

  onSubmit(): void {
    this.isSubmitted = true;

    if (this.orderForm.invalid) {
      Object.keys(this.orderForm.controls).forEach(key => {
        this.orderForm.get(key)?.markAsTouched();
      });
      console.log('❌ Formulario inválido');
      return;
    }

    const orderData: FoodOrder = this.orderForm.value;
    this.confirmedOrder = orderData;
    this.orderConfirmed = true;

    console.log('%c PEDIDO CONFIRMADO ', 'color: #10b981; font-size: 16px; font-weight: bold;');
    console.log('%cDatos del Pedido:', 'color: #3b82f6; font-weight: bold;');
    console.table({
      'Nombre del Cliente': orderData.customerName,
      'Dirección': orderData.address,
      'Cantidad de Productos': orderData.quantity,
      'Método de Pago': this.getPaymentLabel(orderData.paymentMethod)
    });

    setTimeout(() => this.resetForm(), 3000);
  }

  //  Método público para usar en el template
  getPaymentLabel(value: string): string {
    const method = this.paymentMethods.find(m => m.value === value);
    return method ? method.label : value;
  }

  resetForm(): void {
    this.orderForm.reset();
    this.isSubmitted = false;
    this.orderConfirmed = false;
    this.confirmedOrder = null;
    
    Object.keys(this.orderForm.controls).forEach(key => {
      const control = this.orderForm.get(key);
      control?.markAsPristine();
      control?.markAsUntouched();
    });
    
    console.log('🔄 Formulario reseteado');
  }

  getEstimatedTotal(): number {
    return (this.quantity?.value || 0) * 10;
  }
}