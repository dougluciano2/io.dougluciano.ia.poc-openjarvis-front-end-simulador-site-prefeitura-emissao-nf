import { Component } from '@angular/core';
import { Router } from '@angular/router'; 

import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-invoice-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './invoice-form.html',
  styleUrls: ['./invoice-form.css']
})
export class InvoiceFormComponent {

  invoiceItems: any[] = [];
  totalAmount: number = 0;
  successMessage: string = '';
  selectedProductId: string = '';
  itemQuantity: number = 1;
  itemUnitPrice: number = 0;

  // Garanta que o Router está sendo injetado aqui
  constructor(private router: Router) {}

  addItem(formData: any): void {
    const productId = formData.item_codigo_servico;
    const quantity = Number(formData.item_quantidade);
    const unitPrice = Number(formData.item_valor_unitario);

    if (!productId || quantity <= 0 || unitPrice < 0) {
      alert('Por favor, preencha os dados do item corretamente.');
      return;
    }
    const newItem = {
      productId: productId,
      name: `Produto ID ${productId}`,
      quantity: quantity,
      unitPrice: unitPrice
    };
    this.invoiceItems.push(newItem);
    this.calculateTotal();
    this.selectedProductId = '';
    this.itemQuantity = 1;
    this.itemUnitPrice = 0;
  }

  private calculateTotal(): void {
    this.totalAmount = this.invoiceItems.reduce((sum, item) => {
      return sum + (item.quantity * item.unitPrice);
    }, 0);
  }

  onSubmit(formData: any): void {
    // ... (lógica de montagem do 'finalInvoice' que já está correta) ...
    const finalInvoice = {
      header: {
        issuerId: formData.emissor_cnpj_id,
        customerId: formData.tomador_servico_id,
        series: formData.nf_serie,
        number: formData.nf_numero,
        issueDate: formData.data_competencia,
        status: formData.status_processamento
      },
      items: this.invoiceItems,
      total: this.totalAmount
    };

    const key = `nota_${formData.nf_numero}`;
    localStorage.setItem(key, JSON.stringify(finalInvoice));
    this.successMessage = `Nota ${formData.nf_numero} salva com sucesso!`;

    // ADICIONANDO DEPURACAO AQUI
    console.log(`Tentando navegar para: /invoice/${key}`);
    this.router.navigate(['/invoice', key])
      .then(success => {
        if (!success) {
          console.error('Navegação falhou!');
        } else {
          console.log('Navegação bem-sucedida!');
        }
      })
      .catch(err => console.error('Erro durante a navegação:', err));
  }
}