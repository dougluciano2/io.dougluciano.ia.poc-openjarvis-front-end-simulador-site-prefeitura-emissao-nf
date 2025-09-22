import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-invoice-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './invoice-display.html',
  styleUrl: './invoice-display.css'
})
export class InvoiceDisplay implements OnInit {

  invoiceData: any = null;

  constructor(private route: ActivatedRoute){}

  ngOnInit(): void {
    // Pega o parâmetro 'id' da URL
    const invoiceId = this.route.snapshot.paramMap.get('id');

    if (invoiceId) {
      // Busca os dados no localStorage usando o id como chave
      const jsonData = localStorage.getItem(invoiceId);
      if (jsonData) {
        // Converte a string JSON de volta para um objeto
        this.invoiceData = JSON.parse(jsonData);
        console.log('Dados da nota carregados:', this.invoiceData);
      }
    }
  }

}
