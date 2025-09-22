import { Routes } from '@angular/router';
import { InvoiceFormComponent } from './components/invoice-form/invoice-form';
import { InvoiceDisplay } from './components/invoice-display/invoice-display';

export const routes: Routes = [
    {path: '', component: InvoiceFormComponent},
    {path: 'invoice/:id', component: InvoiceDisplay}
];
