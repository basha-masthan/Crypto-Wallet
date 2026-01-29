import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, WalletData } from '../api';

@Component({
  selector: 'app-wallet-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wallet-view.html',
  styleUrls: ['./wallet-view.css']
})
export class WalletView { // Class name might depend on what the generator made. usually it appends Component.
  // Wait, if file is wallet-view.ts, usually class is WalletView (or WalletViewComponent).
  // I will check the file content if possible, or just overwrite it with my own class name and update export.
  // The generator output said "wallet-view.ts".
  // I'll name it WalletViewComponent to be safe/standard.

  walletData: WalletData | null = null;
  loading: boolean = false;
  error: string | null = null;

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.generate();
  }

  generate() {
    this.loading = true;
    this.error = null;
    this.walletData = null;
    this.cdr.detectChanges(); // Update view to show loading state

    this.apiService.generateWallet().subscribe({
      next: (data) => {
        console.log('Component: Received data', data);
        this.walletData = data;
        this.loading = false;
        this.cdr.detectChanges(); // Force update
      },
      error: (err) => {
        console.error('Component: Error', err);
        this.error = 'Failed to generate wallet.';
        this.loading = false;
        this.cdr.detectChanges(); // Force update
      }
    });
  }

  copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
    // Optional: Show toast
  }
}
